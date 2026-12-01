import { useEffect, useMemo, useRef, useState } from "react";
import HomeSection from "./components/HomeSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ProjectDetails from "./components/ProjectDetails";
import SkillsSection from "./components/SkillsSection";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import SocialLinks from "./components/SocialLinks";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://personal-portfolio-jszx.onrender.com/api"
).replace(/\/$/, "");

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" }
];

const fallbackProjects = [
  {
    _id: "fallback-1",
    title: "Personal Portfolio",
    description:
      "My personal developer portfolio website showcasing my projects, skills, and experience, built with React and Vite.",
    category: "Portfolio",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node",
      "MongoDB"
    ],
    github: "https://github.com/genzdeveloper2307/_PORTFOLIO_.git",
    liveDemo: "https://personal-portfolio-dh6t.onrender.com/",
    image: "",
    featured: true,
    active: true,
    order: 1
  },
  {
    _id: "fallback-2",
    title: "NO_ARREAR ",
    description:
      "Developed a full-stack MERN application that helps students prepare for semester examinations using AI-powered study assistance.\n" + 
      " Integrated Google Gemini AI to generate important questions and answers from uploaded previous-year question papers and study materials.\n" + 
      " Implemented PDF text extraction, manual question entry, saved question sets, study material management, and secure student authentication.\n" + 
      " Built role-based student and admin dashboards with MongoDB-backed data management. Deployed the application using Render and integrated Brevo for email verification and password recovery.",
    category: "Full Stack",
    technologies: [ 
      "React",
      "Node.js",
      "Express.js",
      "MongoDB"],
    github: "https://github.com/genzdeveloper2307/NO_ARREAR.git",
    liveDemo: "https://no-arrear-frontend.onrender.com/",
    image: "",
    featured: true,
    active: true,
    order: 2
  },
  {
    _id: "fallback-3",
    title: "AI WeatherWise",
    description:
      "Integrated a weather API to provide real-time weather updates and forecast information.\n" +
      "Implemented smart city search with autocomplete and typo recognition to help users find locations easily.\n" +
      "Integrated Google Gemini AI to generate intelligent, weather-based recommendations.\n" +
      "Implemented user authentication, email verification, password recovery, and favorite city management.",
    category: "Full Stack",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    github: "https://github.com/genzdeveloper2307/AI_WEATHERWISE.git",
    liveDemo: "https://ai-weatherwise-front.onrender.com",
    image: "",
    featured: true,
    active: true,
    order: 3
  }
];

