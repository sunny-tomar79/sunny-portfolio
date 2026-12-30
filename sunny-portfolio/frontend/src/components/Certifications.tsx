import { useState, useEffect } from "react";
import { ArrowUpRight, BadgeCheck, X } from "lucide-react";
import "./Certifications.css";

const logoPath = import.meta.env.BASE_URL + "logos/";

const certificates = [
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    logo: "data-analytics-essentials badge.png",
    fallback: "CISCO",
    color: "#38bdf8",
    file: "Cisco verified Data_Analytics_Essentials_certificate.pdf",
  },
  {
    title: "Machine Learning I",
    issuer: "Columbia+ (Columbia University)",
    logo: "columbia.png",
    fallback: "CU",
    color: "#60a5fa",
    file: "Machine learning columbia certificate.pdf",
  },
  {
    title: "NASA Space Apps Challenge 2026",
    issuer: "NASA Space Apps Challenge",
    logo: "nasa.jpg",
    fallback: "NASA",
    color: "#38bdf8",
    file: "certificate_sunny.t_2026__n_a_s_a__space__apps__challenge (1).jpeg",
  },
  {
    title: "Professional Diploma in Data Science",
    issuer: "Boston Institute of Analytics",
    logo: "boston.png",
    fallback: "BIA",
    color: "#38bdf8",
    file: "Sunny_Tomar_DATA_SCIENCE_Certificate_Boston.pdf",
  },
  {
    title: "Professional Diploma in Artificial Intelligence",
    issuer: "Boston Institute of Analytics",
    logo: "boston.png",
    fallback: "BIA",
    color: "#a78bfa",
    file: "Sunny_Tomar_ARTIFICIAL_INTELLIGENCE_Certificate_Boston.pdf",
  },
  {
    title: "Google Analytics Certification",
    issuer: "Google Skillshop",
    logo: "google.png",
    fallback: "G",
    color: "#4285f4",
    file: "Google certificate.pdf",
  },
  {
    title: "Power BI for Beginners",
    issuer: "Simplilearn SkillUp",
    logo: "powerbi.png",
    fallback: "BI",
    color: "#facc15",
    file: "Power_Bi for Beginers.pdf",
  },
  {
    title: "Deep Learning & Computer Vision 101",
    issuer: "Infosys Springboard",
    logo: "Springboard.jpg",
    fallback: "IS",
    color: "#a78bfa",
    file: "deep learning certificate.pdf",
  },
  {
    title: "Data Visualisation using Python",
    issuer: "Infosys Springboard",
    logo: "Springboard.jpg",
    fallback: "IS",
    color: "#22d3ee",
    file: "Data Visualisation using Python.pdf",
  },
  {
    title: "Statistical Inference using Python",
    issuer: "Infosys Springboard",
    logo: "Springboard.jpg",
    fallback: "IS",
    color: "#34d399",
    file: "Statistical Inference using Python certificate.pdf",
  },
  {
    title: "Python for Data Science",
    issuer: "Infosys Springboard",
    logo: "Springboard.jpg",
    fallback: "IS",
    color: "#38bdf8",
    file: "Python for Data Science.pdf",
  },
  {
    title: "AI Ready Teacher / AI Foundations",
    issuer: "Jio",
    logo: "jio.png",
    fallback: "JIO",
    color: "#60a5fa",
    file: "Jio Ai certificate.pdf",
  },
  {
    title: "Prompt Engineering",
    issuer: "AI / Certification",
    logo: "google.png",
    fallback: "PE",
    color: "#a78bfa",
    file: "Prompt Engineering.pdf",
  },
];

type Certificate = (typeof certificates)[number];

const certificatePath =
  import.meta.env.BASE_URL +
  "portfolio-certificates/public/certificates/";

function CertificateLogo({ cert }: { cert: Certificate }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="certificate-logo" style={{ color: cert.color }}>
      {failed ? (
        <span>{cert.fallback}</span>
      ) : (
        <img
          src={logoPath + cert.logo}
          alt={cert.issuer + " logo"}
          className="certificate-brand-image"
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Certificate | null>(null);

  const visibleCertificates = showAll
    ? certificates
    : certificates.slice(0, 3);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selected]);

  return (
    <section
      id="certifications"
      className="wrap section certifications-section"
    >
      <div className="certifications-header">
        <div>
          <p className="eyebrow">CERTIFICATIONS</p>
          <h2>My Professional Certifications</h2>
        </div>

        <button
          type="button"
          className="cert-view-all"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
        >
          {showAll ? "Show Less" : "View All"}
          <ArrowUpRight size={17} />
        </button>
      </div>

      <div className="certifications-grid">
        {visibleCertificates.map((cert) => (
          <button
            type="button"
            key={cert.title}
            className="certificate-card"
            onClick={() => setSelected(cert)}
          >
            <CertificateLogo cert={cert} />

            <div className="certificate-info">
              <h3>{cert.title}</h3>

              <div className="certificate-issuer">
                {cert.issuer}
                <BadgeCheck size={15} />
              </div>
            </div>

            <ArrowUpRight size={17} className="certificate-arrow" />
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="certificate-modal-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="certificate-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={(event) => event.stopPropagation()}
            onContextMenu={(event) => event.preventDefault()}
          >
            <div className="certificate-modal-header">
              <div>
                <h3>{selected.title}</h3>
                <p>{selected.issuer}</p>
              </div>

              <button
                type="button"
                className="certificate-close"
                aria-label="Close certificate"
                autoFocus
                onClick={() => setSelected(null)}
              >
                <X size={24} />
              </button>
            </div>

            <div className="certificate-preview">
              {selected.file.endsWith(".pdf") ? (
                <iframe
                  src={
                    certificatePath +
                    encodeURIComponent(selected.file) +
                    "#toolbar=0&navpanes=0"
                  }
                  title={selected.title}
                />
              ) : (
                <img
                  src={certificatePath + encodeURIComponent(selected.file)}
                  alt={selected.title}
                  draggable={false}
                  onContextMenu={(event) => event.preventDefault()}
                  style={{
                    userSelect: "none",
                    WebkitUserSelect: "none",
                  }}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
