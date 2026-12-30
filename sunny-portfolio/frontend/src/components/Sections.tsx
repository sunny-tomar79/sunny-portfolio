import { useState } from "react";

import {
  MapPin,
  Download,
  Brain,
  Code2,
  CalendarDays,
  CircleCheck,
  Database,
  SlidersHorizontal,
  BarChart3,
  LineChart,
  Layers,
  Target,
  TrendingUp,
  GraduationCap,
  Briefcase,
  Rocket,
  ChevronRight,
  Sparkles,
  LayoutGrid,
} from "lucide-react";

import {
  SiPython,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiTensorflow,
  SiPytorch,
  SiHuggingface,
  SiDocker,
  SiMongodb,
  SiGit,
} from "react-icons/si";

import { FaAws } from "react-icons/fa";

import { experience, profile } from "../data/portfolio";

import "./About.css";
import "./AboutFocus.css";
import "./Skills.css";
import "./Workflow.css";

/* =====================================
   ABOUT ME
===================================== */

export function About() {
  return (
    <section id="about" className="wrap section about-layout">
      <div className="about-art">
        <div className="about-profile">
          <div className="about-photo-container">
            <div className="about-energy-ring ring-one" />
            <div className="about-energy-ring ring-two" />
            <div className="about-photo-frame">
              <img
                src={import.meta.env.BASE_URL + "profile.jpeg"}
                alt={profile.name}
                draggable={false}
              />
            </div>
          </div>
          <div className="about-profile-info">
            <h3>{profile.name}</h3>
            <span>{profile.role}</span>
          </div>
        </div>
      </div>

      <div className="about-copy">
        <p className="eyebrow">ABOUT ME</p>

        <h2>
          Data Scientist &amp;{" "}
          <span className="about-gradient">ML Evaluator</span>
        </h2>

        <p>
          Jr. Data Scientist with hands-on experience in data analysis,
          machine learning, data validation, and technical evaluation. Skilled
          in Python, SQL, Statistics, Power BI, and Tableau, building
          end-to-end predictive modeling projects and reproducible workflows.
        </p>

        <div className="about-meta">
          <span>
            <MapPin size={18} />
            {profile.location}
          </span>

          <span>
            <GraduationCap size={19} />
            M.Sc. Data Science (IGNOU)
          </span>

          <span>
            <CalendarDays size={18} />
            ExcelR Edtech &amp; Spinnaker
          </span>
        </div>

        <div className="about-tech-badges">
          <span>
            <SiPython size={17} color="#60a5fa" /> Python
          </span>
          <span>
            <BarChart3 size={17} color="#22d3ee" /> Data Analytics
          </span>
          <span>
            <Sparkles size={17} color="#a78bfa" /> Machine Learning
          </span>
          <span>
            <Layers size={17} color="#34d399" /> Power BI &amp; SQL
          </span>
        </div>
      </div>

      <div className="about-right">
        <div className="about-focus">
          <h3>
            <Target size={24} /> Currently Focusing On
          </h3>
          {[
            {
              title: "Data Validation & QA",
              description: "Auditing ML workflows & data quality",
              Icon: BarChart3,
              color: "#38bdf8",
            },
            {
              title: "Predictive Modeling",
              description: "Classification, regression & ROC-AUC",
              Icon: Brain,
              color: "#a78bfa",
            },
            {
              title: "Geospatial & Time Series",
              description: "Satellite & precipitation trend analysis",
              Icon: Layers,
              color: "#38bdf8",
            },
            {
              title: "BI & Reporting",
              description: "Power BI dashboards & KPI tracking",
              Icon: Code2,
              color: "#a78bfa",
            },
          ].map(({ title, description, Icon, color }) => (
            <div className="about-focus-item" key={title}>
              <CircleCheck size={19} className="focus-check" />
              <Icon size={25} style={{ color }} className="focus-tech-icon" />
              <div className="focus-item-copy">
                <strong>{title}</strong>
                <small>{description}</small>
              </div>
            </div>
          ))}
        </div>
        <a
          className="about-resume-button"
          href={import.meta.env.BASE_URL + "resume.docx"}
          download
        >
          Download Resume <Download size={18} />
        </a>
      </div>
    </section>
  );
}

/* =====================================
   TECHNICAL SKILLS
===================================== */

const skillFilters = [
  "All",
  "Programming",
  "ML / DL",
  "GenAI & NLP",
  "Data & Databases",
  "Visualization",
  "Deployment",
];

