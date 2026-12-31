# Q Sauce (shopqsauce.com) — Web Redesign Hub

Claude's working folder for the shopqsauce.com redesign: findings, decisions and the task tracker. Website design files (theme code) live in the repo root.

## Layout
| Path | What lives there |
|---|---|
| `TRACKER.md` | Task tracker — status of every piece of work |
| `findings/` | Audit and research findings, one file per topic, dated |
| `docs/` | Reference docs (store profile, specs) |
| `docs/decisions/` | Decision records — what was decided, why, and when |
| [`data/shopqsauce/`](data/shopqsauce/README.md) | Live storefront snapshots, development data, and audit links |
| `Q Sauce Staging Assets/` | Product and brand images for staging concepts (see its `Read me.txt` and `Asset inventory.csv`) |

## Conventions
- New finding → `claude/findings/YYYY-MM-DD-topic.md`, then add a line to `claude/findings/README.md`.
- New decision → `claude/docs/decisions/YYYY-MM-DD-topic.md`.
- Update `claude/TRACKER.md` whenever a task starts, finishes or gets blocked.
- Commit after each meaningful change: `git add -A && git commit -m "findings: ..."`.

## Related
- Theme code: `C:\Users\Ariful Islam\Desktop\Codex Projects\qsauce-shopify-theme` (Dawn 16.2 + GSAP + Lenis)
- Platform report: https://claude.ai/artifact/LJ6JQwzQC2hVgSfwc3M9U8
