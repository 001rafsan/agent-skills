#!/usr/bin/env python3
"""Looks for keys, passwords and personal data before a project is shared.

  python sweep.py [folder] [--history]

  --history   also look through every commit, not only the current files

Checks what git would share: tracked files and new files that are not ignored. Without git it checks every file.
Prints where something was found and what kind it is, never the value. Exit code 1 if a key or password was found.
Python 3.9 or newer, no packages."""
import hashlib, math, os, re, subprocess, sys

for stream in (sys.stdout, sys.stderr):
    if hasattr(stream, "reconfigure"): stream.reconfigure(encoding="utf-8", errors="replace")

KEYS = [(name, re.compile(rule)) for name, rule in [
    ("AWS access key", r"\b(?:AKIA|ASIA)[0-9A-Z]{16}\b"),
    ("GitHub token", r"\bgh[pousr]_[A-Za-z0-9]{36,}|\bgithub_pat_[A-Za-z0-9_]{50,}"),
    ("GitLab token", r"\bglpat-[A-Za-z0-9_\-]{20,}"),
    ("Google API key", r"\bAIza[0-9A-Za-z_\-]{35}"),
    ("Slack token", r"\bxox[abeprs]-[0-9A-Za-z\-]{10,}"),
    ("Stripe live key", r"\b[sr]k_live_[0-9A-Za-z]{16,}"),
    ("AI service key", r"\bsk-(?:ant-|proj-|or-)?[A-Za-z0-9][A-Za-z0-9_\-]{30,}"),
    ("npm token", r"\bnpm_[A-Za-z0-9]{36}\b"),
    ("Telegram bot token", r"\b\d{8,10}:AA[A-Za-z0-9_\-]{33}"),
    ("signed login token", r"\beyJ[A-Za-z0-9_\-]{10,}\.eyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}"),
    ("private key block", r"-----BEGIN [A-Z ]*PRIVATE KEY"),
    ("database address with password", r"\b(?:postgres(?:ql)?|mysql|mariadb|mongodb(?:\+srv)?|rediss?|amqps?)://[^\s:/@\"'<>$]*:[^\s@\"'<>$]+@"),
    ("web address with login", r"\bhttps?://[^\s/:@\"'<>$]+:[^\s/@\"'<>$]+@"),
]]
NAMED = re.compile(r"""(?i)[\w.\-]*(?:secret|token|passw(?:or)?d|api[_\-]?key|private[_\-]?key|access[_\-]?key|client[_\-]?key)[\w\-]*["'`\]]*\s*[:=]\s*(?:["'`]([^"'`\s]{16,})["'`]|([A-Za-z0-9+/_\-=]{20,})\s*$)""")
HARMLESS = re.compile(r"(?i)example|sample|placeholder|your[_\-]|change[_\-]?me|dummy|x{6,}|\*{4,}|\.{3}|process\.env|os\.environ|import\.meta|\$\{|<[a-z]")
PERSONAL = [(name, re.compile(rule)) for name, rule in [
    ("personal folder path", r"\b[A-Za-z]:[\\/]{1,2}Users[\\/]{1,2}(?!Public\b|Default\b|name\b|you\b|user\b|username\b)[^\\/\s\"'<>|:*?]+[\\/]|(?<![\w.])/(?:Users|home)/(?!Shared/|runner/|node/|user/|you/|name/|username/)[a-z][\w.\-]*/"),
    ("email address", r"\b[A-Za-z0-9][\w.+\-]*@(?!example\.|users\.noreply\.|2x\b|3x\b)(?:[A-Za-z0-9\-]+\.)+(?!example\b|test\b|invalid\b|local\b|png\b|jpe?g\b|webp\b|svg\b|js\b|ts\b|css\b)[A-Za-z]{2,}\b"),
    ("phone number", r"(?<![\w.+\-/])(?:\+?880[\s\-]?|0)1[3-9]\d{2}[\s\-]?\d{6}(?![\w\-])|(?<![\w.])\+\d{1,3}[\s\-]\(?\d{2,4}\)?[\s\-]\d{3,4}[\s\-]?\d{3,4}(?!\w)"),
]]
NOT_PERSONAL = re.compile(r"(?i)no-?reply|git@|\.example\b|00000|12345678")
KEY_FILE = re.compile(r"(?i)\.(?:pem|p12|pfx|jks|keystore|kdbx|ppk)$|(?:^|/)id_(?:rsa|dsa|ecdsa|ed25519)$|(?:^|/)(?:\.npmrc|\.pypirc|\.netrc|credentials\.json|service-account[^/]*\.json)$")
DATA_FILE = re.compile(r"(?i)\.(?:sql|dump|bak|har|sqlite3?|db)$")
GENERATED = re.compile(r"(?i)(?:^|/)(?:package-lock\.json|yarn\.lock|pnpm-lock\.yaml|poetry\.lock|uv\.lock|Cargo\.lock|composer\.lock)$|\.(?:map|min\.js|min\.css|svg)$")


