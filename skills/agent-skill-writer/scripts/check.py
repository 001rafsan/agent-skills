#!/usr/bin/env python3
"""Checks the form of agent skills.

  python check.py <skill folder, or a folder full of skills> [...]

Errors: missing SKILL.md, broken frontmatter, wrong name, bad description, files that are mentioned but missing,
private paths, keys, the same name twice. Warnings: no "Use when", a body that is very long or very short.
Exit code 1 if there are errors. Python 3.9 or newer, no packages."""
import os
import re
import sys

for stream in (sys.stdout, sys.stderr):
    if hasattr(stream, "reconfigure"):
        stream.reconfigure(encoding="utf-8", errors="replace")

NAME = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
PRIVATE = [
    ("personal folder path", re.compile(r"\b[A-Za-z]:[\\/]{1,2}Users[\\/]{1,2}(?!name\b|you\b|<)[^\\/\s\"'`|]+|(?<![\w.])/(?:Users|home)/(?!name/|you/|<)[a-z][\w.\-]*/")),
    ("key or token", re.compile(r"\b(?:AKIA|ASIA)[0-9A-Z]{16}\b|\bgh[pousr]_[A-Za-z0-9]{20,}|\bsk-[A-Za-z0-9_\-]{30,}|\bAIza[0-9A-Za-z_\-]{35}|BEGIN [A-Z]+ PRIVATE KEY")),
]


def quoted(key, value):
    """Text inside '...' or "..." as YAML reads it."""
    mark, inner = value[0], value[1:-1]
    if len(value) < 2 or value[-1] != mark:
        raise ValueError(f"{key} has a quote that is not closed")
    if mark == '"':
        if re.search(r'(?<!\\)(?:\\\\)*"', inner):
            raise ValueError(f'{key} has a " inside "..." that is not escaped')
        return re.sub(r'\\(["\\/])', r"\1", inner)
    if "'" in inner.replace("''", ""):
        raise ValueError(f"{key} has a ' inside '...' that is not doubled")
    return inner.replace("''", "'")


def frontmatter(text):
    """Reads the simple YAML used in skills. Raises ValueError with a reason."""
    m = re.match(r"\ufeff?---[ \t]*\r?\n(.*?)\r?\n---[ \t]*(?:\r?\n|$)", text, re.S)
    if not m:
        raise ValueError("no frontmatter between two --- lines at the top")
    out, lines, i = {}, m[1].splitlines(), 0
    while i < len(lines):
        line = lines[i]
        i += 1
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        k = re.match(r"([A-Za-z][\w\-]*):(?:[ \t]+(.*))?$", line)
        if not k:
            raise ValueError(f"cannot read the line {line[:60]!r}")
        key, value, nested = k[1], (k[2] or "").strip(), []
        if key in out:
            raise ValueError(f"{key} is there twice")
        while i < len(lines) and (lines[i].startswith((" ", "\t")) or not lines[i].strip()):
            nested.append(lines[i].strip())
            i += 1
        if re.fullmatch(r"[>|][+-]?", value):
            value = (" " if value[0] == ">" else "\n").join(nested).strip()
        elif value and value[0] in "\"'":
            value = quoted(key, value)
        elif not value and nested:
            value = {}
            for n in filter(None, nested):
                s = re.match(r"([\w\-.]+):[ \t]+(.+)$", n) or re.match(r"(-)[ \t]+(.+)$", n)
                if not s:
                    raise ValueError(f"cannot read the line {n[:60]!r} under {key}")
                value[len(value) if s[1] == "-" else s[1]] = s[2].strip("\"'")
        elif value and (re.search(r":[ \t]|[ \t]#", value) or value[0] in "[{&*!%@`"):
            raise ValueError(f"{key} needs quotes, because it contains characters with a meaning in YAML")
        out[key] = value
    return out, text[m.end():]


def check(folder):
    errors, warnings, path = [], [], os.path.join(folder, "SKILL.md")
    if not os.path.isfile(path):
        return ["SKILL.md is missing"], [], None
    try:
        with open(path, encoding="utf-8") as f:
            head, body = frontmatter(f.read())
    except UnicodeDecodeError:
        return ["SKILL.md is not UTF-8"], [], None
    except ValueError as e:
        return [str(e)], [], None

    name, description, here = head.get("name"), head.get("description"), os.path.basename(os.path.abspath(folder))
    if not isinstance(name, str) or not name:
        errors.append("name is missing")
        name = None
    else:
        if not NAME.match(name):
            errors.append(f"name {name!r}: only small letters, digits and single hyphens")
        if len(name) > 64:
            errors.append(f"name has {len(name)} characters, 64 are allowed")
        if name != here:
            errors.append(f"name is {name!r} but the folder is {here!r}")
    if not isinstance(description, str) or not description:
        errors.append("description is missing")
    else:
        if len(description) > 1024:
            errors.append(f"description has {len(description)} characters, 1024 are allowed")
        if re.search(r"<[A-Za-z/]", description):
            errors.append("description contains a tag like <this>")
        if not re.search(r"(?i)\buse (?:this )?(?:skill )?(?:when|whenever|before|after|while|for|if|at)\b", description):
            warnings.append('description does not say when to use it ("Use when ...")')
        if len(description) < 60:
            warnings.append("description is very short, so the skill will rarely be found")

    lines = body.strip().splitlines()
    if len(lines) < 5:
        warnings.append("body is almost empty")
    if len(lines) > 500:
        warnings.append(f"body has {len(lines)} lines, move details to references/")

    outside = re.sub(r"```.*?```", "", body, flags=re.S)
    wanted = set(re.findall(r"\]\((?!https?:|mailto:|#|/)([^)\s#]+)", outside))
    wanted |= set(re.findall(r"(?:^|(?<=[\s`(\"']))((?:scripts|references|assets)/[\w\-./]*\w\.\w+)", body))
    errors += [f"{w} is mentioned but does not exist" for w in sorted(wanted) if not os.path.exists(os.path.join(folder, w))]

    for base, dirs, files in os.walk(folder):
        dirs[:] = [d for d in dirs if d not in ("node_modules", "__pycache__", ".git")]
        for name_of_file in files:
            full = os.path.join(base, name_of_file)
            with open(full, "rb") as f:
                data = f.read(2_000_000)
            if b"\0" in data[:4000]:
                continue
            rel = os.path.relpath(full, folder).replace(os.sep, "/")
            for number, line in enumerate(data.decode("utf-8", "replace").splitlines(), 1):
                errors += [f"{rel}:{number} contains a {what}" for what, rule in PRIVATE if rule.search(line)]
    return errors, warnings, name


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("-")]
    if not args or "--help" in sys.argv:
        print(__doc__)
        return 0 if "--help" in sys.argv else 2
    folders = []
    for a in args:
        if not os.path.isdir(a):
            print(f"{a} is not a folder", file=sys.stderr)
            return 2
        inside = [] if os.path.isfile(os.path.join(a, "SKILL.md")) else sorted(os.path.join(a, d) for d in os.listdir(a) if os.path.isdir(os.path.join(a, d)) and not d.startswith("."))
        folders += inside or [a]
    bad = warned = 0
    names = {}
    for f in folders:
        errors, warnings, name = check(f)
        if name in names:
            errors.append(f"the name {name!r} is also used in {names[name]}")
        elif name:
            names[name] = f
        for e in errors:
            print(f"ERROR  {f}: {e}")
        for w in warnings:
            print(f"warn   {f}: {w}")
        bad += bool(errors)
        warned += bool(warnings)
    print(f"{len(folders)} skills checked, {bad} with errors, {warned} with warnings.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
