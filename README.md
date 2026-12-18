# Agent Skills Registry (`001rafsan`)

A **security-hardened, standalone registry** for open-source AI Agent Skills (`SKILL.md` standard) authored by **[@001rafsan](https://github.com/001rafsan)**.

This registry is **strictly separated** from application and production repositories so skills remain portable, auditable, and free of project secrets or personal filesystem paths.

---

## Workspace Separation Architecture

```text
001rafsan/
├── Applications (Separate Repos)   -> rafsanpay-nfc-bd, rboard, ismailai, appiex, mamunwifi
├── Agent Skills (Isolated Tier)    -> agent-skills, nfc-card-inspector (+ CI security gates)
└── Private / NDA Systems           -> Strictly private & isolated (never cross-linked)
```

---

## Published Skills

| Skill | Focus | Modes & Scripts | Install |
| :--- | :--- | :--- | :--- |
| **[nfc-card-inspector](https://github.com/001rafsan/nfc-card-inspector)** | Authorized NFC / RFID Identification & Visual Coil Analysis | **Mode A:** `decode_nfc.py` (`UID`, `ATQA`, `SAK`, `ATS`, `GET_VERSION`, `NDEF`, logs)<br>**Mode B:** `enhance_card_photo.py` (OpenCV backlit coil & edge enhancer)<br>**Mode C:** Open-source SDK stack guide | `npx skills add 001rafsan/nfc-card-inspector` |

---

## Security & Publishing Standards

Every skill linked or hosted in this registry must pass the automated CI checks in [`.github/workflows/skill-security-gate.yml`](./.github/workflows/skill-security-gate.yml):

1. **Zero Secret Material:** No `.env` files, API keys, tokens, private keys, or sensitive binary/card dumps.
2. **Portable Relative Paths Only:** No hardcoded local filesystem paths (`C:\Users\...`, `/Users/...`, `/home/...`) inside `SKILL.md` or scripts.
3. **Authorized-Use Guardrails:** Security/hardware-adjacent skills must explicitly enforce authorized diagnostics and refuse access-control bypass or unauthorized cloning.
4. **Evidence-Grounded Outputs:** Skills must separate directly observed facts from inferred candidates and declare unverifiable parameters.

See [`SECURITY.md`](./SECURITY.md) for full policy and disclosure guidelines.
