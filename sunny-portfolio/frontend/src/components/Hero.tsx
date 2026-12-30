import { useEffect, useState } from "react";

import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Layers,
  Award,
  Briefcase,
  BarChart3,
} from "lucide-react";

import "./Contact.css";
import BrainAnimation from "./BrainAnimation";
import { profile } from "../data/portfolio";

/* ==============================
   ANIMATED PROFESSIONAL TITLES
============================== */

const roles = [
  "Data Scientist",
  "Data Analyst",
  "AI & ML Engineer",
  "Machine Learning Enthusiast",
  "Analytics & BI Specialist",
];

const technologies = [
  "Machine Learning",
  "Data Analytics",
  "Data Science",
  "Generative AI",
  "Deep Learning",
  "NLP",
  "Power BI",
  "Python & SQL",
];

const statistics = [
  {
    number: "15+",
    label: "DS & BI Projects",
    icon: Code2,
    color: "#38BDF8",
  },
  {
    number: "5+",
    label: "ML Models & Dashboards",
    icon: Layers,
    color: "#22D3EE",
  },
  {
    number: "15+",
    label: "Core Certifications",
    icon: Award,
    color: "#A78BFA",
  },
  {
    number: "2025–27",
    label: "Experience & Internships",
    icon: Briefcase,
    color: "#38BDF8",
  },
  {
    number: "99.6%",
    label: "Best ROC-AUC Score",
    icon: BarChart3,
    color: "#22D3EE",
  },
];

