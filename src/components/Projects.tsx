import { Link } from "react-router-dom"
import { ArrowLeft, ExternalLink, Github, type LucideIcon } from "lucide-react"

type Project = {
  title: string
  description: string
  highlight: string
  technologies: string[]
  liveUrl?: string
  githubUrl: string
}

// Descriptions and numbers match each repository's README.
const projects: Project[] = [
  {
    title: "F1 Race Predictor",
    description:
      "Predicts the finishing order of Formula 1 races from pre-race data (qualifying, recent driver and team form, weather) with a LightGBM learning-to-rank model. A FastAPI backend serves predictions for every race since 2018 and upcoming ones, and an F1 data assistant answers questions with rule-based SQL, falling back to an LLM that writes validated, read-only queries.",
    highlight:
      "Podium hit rate 0.778 vs 0.750 for the grid-order baseline on the held-out 2025 season (NDCG@3 0.836 vs 0.840), after fixing look-ahead leakage in the form features.",
    technologies: ["Python", "LightGBM", "Optuna", "FastF1", "FastAPI", "SQL", "React", "TypeScript"],
    liveUrl: "https://predict-f1.vercel.app",
    githubUrl: "https://github.com/spandan3/f1-project",
  },
  {
    title: "SentimentFlow: Support Call QA",
    description:
      "Upload a customer-support call (a transcript or a recording) and get a turn-by-turn customer sentiment timeline, flagged key moments (escalation requests, churn risk, sentiment drops, empathy, resolution) and a transparent 0–100 QA scorecard that shows the evidence behind every point. Runs locally with zero external services; audio is transcribed with faster-whisper or an OpenAI-compatible API.",
    highlight:
      "A customer-support lexicon lifts VADER from 70.0% to 81.7% accuracy on a hand-labelled set of 120 support-call utterances.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "VADER", "faster-whisper", "React", "TypeScript", "Recharts"],
    githubUrl: "https://github.com/spandan3/sentiment-flow",
  },
  {
    title: "Poker Puzzle Trainer",
    description:
      "A heads-up No-Limit Hold'em trainer. It deals you a spot, grades your decision by expected value against the range of hands a model opponent could hold (never by how the hand turned out), shows the maths, and tracks your progress and leaks. You can also play full hands against a bot and have each decision analysed. A local LLM can optionally reword explanations, but every equity, pot-odds and EV number is computed by code.",
    highlight: "One-process FastAPI + React app with unit and Playwright end-to-end tests, run in CI on Windows and macOS.",
    technologies: ["Python", "FastAPI", "uv", "React", "TypeScript", "Vite", "Ollama", "Playwright"],
    githubUrl: "https://github.com/spandan3/poker-puzzle-trainer",
  },
  {
    title: "FinanceAI: Personal Finance Tracker",
    description:
      "A full-stack expense tracker that categorises transactions automatically: well-known merchants are matched by keyword and everything else goes to a TF-IDF + logistic regression model built for messy bank-statement text. Includes CSV import with review, a spending dashboard, JWT auth and a demo account with six months of data.",
    highlight:
      "61% accuracy (macro-F1 0.62, 7 classes) on descriptions the model never saw, from a 170 KB model that replaced a 127 MB fastai network.",
    technologies: ["Python", "FastAPI", "scikit-learn", "SQLAlchemy", "PostgreSQL", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/spandan3/personal-finance-tracker",
  },
  {
    title: "Smart Waste Classifier",
    description:
      "Take a photo of an item and find out which bin it belongs in. A fine-tuned ConvNeXt-Tiny classifies it as cardboard, glass, metal, paper, plastic or trash, shows the probability for every class, and gives disposal tips. Built for phones, with hardened image handling.",
    highlight:
      "97.4% accuracy on 1,010 held-out TrashNet photos. Exported to float16 ONNX (57 MB) and served without PyTorch in about 25 ms per image on a CPU.",
    technologies: ["Python", "fastai", "PyTorch", "ONNX Runtime", "FastAPI", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/spandan3/smart-waste-classifier",
  },
]

export default function Projects() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <nav className="flex items-center justify-between mb-10 text-sm font-medium">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </Link>
          <Link to="/experience" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            Experience
          </Link>
        </nav>

        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">My Projects</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Machine learning systems and full-stack apps. Each one runs locally in a few minutes, with tests and an
            honest write-up of how well it works.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <p className="text-center text-gray-500 dark:text-gray-400 mt-16">
          More on{" "}
          <a
            href="https://github.com/spandan3"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 animate-slide-up-stagger"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            {project.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">{project.description}</p>
          <p className="text-gray-800 dark:text-gray-200 leading-relaxed border-l-4 border-blue-500 pl-4">
            {project.highlight}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
          </div>
        </div>

        <div className="flex gap-3 lg:flex-col lg:items-end">
          {project.liveUrl && <ActionButton href={project.liveUrl} icon={ExternalLink} label="Live Demo" variant="primary" />}
          <ActionButton href={project.githubUrl} icon={Github} label="Code" variant="secondary" />
        </div>
      </div>
    </article>
  )
}

function TechBadge({ tech }: { tech: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 cursor-default">
      {tech}
    </span>
  )
}

function ActionButton({
  href,
  icon: Icon,
  label,
  variant,
}: {
  href: string
  icon: LucideIcon
  label: string
  variant: "primary" | "secondary"
}) {
  const baseClasses =
    "inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg whitespace-nowrap"
  const variantClasses =
    variant === "primary"
      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-blue-500/25"
      : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600"

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${baseClasses} ${variantClasses}`}>
      <Icon className="w-4 h-4" />
      <span className="text-sm">{label}</span>
    </a>
  )
}
