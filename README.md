# TM Bhinder – English Revision Lab

**Class 10 | Term 1 | BISE Lahore**

An interactive, client-side English revision and exam-practice platform built with React, Vite, and Tailwind CSS for Grade 10 students in Punjab, Pakistan. Every topic provides three structured classroom modes (**Learn**, **Remember**, and **Practise**), bilingual Urdu/English support, an assessment engine with 10 question formats, and printable teacher papers—running 100% in the browser with no backend, no login, and no API keys.

> **Educational Disclaimer:** This is an independent learning and practice resource. It is not an official website of BISE Lahore or PECTAA.

---

## Term 1 Syllabus Scope

1. **Textbook (`MODULE A`)**: Unit 1 (*Hazrat Muhammad ﷺ an Embodiment of Justice*), Unit 2 (*Try Again*), and Summary (*My Beloved Pakistan*).
2. **Essays (`MODULE B`)**: 5 prescribed essays (*My Last Day at School*, *Sports and Games*, *My House*, *Courtesy*, *Libraries*) with outlines, model essays (150–200 words), key points, and interactive drills.
3. **Urdu-to-English Translation (`MODULE C`)**: Paragraphs 1–10 editable study slots with tense clues, verb forms, and self-check rubrics.
4. **Pair of Words (`MODULE D`)**: First 20 pairs (`#1–20`) with flashcards, usage drills, and meaning matching.
5. **Prepositions (`MODULE E`)**: First 30 numbered items (`#1–30`) under *Words Followed by Appropriate Preposition*, common mistakes, and sentence correction.
6. **Narration (`MODULE F`)**: Assertive sentences only (reporting verb rules, tense backshift, pronoun shifts, nearness-to-distance words, and transformation drills).
7. **Practice Tests & BISE 2027 Pattern**: Separated **Term 1 Syllabus Test** and **BISE 2027 Board Pattern Familiarization** (75-mark blueprint), plus **My Progress** & **Teacher Studio** (printable tests, answer keys, and progress summaries).

---

## Editable Content Files (For Teachers)

All learning materials and assessments live in editable JavaScript data files inside `src/data/`:

- `src/data/englishT1Content.js` — Units 1–2, Summary, Pair of Words (`#1–20`), Prepositions (`#1–30`), and Assertive Narration rules & drills.
- `src/data/englishT1Extras.js` — 5 Essays (`150–200` words), Translation Paragraphs `1–10`, Quick Revision sheets, and extra practice drills.
- `src/data/assessmentBank.js` — 62-item multi-format question bank powering Practice Tests and Teacher Studio.
- `src/data/bise2027Pattern.js` — BISE Lahore / PECTAA 2027 75-mark model paper structure and Term 1-safe practice extensions.

> **Teacher Verification Note:** Copyrighted textbook passages and scanned Urdu translation paragraph keys (`Paragraphs 1–10`) are intentionally kept as teacher-editable slots (`NEEDS TEACHER VERIFICATION`). Large reference textbook PDFs are excluded from this repository.

---

## Local Development & Build

### Prerequisites
- Node.js 20+ (Node 22 recommended) and `npm`

### Commands

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm run dev

# Run TypeScript check
npm run lint

# Build production static site into ./dist
npm run build

# Preview production ./dist locally
npm run preview
```

---

## Free GitHub Pages Deployment Guide

This repository is preconfigured for free GitHub Pages hosting—including repository subpath URLs (`https://<username>.github.io/<repository-name>/`):

- `vite.config.ts` uses `base: './'` so all CSS/JS bundle paths resolve relatively regardless of repository name.
- `public/.nojekyll` is copied automatically into `dist/.nojekyll` so GitHub Pages serves static assets directly without Jekyll processing.
- `.github/workflows/deploy.yml` automatically builds and deploys `./dist` on every push to `main`.

### Step-by-Step Setup

1. **Create a public (or Pages-enabled) GitHub repository** and push this project to the `main` branch.
2. Confirm no large textbook PDFs are committed (`.gitignore` excludes `*.pdf`).
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Push to `main` (or run **Actions → Deploy to GitHub Pages → Run workflow**).
6. Once the workflow finishes, your site will be live at `https://<your-username>.github.io/<your-repo-name>/`.

*(Optional manual deployment: run `npm run build` and upload the contents of the `dist/` folder directly to any static host such as GitHub Pages `gh-pages` branch, Cloudflare Pages, or Netlify.)*

---

## Privacy & Offline Progress

- Student progress, star counts, quiz accuracy, essay drafts, and theme preference are saved locally in browser `localStorage` (`tm_bhinder_revision_lab_v1`).
- No account, login, backend database, external API key, or paid service is used. Results stay on the student's browser unless printed or exported by the student.
