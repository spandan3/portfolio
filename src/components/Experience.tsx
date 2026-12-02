import { Link } from "react-router-dom"
import { ArrowLeft, Briefcase, FileText, GraduationCap, MapPin } from "lucide-react"

type Role = {
  title: string
  org: string
  location: string
  dates: string
  points: string[]
}

// Content mirrors public/resume.pdf (November 2026).
const roles: Role[] = [
  {
    title: "AI / ML Engineer Intern",
    org: "Compass Data & AI",
    location: "Toronto, Canada",
    dates: "Sep 2026 – Dec 2026",
    points: [
      "Building MCP (Model Context Protocol) servers that expose internal APIs and databases to LLM agents.",
      "Training and fine-tuning PyTorch/TensorFlow models for time-series forecasting and classification tasks.",
      "Implementing feature-store patterns and caching layers to cut feature-retrieval latency at inference time.",
      "Engineering Snowflake ETL pipelines and MLflow/Docker CI/CD for model tracking and deployment.",
    ],
  },
  {
    title: "Machine Learning Engineer",
    org: "WATonomous",
    location: "Waterloo, Canada",
    dates: "Jan 2026 – Apr 2026",
    points: [
      "Fine-tuned PyTorch trajectory-forecasting models, improving prediction precision by 50% in racing scenarios.",
      "Optimized model inference on edge compute hardware, cutting end-to-end navigation stack latency by 15%.",
      "Engineered real-time autonomous motion-planning algorithms in C++/ROS2 under sub-10ms constraints.",
      "Automated hardware-in-the-loop perception testing with Docker CI/CD pipelines before vehicle deployment.",
    ],
  },
  {
    title: "Software Engineering Intern",
    org: "Unity Health Toronto",
    location: "Toronto, Canada",
    dates: "Jan 2026 – Apr 2026",
    points: [
      "Built a full-stack clinical healthcare portal in TypeScript/React, backed by microservice Node.js/Next.js APIs.",
      "Deployed HIPAA/PHIPA-compliant cloud infrastructure on AWS (EC2, S3) for secure storage of patient data.",
      "Designed RESTful APIs with AWS RDS (PostgreSQL) to power real-time clinical action-plan generation.",
      "Built an automated Selenium testing framework, cutting manual QA regression time by 15+ hours per sprint.",
    ],
  },
  {
    title: "Machine Learning Research Assistant",
    org: "University of Waterloo",
    location: "Waterloo, Canada",
    dates: "Sep 2025 – Present",
    points: [
      "Built and validated predictive models on 200k+ eICU records with subgroup-stratified cross-validation.",
      "Authoring a research paper on ICU mortality prediction, trading off discrimination against calibration.",
      "Designed custom loss functions in PyTorch and statistical pipelines in R, reaching 90% cross-validated AUROC.",
      "Standardized reproducible experiment pipelines with Git+Docker, halving environment setup time across nodes.",
    ],
  },
  {
    title: "Software Engineering Intern",
    org: "Tech Mahindra",
    location: "Abu Dhabi, UAE",
    dates: "May 2025 – Aug 2025",
    points: [
      "Engineered scalable C# .NET microservices backing operations for a national-scale waste management system.",
      "Refactored state management in the Angular + Ionic mobile frontend, improving app load times by 30%.",
      "Collaborated cross-functionally on web frontend features in Angular, ensuring consistency across platforms.",
      "Optimized MS SQL query indexing strategies on Azure infrastructure, boosting API performance by 20%.",
    ],
  },
]

const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C++", "TypeScript", "C", "SQL", "R", "JavaScript", "Java"] },
  {
    group: "ML & Data",
    items: ["PyTorch", "TensorFlow", "NumPy", "MLflow", "FAISS/Qdrant", "Snowflake", "PostgreSQL", "LLM fine-tuning", "MCP"],
  },
  {
    group: "Frameworks & Infrastructure",
    items: ["FastAPI", "React", "Next.js", "Node.js", "AWS", "GCP", "Docker", "GitHub Actions", "REST APIs"],
  },
]

export default function Experience() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <nav className="flex items-center justify-between mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </Link>
          <div className="flex items-center gap-5 text-sm font-medium">
            <Link to="/projects" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
              Projects
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
            >
              <FileText className="w-4 h-4" />
              Resume (PDF)
            </a>
          </div>
        </nav>

        <header className="text-center mb-14">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">Experience</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            ML engineering, research and full-stack work across industry, healthcare and autonomous racing.
          </p>
        </header>

        <section aria-labelledby="work" className="mb-16">
          <h2 id="work" className="sr-only">
            Work experience
          </h2>
          <ol className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-3 space-y-10">
            {roles.map((role) => (
              <li key={`${role.org}-${role.title}`} className="pl-8 relative">
                <span className="absolute -left-[13px] top-1 flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 ring-4 ring-gray-50 dark:ring-gray-900">
                  <Briefcase className="w-3 h-3 text-white" />
                </span>
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{role.title}</h3>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">{role.dates}</span>
                  </div>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-600 dark:text-gray-300 mb-4">
                    <span className="font-semibold text-blue-600 dark:text-blue-400">{role.org}</span>
                    <span className="inline-flex items-center gap-1 text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      {role.location}
                    </span>
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-gray-700 dark:text-gray-300 leading-relaxed">
                    {role.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
            <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white mb-4">
              <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Education
            </h2>
            <p className="font-semibold text-gray-900 dark:text-white">University of Waterloo</p>
            <p className="text-gray-600 dark:text-gray-300">Bachelor of Computer Science (BCS) · Expected 2028</p>
            <ul className="mt-3 space-y-1 text-gray-700 dark:text-gray-300">
              <li>GPA 4.0/4.0</li>
              <li>Exec, Waterloo CS Club</li>
              <li>
                Coursework: Data Structures &amp; Algorithms, Machine Learning, Statistics, Linear Algebra, Databases
              </li>
            </ul>
          </section>

          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Skills</h2>
            <div className="space-y-4">
              {skills.map((s) => (
                <div key={s.group}>
                  <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">{s.group}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
