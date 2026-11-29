---
type: system
title: Security & Privacy Architecture
updated: 2026-11-29
authority: canonical
tags: [system, security]
---

# Security & privacy architecture

**Core principle: the vault holds context, not data.** It's a private git repo that several AI providers will read, so anything placed in it should be treated as visible to every connected AI vendor. Sensitive material stays in its system of record. The vault stores a **pointer** (title + location + who can access it) and a sanitized **summary** at most.

## Data tiers

| Tier | Examples (from your actual sources) | Where it lives | In vault? | Which agents |
|---|---|---|---|---|
| **T0 Public** | Landing page copy, published decks, logos | Website / Drive | Yes, freely | All |
| **T1 Internal** | Project status, decisions, SOPs, prompts, tech-stack facts (GTM/GA4 container IDs), handoffs, roles of collaborators | **Vault (private git)** | Yes. Canonical home | All authorised agents |
| **T2 Confidential** | Lead/call lists (Josh/Carl sheets), customer call recordings, meeting transcripts, partner review packet, pricing/margin, Taycor financing docs, email threads | Drive / Fireflies / Gmail (source systems) | **Pointer + sanitised summary only** (no names+phones, no verbatim transcripts) | Agents with that connector, on demand, for a specific task |
| **T3 Restricted** | Passwords, API keys, PATs, bank/card/tax data, IDs, patient info/PHI, identifiable before/after media, signed contracts with personal data | Password manager / bank / EHR / restricted Drive folder | **Never**, not even a summary. Pointer at most (`see 1Password: "GTM admin"`) | None by default. Explicit per-task human grant |

## Controls

### 1. Keep secrets out (preventive)
- `scripts/vault_lint.py` blocks high-confidence secret patterns (GitHub/Anthropic/OpenAI/Stripe/Google/AWS/Slack keys, private keys, JWTs, `password:`-style assignments, SSNs, Luhn-valid card numbers). It also warns on bulk phone numbers or emails, which usually means a contact list was pasted in.
- CI runs **gitleaks** on every push. GitHub's own push protection is free only on *public* repos. Private repos need the paid Secret Protection add-on, so the free path is gitleaks in CI plus a local pre-commit hook.
- **Local guard (recommended):** a `pre-commit` hook that runs `gitleaks git --pre-commit --staged` (check flags for your gitleaks version) and `python3 scripts/vault_lint.py`. This catches a secret before it ever enters history.

### 2. Least-privilege access per platform
| Platform | Recommended access | Write? |
|---|---|---|
| Claude Code / Codex CLI (local) | Filesystem on the vault clone | Yes, via git commits |
| Claude Code web / Codex cloud | GitHub repo access scoped to the **vault repo only** | Yes, on a branch, then a PR (or direct to `main` for `handoff.md`/`log.md` only if you choose) |
| Claude Cowork / desktop | Mounted local folder **or** GitHub connector | Yes (local) / proposals (connector) |
| claude.ai Projects, ChatGPT Projects | Uploaded snapshot of `00_Context/` + protocol, or GitHub connector read-only | No direct write. Agent returns a handoff block |
| ChatGPT / others via MCP | Read-only fine-grained GitHub token, single repo | Read-only by default |

- Use **separate tokens per platform** so one can be revoked without breaking the others. Name them `avery-os-<platform>-<ro|rw>`.
- **Branch protection on `main`**: require PRs for `00_Context/**`, `_system/**`, `05_SOPs/**` (CODEOWNERS = Avery). Agents can still commit handoffs and logs on branches.

### 3. Source systems hygiene (from the audit)
- **Rotate the GitHub PAT exposed in an earlier chat transcript** (flagged in `marketing/funsculpting-conversion-tracking/COWORK-HANDOFF.md`, Step 1). Confirm it is revoked; status unknown.
- Drive files default to `writersCanShare: true`. For T2 folders (call lists, partner review), restrict sharing to named people and disable "editors can share".
- Lead sheets contain third-party personal data. Keep them out of AI uploads unless a task truly needs a row. Prefer column-name context.
- Fireflies: keep recordings private by default. The vault stores the meeting id link + summary only.

### 4. Agent behaviour rules
See `AGENT-PROTOCOL.md` §D. Agents must refuse to copy T2 raw data or T3 data into the vault, and must report any secret they encounter without echoing it.

### 5. Healthcare-adjacent caution
FunSculpting sells to medical providers. Provider/clinic business info is fine at T1/T2. **Any patient-level information (names, photos, outcomes tied to a person) is T3**: HIPAA/PHI risk, and consumer AI products are generally not covered by a BAA. Treat before/after media as T3 unless it is published marketing with documented consent.

### 6. Incident playbook
1. Secret committed → rotate it **first**, then purge from history (`git filter-repo`) and force-push only with Avery's approval.
2. T2 data committed → delete, purge history, note in `log.md` (without the data).
3. Unexpected agent write to canonical files → `git revert`, add a protocol note.