def is_env(path):
    name = path.rsplit("/", 1)[-1]
    return bool(re.match(r"\.env(\..+)?$", name)) and not re.search(r"(?i)example|sample|template|dist$", name)


def random_looking(value):
    if len(set(value)) < 8 or not re.search(r"\d", value) or not re.search(r"[A-Za-z]", value): return False
    return -sum(n * math.log2(n) for n in (value.count(c) / len(value) for c in set(value))) >= 3.3


def findings(line, generated):
    """Kind and level of everything suspicious in one line, with a fingerprint instead of the value."""
    mark = lambda v: hashlib.sha256(v.encode("utf-8", "replace")).hexdigest()[:12]
    hit = False
    for name, rule in KEYS:
        for m in rule.finditer(line):
            if not HARMLESS.search(m[0]): hit = True; yield "KEY", name, mark(m[0])
    if generated: return
    if not hit:
        for m in NAMED.finditer(line):
            value = m[1] or m[2]
            if random_looking(value) and not HARMLESS.search(m[0]): yield "KEY", "random string next to a word like secret or token", mark(value)
    for name, rule in PERSONAL if not hit else ():
        for m in rule.finditer(line):
            if not NOT_PERSONAL.search(m[0]): yield "look", name, mark(m[0])


def git(root, *args):
    return subprocess.run(["git", "-C", root, *args], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)


def shared_files(root):
    r = git(root, "ls-files", "-z", "--cached", "--others", "--exclude-standard")
    if r.returncode == 0: return sorted({p for p in r.stdout.decode("utf-8", "replace").split("\0") if p}), True
    out = []
    for folder, dirs, names in os.walk(root):
        dirs[:] = [d for d in dirs if d not in (".git", "node_modules", ".venv", "__pycache__")]
        out += [os.path.relpath(os.path.join(folder, n), root).replace(os.sep, "/") for n in names]
    return sorted(out), False


def main():
    args = sys.argv[1:]
    if "--help" in args or "-h" in args: print(__doc__); return 0
    root = next((a for a in args if not a.startswith("-")), ".")
    if not os.path.isdir(root): print(f"{root} is not a folder", file=sys.stderr); return 2
    files, has_git = shared_files(root)
    keys, look, skipped = [], {}, 0
    for path in files:
        full = os.path.join(root, path)
        if not os.path.isfile(full): continue
        if is_env(path): keys.append((path, "environment file, it should not be shared"))
        elif KEY_FILE.search(path): keys.append((path, "key or login file"))
        elif DATA_FILE.search(path): look.setdefault((path, "may hold real data, open it and check"), [0, ""])[0] += 1
        with open(full, "rb") as f: data = f.read(5_000_001)
        if b"\0" in data[:8000]: continue
        if len(data) > 5_000_000: skipped += 1; continue
        generated = bool(GENERATED.search(path))
        for number, line in enumerate(data.decode("utf-8", "replace").splitlines(), 1):
            for level, name, _ in findings(line, generated):
                if level == "KEY": keys.append((f"{path}:{number}", name))
                else:
                    entry = look.setdefault((path, name), [0, number]); entry[0] += 1
    for where, name in keys: print(f"KEY   {where}  {name}")
    for (path, name), (count, first) in look.items(): print(f"look  {path}{':' + str(first) if first else ''}  {name}{f', {count} in this file' if count > 1 else ''}")
    old = 0
    if "--history" in args:
        if not has_git: print("no git history here", file=sys.stderr); return 2
        run = subprocess.Popen(["git", "-C", root, "log", "--all", "-p", "-U0", "--no-color", "--no-ext-diff", "--no-textconv", "--format=commit:%h"], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        commit = path = ""; seen = set()
        for raw in run.stdout:
            line = raw.decode("utf-8", "replace").rstrip("\r\n")
            if line.startswith("commit:"): commit = line[7:]
            elif line.startswith("+++ "):
                path = line[6:] if line.startswith("+++ b/") else ""
                if path and (is_env(path) or KEY_FILE.search(path)) and path not in seen: seen.add(path); old += 1; print(f"KEY   commit {commit}  {path}  environment, key or login file")
            elif line.startswith("+"):
                for level, name, mark in findings(line[1:], True if GENERATED.search(path) else False):
                    if level == "KEY" and mark not in seen: seen.add(mark); old += 1; print(f"KEY   commit {commit}  {path}  {name}")
        run.wait()
    print(f"\n{len(files)} files checked{f', {skipped} skipped because they are over 5 MB' if skipped else ''}. {len(keys)} keys or passwords, {len(look)} places with personal data to look at." + (f" {old} in the history." if "--history" in args else ""))
    if keys or old: print("Revoke a real key at its provider first, then clean up.")
    return 1 if keys or old else 0


if __name__ == "__main__": sys.exit(main())
