# Spandan's Portfolio

My personal site: a short intro, my experience, education and skills, links to
my GitHub, LinkedIn and resume, and the projects I'm proudest of.

**Live:** [spandan-dev.vercel.app](https://spandan-dev.vercel.app)

![Home page](docs/screenshots/home.png)

| Experience | Projects |
| --- | --- |
| ![Experience page](docs/screenshots/experience.png) | ![Projects page](docs/screenshots/projects.png) |

## Featured projects

| Project | What it is |
| --- | --- |
| [F1 Race Predictor](https://github.com/spandan3/f1-project) | LightGBM learning-to-rank model for F1 finishing order, FastAPI + React, with an F1 data assistant |
| [SentimentFlow](https://github.com/spandan3/sentiment-flow) | Support-call QA: sentiment timeline, key moments and a transparent QA score per call |
| [Poker Puzzle Trainer](https://github.com/spandan3/poker-puzzle-trainer) | Heads-up No-Limit Hold'em trainer that grades decisions by expected value |
| [FinanceAI](https://github.com/spandan3/personal-finance-tracker) | Expense tracker with automatic transaction categorisation |
| [Smart Waste Classifier](https://github.com/spandan3/smart-waste-classifier) | ConvNeXt-Tiny image classifier served with ONNX Runtime |

The project list lives in [`src/components/Projects.tsx`](src/components/Projects.tsx);
experience, education and skills are in [`src/components/Experience.tsx`](src/components/Experience.tsx)
and mirror `public/resume.pdf`.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, React Router and Lucide icons,
deployed on Vercel.

## Run it locally

Requires Node 20.19+ (or 22.12+).

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run lint
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

The resume linked from the home page is `public/resume.pdf`.
