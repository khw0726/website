# hyunwoo.me Redesign Plan

## Goals
- Industry-facing portfolio targeting UX researcher, Research scientist/ML researcher, and Product manager roles
- Serve both recruiters (quick scan) and hiring managers (depth)
- Reframe research work around impact and problems solved, not academic conventions

## Tech Stack
- **Framework:** Next.js with TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel (with hyunwoo.me custom domain)

## Structure
Single-page layout with anchor navigation.

```
[ About ]  [ Research ]  [ CV ]  [ Contact ]

─── Hero ───────────────────────────────────
  [photo]  Hyunwoo Kim
           I design AI systems that help people think better.
           PhD · KAIST KIXLAB · HCI + ML

─── Research ───────────────────────────────
  Cards, each leading with:
    Problem → What you built → Outcome
    [Venue + ACM link]

─── Education & CV ─────────────────────────
  Timeline (KAIST BS → MS → PhD)
  Link to PDF CV

─── Contact ────────────────────────────────
  Email · Twitter · LinkedIn · GitHub
```

## Research Card Format
Each paper is presented as a card leading with the problem, not the title:

> **Readers struggle to contextualize statistics in news articles.**
> Built DataDive — an LLM-powered tool that generates exploration questions and visualizations to help readers investigate the data behind a claim.
> *IUI 2024 · [Paper] [Project]*

## Design Direction
- Inspired by juhokim.com — clean, minimal, text-forward
- Font: **Inter**
- Colors: white background, near-black text, one muted accent (slate or indigo)
- No hero background images, no animations — content first
- Fully mobile responsive

## Build Phases

| Phase | What | Est. time |
|---|---|---|
| 1 | Scaffold Next.js + Tailwind, deploy to Vercel | 1–2 hrs |
| 2 | Hero section + About | 1 hr |
| 3 | Research cards (reframe all papers) | 2–3 hrs |
| 4 | Education/CV + Contact + nav | 1 hr |
| 5 | Mobile polish + DNS cutover to hyunwoo.me | 1 hr |

**Target:** ~1 focused day to a shippable v1.
