import { profile } from "../data/portfolio";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Gauge,
  Wrench,
} from "lucide-react";

import "./Projects.css";

interface ProjectItem {
  category: string;
  title: string;
  description: string;
  metric: string;
  model: string;
  theme: "purple" | "blue" | "cyan" | "violet";
  github: string;
  liveUrl?: string;
}

const projects: ProjectItem[] = [
  {
    category: "GeoAI",
    title: "RainfallScope India (Earth System Trend Detective)",
    description:
      "NASA Space Apps Challenge 2026 (Team GeoMinds): India rainfall and precipitation trend analysis using NASA satellite data, statistical methods, and interactive visualization.",
    metric: "NASA Space Apps 2026",
    model: "Python + Streamlit",
    theme: "cyan",
    github:
      "https://github.com/sunny-tomar79/GeoMinds-Earth-System-Trend-Detective",
    liveUrl:
      "https://geominds-earth-system-trend-detective-l28lxlrkyrwseju3dz9uhh.streamlit.app/",
  },
  {
    category: "ML",
    title: "Mobile Transaction Fraud Prediction",
    description:
      "Classify mobile transactions as fraudulent or legitimate using data preprocessing, EDA, feature preparation, and model comparison across Logistic Regression, Random Forest, XGBoost, and AdaBoost.",
    metric: "ROC-AUC: 99.6%",
    model: "Acc: 99.23% · ML",
    theme: "blue",
    github:
      "https://github.com/sunny-tomar79/Mobile_Transaction_Fraud_Prediction",
  },
  {
    category: "BI",
    title: "Amazon & EdTech Power BI Dashboards",
    description:
      "Interactive Power BI dashboards analyzing Amazon global sales performance, profitability, course categories, languages, skills, and learner engagement trends.",
    metric: "Multi-Year KPIs",
    model: "Power BI + DAX",
    theme: "purple",
    github:
      "https://github.com/sunny-tomar79/Amazon_Global_Sales_PowerBI_Dashboard",
  },
  {
    category: "ML",
    title: "Classifying Shooting Incident Fatality",
    description:
      "Classify NYC shooting incident outcomes using demographic, temporal, and spatial features with missing-value handling, feature engineering, Random Forest, and Gradient Boosting.",
    metric: "ROC-AUC: >99%",
    model: "RF + Gradient Boosting",
    theme: "violet",
    github:
      "https://github.com/sunny-tomar79/Classifying_Shooting_Incident_Fatality",
  },
  {
    category: "ML",
    title: "Solar Energy Prediction",
    description:
      "Predict annual solar energy production using developer, region, and equipment features to support installation planning and site evaluation.",
    metric: "Predictive Modeling",
    model: "Python + Scikit-learn",
    theme: "blue",
    github: "https://github.com/sunny-tomar79/Solar_Energy_Prediction",
  },
  {
    category: "ML",
    title: "Customer Churn Prediction",
    description:
      "Customer churn modeling workflow recently completed and queued for GitHub upload; repository link will be attached once published.",
    metric: "In Progress",
    model: "Python + ML",
    theme: "cyan",
    github: "",
  },
];

function openExternal(url?: string) {
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function Projects() {
  return (
    <section id="projects" className="wrap section featured-projects">
      <div className="featured-projects-header">
        <div>
          <p className="eyebrow">FEATURED PROJECTS</p>

          <h2>Real-World Work</h2>

          <p className="featured-projects-description">
            End-to-end machine learning, geospatial analytics, and BI
            dashboards built across internships, hackathons, and coursework.
          </p>
        </div>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="view-all-projects"
        >
          View All Projects
          <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="featured-projects-grid">
        {projects.map((project) => (
          <article className="featured-project-card" key={project.title}>
            <div className={`project-banner ${project.theme}`}>
              <span className="project-category">{project.category}</span>

              <svg
                className="project-wave"
                viewBox="0 0 400 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 75 C75 30 125 95 205 50 S330 20 400 65 V100 H0 Z"
                  fill="#091426"
                />

                <path
                  d="M0 85 C85 40 130 90 230 55 S340 30 400 75"
                  fill="none"
                  stroke="#65d9ff"
                  strokeOpacity=".45"
                  strokeWidth="1.4"
                />

                <path
                  d="M0 92 C90 55 150 95 245 65 S345 40 400 82"
                  fill="none"
                  stroke="#a78bfa"
                  strokeOpacity=".4"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            <div className="featured-project-body">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-metrics">
                <span>
                  <Gauge size={15} />
                  {project.metric}
                </span>

                <span>
                  <Wrench size={15} />
                  {project.model}
                </span>
              </div>

              <div className="featured-project-actions">
                <button
                  type="button"
                  disabled={!project.github}
                  onClick={() => openExternal(project.github)}
                >
                  Case Study
                </button>

                <button
                  type="button"
                  disabled={!project.liveUrl && !project.github}
                  onClick={() =>
                    openExternal(project.liveUrl || project.github)
                  }
                >
                  {project.liveUrl ? "Live Demo" : "Repo Link"}
                  <ExternalLink size={14} />
                </button>

                <button
                  type="button"
                  className="project-github"
                  aria-label={`${project.title} GitHub`}
                  disabled={!project.github}
                  onClick={() => openExternal(project.github)}
                >
                  <Github size={18} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