export default function Hero() {
  /* ==============================
     TYPEWRITER ANIMATION
  ============================== */

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && displayText === currentRole) {
      delay = 2500;
    }

    if (isDeleting && displayText === "") {
      delay = 300;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((previous) => (previous + 1) % roles.length);
      } else {
        setDisplayText(
          currentRole.substring(
            0,
            displayText.length + (isDeleting ? -1 : 1)
          )
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <>
      <style>{`
        /* ==============================
           HERO TEXT DESIGN
        ============================== */

        .hero-intro {
          min-width: 0;
        }

        .hero-intro .eyebrow {
          letter-spacing: 2.5px;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .hero-intro h1 {
          margin-bottom: 8px;
          line-height: 1.15;
        }

        .hero-intro h1 .hero-animated-role {
          display: block;

          font-size: clamp(28px, 3vw, 49px);
          font-weight: 800;
          line-height: 1.25;

          margin-top: 10px;
          min-height: 1.25em;

          background: linear-gradient(
            100deg,
            #b49bff 0%,
            #818cf8 45%,
            #67c8ff 100%
          );

          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          animation: hero-gradient-flow 6s ease infinite;

          overflow-wrap: anywhere;
        }

        @keyframes hero-gradient-flow {
          0%, 100% {
            background-position: 0% center;
          }

          50% {
            background-position: 100% center;
          }
        }

        .hero-intro h1 .hero-typing-cursor {
          display: inline-block;
          width: 3px;
          height: 0.95em;

          margin-left: 6px;

          background: #7dd3fc;
          border-radius: 3px;

          vertical-align: -0.08em;

          box-shadow: 0 0 12px rgba(56, 189, 248, 0.6);

          animation: hero-cursor-blink 0.8s infinite;
        }

        @keyframes hero-cursor-blink {
          0%, 45% {
            opacity: 1;
          }

          50%, 100% {
            opacity: 0;
          }
        }

        .hero-intro .hero-specialization {
          font-size: clamp(16px, 1.4vw, 23px);
          font-weight: 650;
          line-height: 1.65;

          color: #e2e8f0;

          margin-top: 0;
          margin-bottom: 12px;
        }

        .hero-intro .hero-description {
          max-width: 720px;

          font-size: clamp(15px, 1.2vw, 19px);
          line-height: 1.85;

          color: #a8b8ce;

          margin-bottom: 28px;
        }

        .hero-intro .actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .hero-intro .actions .btn {
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .hero-intro .actions .btn:hover {
          transform: translateY(-3px);

          box-shadow:
            0 8px 25px rgba(99, 102, 241, 0.3);
        }

        .hero-intro .actions a:not(.btn) {
          transition:
            color 0.3s ease,
            transform 0.3s ease;
        }

        .hero-intro .actions a:not(.btn):hover {
          color: #38bdf8;
          transform: translateY(-3px);
        }

        /* ==============================
           AI CORE TECHNOLOGY ORBIT
        ============================== */

        .ai-orbit-visual {
          position: relative;
          isolation: isolate;
          --orbit-x: 240px;
          --orbit-y: 150px;
        }

        .ai-orbit-labels {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 5;
        }

        .ai-orbit-label {
          position: absolute;
          top: 46%;
          left: 50%;

          padding: 10px 15px;

          color: #e0f2fe;
          background: rgba(8, 25, 45, 0.92);

          border: 1px solid rgba(76, 172, 235, 0.55);
          border-radius: 10px;

          font-size: 13px;
          font-weight: 500;
          white-space: nowrap;

          box-shadow:
            0 0 15px rgba(56, 189, 248, 0.15),
            inset 0 0 10px rgba(56, 189, 248, 0.04);

          animation: ai-label-orbit 32s linear infinite;

          will-change: transform, opacity;
        }

        @keyframes ai-label-orbit {
          0%, 100% {
            transform:
              translate(-50%, -50%)
              translateX(calc(var(--orbit-x) * -1))
              scale(0.95);

            opacity: 0.85;
          }

          12.5% {
            transform:
              translate(-50%, -50%)
              translate(
                calc(var(--orbit-x) * -0.707),
                calc(var(--orbit-y) * -0.707)
              )
              scale(0.85);

            opacity: 0.55;
          }

          25% {
            transform:
              translate(-50%, -50%)
              translateY(calc(var(--orbit-y) * -1))
              scale(0.75);

            opacity: 0.35;
          }

          37.5% {
            transform:
              translate(-50%, -50%)
              translate(
                calc(var(--orbit-x) * 0.707),
                calc(var(--orbit-y) * -0.707)
              )
              scale(0.85);

            opacity: 0.55;
          }

          50% {
            transform:
              translate(-50%, -50%)
              translateX(var(--orbit-x))
              scale(0.95);

            opacity: 0.85;
          }

          62.5% {
            transform:
              translate(-50%, -50%)
              translate(
                calc(var(--orbit-x) * 0.707),
                calc(var(--orbit-y) * 0.707)
              )
              scale(1.05);

            opacity: 1;
          }

          75% {
            transform:
              translate(-50%, -50%)
              translateY(calc(var(--orbit-y) * 1))
              scale(1.12);

            opacity: 1;
          }

          87.5% {
            transform:
              translate(-50%, -50%)
              translate(
                calc(var(--orbit-x) * -0.707),
                calc(var(--orbit-y) * 0.707)
              )
              scale(1.05);

            opacity: 1;
          }
        }

        /* ==============================
           TABLET RESPONSIVE
        ============================== */

        @media (max-width: 1100px) {
          .ai-orbit-visual {
            --orbit-x: 180px;
            --orbit-y: 120px;
          }

          .ai-orbit-label {
            font-size: 12px;
            padding: 8px 12px;
          }

          .hero-stat-item {
            justify-content: flex-start;
          }

          .hero-intro h1 .hero-animated-role {
            font-size: clamp(25px, 3.5vw, 40px);
          }
        }

        /* ==============================
           MOBILE RESPONSIVE
        ============================== */

        @media (max-width: 600px) {
          .hero-intro h1 .hero-animated-role {
            font-size: 28px;
            min-height: 2.5em;
          }

          .hero-intro .hero-specialization {
            font-size: 16px;
            line-height: 1.7;
          }

          .hero-intro .hero-description {
            font-size: 15px;
            line-height: 1.8;
          }

          .hero-intro .actions {
            gap: 10px;
          }

          .ai-orbit-visual {
            --orbit-x: 105px;
            --orbit-y: 100px;
          }

          .ai-orbit-label {
            font-size: 10px;
            padding: 6px 9px;
            border-radius: 7px;
          }

          .hero-stats-panel {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            padding: 22px 16px;
            gap: 24px 14px;
          }

          .hero-stat-content strong {
            font-size: 25px;
          }

          .hero-stat-icon {
            width: 20px;
            height: 20px;
          }
        }

        /* ==============================
           REDUCED MOTION
        ============================== */

        @media (prefers-reduced-motion: reduce) {
          .hero-intro h1 .hero-animated-role {
            animation: none;
          }

          .hero-intro h1 .hero-typing-cursor {
            animation: none;
            display: none;
          }

          .ai-orbit-labels {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-content: flex-end;
            gap: 8px;
          }

          .ai-orbit-label {
            position: static;
            animation: none;
            transform: none;
            opacity: 1;
          }
        }
      `}</style>

      {/* HERO SECTION */}

      <section id="home" className="hero wrap">
        <div className="hero-intro">
          <p className="eyebrow">HELLO, I&apos;M</p>

          <h1>
            {profile.name}

            <span className="hero-animated-role" aria-label={profile.role}>
              {displayText}

              <span className="hero-typing-cursor" aria-hidden="true" />
            </span>
          </h1>

          <h3 className="hero-specialization">
            {profile.role} · {profile.location}
          </h3>

          <p className="hero-description">
            Jr. Data Scientist focused on data validation, machine learning,
            statistical analysis, and BI dashboards — turning real-world
            datasets into reliable, reproducible decisions.
          </p>

          <div className="actions">
            <a className="btn" href="#projects">
              Explore Projects →
            </a>

            <a className="btn outline" href={profile.resume} download>
              Download Resume
            </a>

            <a
              aria-label="LinkedIn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
            </a>

            <a
              aria-label="GitHub"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github />
            </a>

            <a aria-label="Email" href={"mailto:" + profile.email}>
              <Mail />
            </a>
          </div>
        </div>

        {/* EXISTING ULTRON GLOBE */}

        <div className="visual ai-orbit-visual">
          <BrainAnimation />

          {/* ROTATING TECHNOLOGY LABELS */}

          <div className="ai-orbit-labels">
            {technologies.map((technology, index) => (
              <span
                key={technology}
                className="ai-orbit-label"
                style={{
                  animationDelay: `${-index * 4}s`,
                }}
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION */}

      <section className="wrap section glance-section">
        <div className="glance-heading">
          <p className="eyebrow">AT A GLANCE</p>

          <h2>
            Numbers that
            <br />
            Tell My Story
          </h2>
        </div>

        <div className="glance-grid">
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="glance-card" key={stat.label}>
                <Icon
                  size={27}
                  strokeWidth={1.8}
                  style={{ color: stat.color }}
                />

                <strong>{stat.number}</strong>

                <span>{stat.label}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