const skillItems = [
  {
    name: "Python",
    icon: SiPython,
    color: "#3776AB",
    category: "Programming",
  },
  {
    name: "SQL Server / MySQL",
    icon: Database,
    color: "#38BDF8",
    category: "Data & Databases",
  },
  {
    name: "Pandas",
    icon: SiPandas,
    color: "#A78BFA",
    category: "Data & Databases",
  },
  {
    name: "NumPy",
    icon: SiNumpy,
    color: "#4DABCF",
    category: "Programming",
  },
  {
    name: "scikit-learn",
    icon: SiScikitlearn,
    color: "#F89939",
    category: "ML / DL",
  },
  {
    name: "TensorFlow",
    icon: SiTensorflow,
    color: "#FF6F00",
    category: "ML / DL",
  },
  {
    name: "PyTorch",
    icon: SiPytorch,
    color: "#EE4C2C",
    category: "ML / DL",
  },
  {
    name: "NLP & GenAI",
    icon: Sparkles,
    color: "#E2E8F0",
    category: "GenAI & NLP",
  },
  {
    name: "Hugging Face",
    icon: SiHuggingface,
    color: "#FFD21E",
    category: "GenAI & NLP",
  },
  {
    name: "Streamlit",
    icon: SiDocker,
    color: "#2496ED",
    category: "Deployment",
  },
  {
    name: "Tableau & BI",
    icon: FaAws,
    color: "#FF9900",
    category: "Visualization",
  },
  {
    name: "Power BI",
    icon: BarChart3,
    color: "#F2C811",
    category: "Visualization",
  },
  {
    name: "Matplotlib / Plotly",
    icon: LineChart,
    color: "#60A5FA",
    category: "Visualization",
  },
  {
    name: "SciPy & Stats",
    icon: SiMongodb,
    color: "#47A248",
    category: "Data & Databases",
  },
  {
    name: "Git & Jupyter",
    icon: SiGit,
    color: "#F05032",
    category: "Deployment",
  },
];

export function Skills() {
  const [filter, setFilter] = useState("All");

  const visibleSkills =
    filter === "All"
      ? skillItems
      : skillItems.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="wrap section">
      <div
        className="skills-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "24px",
          marginBottom: "36px",
        }}
      >
        <div style={{ flex: "1 1 320px" }}>
          <p className="eyebrow">TECHNICAL SKILLS</p>

          <h2>My Toolbox</h2>

          <p className="skills-subtitle">
            Tools and libraries used across data validation, statistical
            modeling, machine learning, and BI reporting.
          </p>
        </div>

        <div className="tabs skill-filters" style={{ flex: "1 1 420px" }}>
          {skillFilters.map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
              }}
            >
              {item === "All" && <LayoutGrid size={14} />}
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="skillgrid portfolio-skillgrid">
        {visibleSkills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div
              className="panel skill"
              key={skill.name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "14px",
                minHeight: "138px",
              }}
            >
              <span
                className="skill-icon"
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: "54px",
                  height: "54px",
                  borderRadius: "14px",
                  background: `${skill.color}1a`,
                  boxShadow: `inset 0 0 14px ${skill.color}22`,
                }}
              >
                <Icon size={28} style={{ color: skill.color }} />
              </span>

              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                }}
              >
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =====================================
   FEATURED PROJECT
===================================== */

