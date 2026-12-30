
import LiveDataLab from "./components/LiveDataLab";
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

import {
  About,
  Skills,
  Journey,
} from "./components/Sections";

import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

import { profile } from "./data/portfolio";

import {
  Linkedin,
  Github,
  Mail,
  ArrowUp,
} from "lucide-react";

export default function App() {
  return (
    <>
      <AnimatedBackground />

      <Navbar />

      <main>
        <Hero />

        <About />

        <Skills />

        <Projects />

        {/* LIVE ANIMATED DATA SCIENCE LAB */}

        <LiveDataLab />

        <Journey />

        <Certifications />

        <Contact />
      </main>

      {/* FOOTER SECTION */}

      <footer
        className="portfolio-footer"
        style={{
          borderTop: "none",
          paddingTop: "10px",
          paddingBottom: "15px",
        }}
      >
        <div
          className="wrap footer-content"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "15px",
            paddingBottom: "20px",
            borderBottom: "1px solid #1b2b40",
          }}
        >
          {/* LEFT SIDE SOCIAL ICONS */}

          <div
            className="footer-actions"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <a
              className="footer-social"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            <a
              className="footer-social"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            <a
              className="footer-social"
              href={"mailto:" + profile.email}
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* RIGHT SIDE BACK TO TOP */}

          <a
            className="footer-top"
            href="#home"
          >
            <ArrowUp size={15} />
            Back to Top
          </a>
        </div>

        {/* COPYRIGHT */}

        <div
          className="wrap footer-copyright"
          style={{
            textAlign: "center",
            paddingTop: "18px",
            paddingBottom: "5px",
            borderTop: "none",
          }}
        >
          © {new Date().getFullYear()} {profile.name}.
          All rights reserved.
        </div>
      </footer>
    </>
  );
}
