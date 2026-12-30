import { useState, useEffect } from "react";
import { Brain, Menu } from "lucide-react";
import { profile } from "../data/portfolio";

const navigation = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Certifications",
  "Contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Header visibility
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = Math.max(0, window.scrollY);

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);

      // Auto-hide header on scroll
      if (currentScrollY <= 80 || open) {
        setVisible(true);
        lastScrollY = currentScrollY;
      } else if (currentScrollY > lastScrollY + 5) {
        setVisible(false);
        lastScrollY = currentScrollY;
      } else if (currentScrollY < lastScrollY - 5) {
        setVisible(true);
        lastScrollY = currentScrollY;
      }

      // Existing active navigation logic
      let current = "home";

      navigation.forEach((item) => {
        const id = item.toLowerCase();
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= 150
        ) {
          current = id;
        }
      });

      setActive(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, [open]);

  return (
    <header
      className="site-header"
      style={{
        transform:
          visible || open
            ? "translateY(0)"
            : "translateY(-110%)",
        transition: "transform 350ms ease-in-out",
      }}
      onFocusCapture={() => setVisible(true)}
    >
      <nav className="wrap nav">

        <a className="brand" href="#home">
          <span className="nav-logo">
            <Brain size={23} />
          </span>

          <span
            style={{
              background:
                "linear-gradient(90deg,#38bdf8,#818cf8,#a78bfa)",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              whiteSpace: "nowrap",
              fontWeight: 800,
              fontSize: "24px",
            }}
          >
            {profile.name}
          </span>
        </a>

        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Menu />
        </button>

        <div className={"navlinks " + (open ? "open" : "")}>
          {navigation.map((item) => (
            <a
              key={item}
              href={"#" + item.toLowerCase()}
              className={
                active === item.toLowerCase()
                  ? "active"
                  : ""
              }
              onClick={() => {
                setActive(item.toLowerCase());
                setOpen(false);
              }}
            >
              {item}
            </a>
          ))}
        </div>

      </nav>
    </header>
  );
}
