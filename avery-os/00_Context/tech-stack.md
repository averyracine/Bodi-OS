---
type: context
title: Tech stack & accounts map
updated: 2026-11-29
last_verified: 2026-11-29
review_every_days: 60
authority: canonical
tags: [context, tech]
---

# Tech stack & accounts map

> Which system holds what, plus non-secret identifiers. **Credentials never go here.** Write `🔐 1Password: <item>` instead.
> Evidence key: ✅ verified, with source · ❓ inferred from notifications only.

## Identities / workspaces
| Account | Used for | Evidence |
|---|---|---|
| Google Workspace **inspiredsurgicalsupplies.com** | Google Drive (FunSculpting decks, handoff folders, call sheets) | ✅ Drive audit 2026-11-29 |
| Google Workspace **inspiringphysicians.com** | Primary work Gmail + Calendar (team, Taycor, reps, prospects) | ✅ comms audit 2026-11-29 |
| Personal Gmail | Claude account; receives the automated daily call sheet | ✅ session account + comms audit |
| GitHub `averyracine` | `Bodi-OS` repo (currently holds FunSculpting marketing artifacts) | ✅ repo |

> ⚠️ Three Google identities split across Drive, Gmail and Claude make retrieval hard. See `_system/IMPLEMENTATION-PLAN.md` decision R-02.

## Web & marketing
| System | Detail | Evidence |
|---|---|---|
| WordPress (inspiredsurgicalsupplies.com) | Kadence + Elementor + WPCode. Landing `/funsculpting/`, `/cme-physician-training/` | ✅ repo |
| funsculpting.com, go.funsculpting.com | Brand site + funnel / financing page | ❓ Search Console + alert emails |
| Google Tag Manager | Container **GTM-MP5XDZ** | ✅ repo |
| GA4 | **G-BCQCHJNLRB** | ✅ repo |
| Google Ads | Conversion actions pending (see [[funsculpting-ads-conversion-tracking]]) | ✅ repo |
| Google Search Console | funsculpting.com property | ❓ email |
| ChatGPT Ads | Avery enrolled as advertiser | ❓ email |
| Supermetrics, Windsor.ai | Marketing data connectors (also connected to Claude) | ❓ email + Claude connectors |
| Merla Media | PR agency proposal | ❓ email |

## Sales & ops
| System | Detail | Evidence |
|---|---|---|
| Calendly | `calendly.com/inspiredsurgical` demo booking. Avery + Mike co-host | ✅ repo + calendar |
| Fireflies | Records webinars, recruiting interviews and demos (organiser: Mike). **AI-credits subscription cancelled after failed payments (~2026-11-27)** | ✅ comms audit |
| Taycor (`app.taycor.com`), Medshift | Equipment financing | ✅ repo + email |
| Apollo.io | Prospecting (connected to Claude) | ❓ connector only |
| TapeACall | Call recordings | ❓ email |
| Google Sheets | Call lists / call sheets / booking reconciliation | ✅ Drive |

## Automation & AI
| System | Detail | Evidence |
|---|---|---|
| n8n | Automation instance (generates alerts/call sheet?) | ❓ email. Confirm what runs there |
| Supabase | Account exists (Bodi-OS backend? financing pipeline?) | ❓ email + connector |
| Stripe / Link, Paddle | Payments | ❓ email + connector |
| Claude (Code, Cowork, claude.ai), ChatGPT, Codex, Manus, Higgsfield | AI tools | ✅ / ❓ |

## Unknowns to fill (ask Avery)
- ❓ What runs in n8n, and where is it hosted?
- ❓ Which Supabase project belongs to which product?
- ❓ Is a password manager in use? (Required by the security architecture.)