export function Projects() {
  return (
    <section id="projects" className="wrap section">
      <p className="eyebrow">FEATURED PROJECT</p>

      <h2>Real-World Work</h2>

      <article className="panel project">
        <div className="chart">
          <TrendingUp size={100} />
          <small>RainfallScope India · NASA Space Apps 2026</small>
        </div>

        <div>
          <h3>RainfallScope India (Earth System Trend Detective)</h3>

          <p>
            India rainfall and precipitation trend analysis built with NASA
            satellite data, statistical methods, and an interactive Streamlit
            application.
          </p>

          <ul>
            <li>
              Satellite precipitation EDA, trend detection, and feature checks.
            </li>
            <li>
              Interactive Streamlit visualization for regional comparisons.
            </li>
            <li>
              Reproducible Python workflow published on GitHub.
            </li>
          </ul>

          <div className="tags">
            {[
              "Python",
              "Streamlit",
              "Pandas",
              "Statistics",
              "NASA Data",
              "GitHub",
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <a
            className="btn outline"
            href="https://geominds-earth-system-trend-detective-l28lxlrkyrwseju3dz9uhh.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Streamlit App ↗
          </a>

          <details>
            <summary>Project overview</summary>

            <p>
              Team GeoMinds submission for NASA Space Apps Challenge 2026,
              paired with repositories for Mobile Transaction Fraud Prediction
              (99.23% accuracy, 99.6% ROC-AUC), Classifying Shooting Incident
              Fatality (&gt;99% ROC-AUC), Solar Energy Prediction, and Power BI
              dashboards.
            </p>
          </details>
        </div>
      </article>
    </section>
  );
}

/* =====================================
   MY APPROACH - NEW WORKFLOW
===================================== */

export function Workflow() {
  const steps = [
    {
      icon: Database,
      title: "Data Collection",
      color: "#38bdf8",
    },
    {
      icon: SlidersHorizontal,
      title: "Data Preparation",
      color: "#22d3ee",
    },
    {
      icon: BarChart3,
      title: "EDA & Insights",
      color: "#a78bfa",
    },
    {
      icon: Layers,
      title: "Model Building",
      color: "#38bdf8",
    },
    {
      icon: CircleCheck,
      title: "Evaluation & Tuning",
      color: "#34d399",
    },
    {
      icon: Rocket,
      title: "Deployment (MLOps)",
      color: "#a78bfa",
    },
  ];

  return (
    <section id="workflow" className="wrap section approach-section">
      <div className="approach-heading">
        <p className="eyebrow">MY APPROACH</p>

        <h2>From Data to Impact</h2>

        <p className="approach-description">
          End-to-end workflow for validating, modeling, and shipping
          data-driven solutions.
        </p>
      </div>

      <div className="approach-content">
        <div className="approach-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="approach-card" key={step.title}>
                <Icon size={25} style={{ color: step.color }} />

                <span>
                  <strong>{index + 1}.</strong> {step.title}
                </span>

                {index < steps.length - 1 && (
                  <ChevronRight size={18} className="approach-arrow" />
                )}
              </div>
            );
          })}
        </div>

        <div className="approach-impact">
          <Sparkles size={22} />
          <span>Real-World Impact</span>
        </div>
      </div>
    </section>
  );
}

/* =====================================
   EXPERIENCE & EDUCATION
===================================== */

export function Journey() {
  const academicDetails = [
    {
      title: "M.Sc. in Data Science and Analytics",
      college: "IGNOU",
      year: "Jan 2026 – Present",
    },
    {
      title: "Professional Diplomas in Data Science & AI",
      college: "Boston Institute of Analytics (Gurugram)",
      year: "Jul 2024 – Jun 2025",
    },
    {
      title: "B.A. (Hons.) in Political Science",
      college: "University of Delhi (CGPA: 7.35/10)",
      year: "2022 – 2025",
    },
  ];

  return (
    <div className="wrap section journey-layout">
      {/* EXPERIENCE */}

      <section id="experience" className="journey-column">
        <p className="eyebrow journey-label">
          <Briefcase size={21} />
          EXPERIENCE
        </p>

        <div className="journey-timeline">
          <div className="journey-item">
            <h3>Jr. Data Scientist</h3>

            <div className="journey-meta">
              <span>ExcelR Edtech Pvt. Ltd., Noida</span>
              <span className="journey-dot">•</span>
              <span>Jan 2026 – Present</span>
            </div>

            <ul className="journey-points">
              {experience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="journey-item">
            <h3>Data Science Intern</h3>

            <div className="journey-meta">
              <span>Spinnaker Analytics LLC (Remote)</span>
              <span className="journey-dot">•</span>
              <span>Mar 2025 – May 2025</span>
            </div>

            <ul className="journey-points">
              <li>
                Built ML models for Solar Energy Production and Classifying
                Shooting Incident Fatality (&gt;99% ROC-AUC).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* EDUCATION */}

      <section id="education" className="journey-column">
        <p className="eyebrow journey-label">
          <GraduationCap size={23} />
          EDUCATION
        </p>

        <div className="journey-timeline">
          {academicDetails.map((item) => (
            <div className="journey-item" key={item.title}>
              <h3>{item.title}</h3>

              <div className="journey-meta">
                <span>{item.college}</span>
                <span className="journey-dot">•</span>
                <span>{item.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