function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState({
    type: "",
    message: ""
  });
  const [sending, setSending] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mouse, setMouse] = useState({
    x: -100,
    y: -100
  });

  const typingIndex = useRef(0);
  const typingChar = useRef(0);
  const deleting = useRef(false);
  const typingTimer = useRef(null);

  const words = useMemo(
    () => [
      "a BCA student",
      "a learner",
      "a beginner",
      "a web developer"
    ],
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotion = () => {
      setReducedMotion(motionQuery.matches);
    };

    updateMotion();

    motionQuery.addEventListener?.(
      "change",
      updateMotion
    );

    return () =>
      motionQuery.removeEventListener?.(
        "change",
        updateMotion
      );
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setTypedText(words[0]);
      return;
    }

    const tick = () => {
      const word = words[typingIndex.current];

      if (!deleting.current) {
        typingChar.current += 1;

        setTypedText(
          word.slice(0, typingChar.current)
        );

        if (
          typingChar.current >= word.length
        ) {
          deleting.current = true;

          typingTimer.current = setTimeout(
            tick,
            1300
          );

          return;
        }
      } else {
        typingChar.current -= 1;

        setTypedText(
          word.slice(0, typingChar.current)
        );

        if (typingChar.current <= 0) {
          deleting.current = false;

          typingIndex.current =
            (typingIndex.current + 1) %
            words.length;
        }
      }

      typingTimer.current = setTimeout(
        tick,
        deleting.current ? 55 : 95
      );
    };

    typingTimer.current = setTimeout(
      tick,
      500
    );

    return () =>
      clearTimeout(typingTimer.current);
  }, [reducedMotion, words]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      const height =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setScrolled(y > 40);
      setShowTop(y > 450);

      setProgress(
        height > 0
          ? Math.min(100, (y / height) * 100)
          : 0
      );
    };

    onScroll();

    window.addEventListener(
      "scroll",
      onScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "scroll",
        onScroll
      );
  }, []);

  useEffect(() => {
    const onHash = () => {
      const next =
        window.location.hash.replace(
          "#",
          ""
        );

      if (
        navItems.some(
          (item) => item.id === next
        )
      ) {
        setActiveTab(next);
      }
    };

    window.addEventListener(
      "hashchange",
      onHash
    );

    return () =>
      window.removeEventListener(
        "hashchange",
        onHash
      );
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSelectedProject(null);
      }
    };

    window.addEventListener(
      "keydown",
      onKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        onKeyDown
      );
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const onMouseMove = (event) => {
      setMouse({
        x: event.clientX,
        y: event.clientY
      });
    };

    window.addEventListener(
      "mousemove",
      onMouseMove,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "mousemove",
        onMouseMove
      );
  }, [reducedMotion]);

  // Backend: GET /api/projects
  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      setProjectsLoading(true);

      try {
        const response = await fetch(
          `${API_BASE_URL}/projects`
        );

        const result =
          await response.json().catch(
            () => ({})
          );

        if (
          !response.ok ||
          !result.success ||
          !Array.isArray(result.data)
        ) {
          throw new Error(
            result.message ||
              "Unable to load projects."
          );
        }

        if (!cancelled) {
          // Use backend projects when available.
          // If MongoDB has no projects,
          // show the saved fallback projects.
          setProjects(
            result.data.length > 0
              ? result.data
              : fallbackProjects
          );
        }
      } catch (error) {
        if (!cancelled) {
          // If backend is unavailable,
          // show the saved fallback projects.
          setProjects(fallbackProjects);
        }
      } finally {
        if (!cancelled) {
          setProjectsLoading(false);
        }
      }
    };

    loadProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  // Backend: POST /api/visitors/track
  useEffect(() => {
    const trackVisitor = async () => {
      try {
        await fetch(
          `${API_BASE_URL}/visitors/track`,
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json"
            },
            body: JSON.stringify({
              page:
                window.location.pathname ||
                "/",
              referrer:
                document.referrer ||
                "direct"
            }),
            keepalive: true
          }
        );
      } catch {
        // Visitor tracking is non-critical
        // and must never break the UI.
      }
    };

    trackVisitor();
  }, []);

  const navigate = (id) => {
    setActiveTab(id);
    setMenuOpen(false);

    window.history.pushState(
      { tab: id },
      "",
      `#${id}`
    );

    window.scrollTo({
      top: 0,
      behavior: reducedMotion
        ? "auto"
        : "smooth"
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        "fullstackdeveloper2307@gmail.com"
      );

      setCopied(true);

      setTimeout(
        () => setCopied(false),
        1800
      );
    } catch {
      setCopied(false);
    }
  };

  // Backend: POST /api/contact
  const handleContact = async (event) => {
    event.preventDefault();

    setFormStatus({
      type: "",
      message: ""
    });

    const form = event.currentTarget;

    const data = Object.fromEntries(
      new FormData(form).entries()
    );

    if (
      !data.name?.trim() ||
      !data.email?.trim() ||
      !data.message?.trim()
    ) {
      setFormStatus({
        type: "error",
        message:
          "Please fill in your name, email and message."
      });

      return;
    }

    if (data.name.trim().length < 2) {
      setFormStatus({
        type: "error",
        message:
          "Name must be at least 2 characters."
      });

      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        data.email.trim()
      )
    ) {
      setFormStatus({
        type: "error",
        message:
          "Please enter a valid email address."
      });

      return;
    }

    if (
      data.subject &&
      data.subject.trim().length > 150
    ) {
      setFormStatus({
        type: "error",
        message:
          "Subject cannot exceed 150 characters."
      });

      return;
    }

    if (
      data.message.trim().length < 10
    ) {
      setFormStatus({
        type: "error",
        message:
          "Message must be at least 10 characters."
      });

      return;
    }

    if (
      data.message.trim().length > 2000
    ) {
      setFormStatus({
        type: "error",
        message:
          "Message cannot exceed 2000 characters."
      });

      return;
    }

    setSending(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            name: data.name.trim(),
            email: data.email.trim(),
            subject:
              data.subject?.trim() || "",
            message:
              data.message.trim()
          })
        }
      );

      const result =
        await response.json().catch(
          () => ({})
        );

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            "Unable to send message."
        );
      }

      setFormStatus({
        type: "success",
        message:
          result.message ||
          "Message sent successfully!"
      });

      form.reset();
    } catch (error) {
      setFormStatus({
        type: "error",
        message:
          error.message ||
          "Backend is not reachable. Check VITE_API_BASE_URL and start the Node.js server."
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="app">
      <div
        className="cursor-glow"
        aria-hidden="true"
        style={{
          left: mouse.x,
          top: mouse.y
        }}
      />

      <div
        className="scroll-progress"
        style={{
          width: `${progress}%`
        }}
      />

      {loading && (
        <div
          className="loader"
          aria-label="Loading portfolio"
        >
          <div className="loader-logo">
            @PORTFOLIO.
          </div>

          <div className="loader-bar">
            <span />
          </div>

          <small>
            Loading Akash's portfolio...
          </small>
        </div>
      )}

      <div
        className="bar-animation"
        aria-hidden="true"
      >
        {Array.from(
          { length: 6 },
          (_, index) => (
            <div
              className="bar"
              style={{
                "--i": index + 1
              }}
              key={index}
            />
          )
        )}
      </div>

      <header
        className={`navbar ${
          scrolled ? "scrolled" : ""
        }`}
      >
        <button
          className="logo logo-button"
          onClick={() =>
            navigate("home")
          }
        >
          @PORTFOLIO.
        </button>

        <nav
          className={`nav-links ${
            menuOpen ? "open" : ""
          }`}
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              className={
                activeTab === item.id
                  ? "active"
                  : ""
              }
              onClick={() =>
                navigate(item.id)
              }
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className={`hamburger ${
              menuOpen ? "active" : ""
            }`}
            onClick={() =>
              setMenuOpen(
                (value) => !value
              )
            }
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main className="app-shell">
        <div className="panels">

          {activeTab === "home" && (
            <HomeSection
              typedText={typedText}
              projectCount={projects.length}
              onNavigate={navigate}
            />
          )}

          {activeTab === "about" && <AboutSection />}

          {activeTab === "projects" && (
            <ProjectsSection
              projects={projects}
              loading={projectsLoading}
              onSelectProject={setSelectedProject}
            />
          )}

          {activeTab === "skills" && (
            <SkillsSection onNavigate={navigate} />
          )}

          {activeTab === "services" && <ServicesSection />}

          {activeTab === "contact" && (
            <ContactSection
              onSubmit={handleContact}
              sending={sending}
              formStatus={formStatus}
              copied={copied}
              onCopyEmail={copyEmail}
            />
          )}
        </div>

        <aside className="app-image">
          <div className="img-box">
            <div className="img-item">
              <img
                src="/mine.png"
                alt="Akash"
              />
            </div>
          </div>

          {activeTab !== "home" && (
            <div className="image-caption">
              <span>AKASH P</span>
              <small>
                Developer • Learner • Builder
              </small>
            </div>
          )}
        </aside>
      </main>

      <footer className="site-footer">
        <button
          className="logo logo-button"
          onClick={() =>
            navigate("home")
          }
        >
          @PORTFOLIO.
        </button>

        <p>
          © {new Date().getFullYear()} Akash.
          Built with React.
        </p>

        <SocialLinks />
      </footer>

      {showTop && (
        <button
          className="scroll-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            })
          }
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

function getInitialTab() {
  const value =
    window.location.hash.replace(
      "#",
      ""
    );

  return navItems.some(
    (item) => item.id === value
  )
    ? value
    : "home";
}

export default App;