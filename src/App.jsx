import { useState, useEffect } from "react";
import "./App.css";

/* ─── Data ─────────────────────────────────────────────────── */
const SKILLS = [
  {
    icon: "⚛️",
    name: "Frontend",
    color: "#00d4ff",
    pills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    icon: "🖥️",
    name: "Backend",
    color: "#7c3aed",
    pills: ["Node.js", "Express.js", "REST APIs", "Python (basics)"],
  },
  {
    icon: "🛠️",
    name: "Tools",
    color: "#f59e0b",
    pills: ["Git & GitHub", "VS Code", "Vercel", "npm", "Figma (basics)"],
  },
];

const PROJECTS = [
  {
    id: 1,
    number: "01",
    icon: "🍽️",
    iconBg: "rgba(0,212,255,0.1)",
    title: "Restaurant Menu Card",
    desc: "A beautifully designed digital restaurant menu card built with HTML, CSS, and JavaScript. Features a clean layout with food categories, item descriptions, prices, and a responsive design that looks great on any device.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "#",
    live: "#",
    category: "frontend",
    badge: "featured",
  },
  {
    id: 2,
    number: "02",
    icon: "🎬",
    iconBg: "rgba(229,9,20,0.12)",
    title: "Netflix Website Clone",
    desc: "A pixel-perfect clone of the Netflix landing page. Recreated the hero section, feature highlights, FAQ accordion, and fully responsive layout — a deep dive into real-world CSS and layout techniques.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "#",
    live: "#",
    category: "frontend",
    badge: null,
  },
];

const FILTERS = ["all", "frontend"];

/* ─── Hooks ─────────────────────────────────────────────────── */
function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─── Navbar ─────────────────────────────────────────────────── */
function Navbar({ menuOpen, setMenuOpen }) {
  const scrolled = useScrolled();
  const links = ["About", "Skills", "Projects", "Education", "Contact"];
  return (
    <nav
      className={`navbar${scrolled ? " scrolled" : ""}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container navbar-inner">
        <a href="#hero" className="nav-logo" aria-label="Home">
          mh<span>._dev</span>
        </a>
        <ul className={`nav-links${menuOpen ? " open" : ""}`} role="list">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {l}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
              hire me
            </a>
          </li>
        </ul>
        <button
          className="nav-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span style={menuOpen ? { transform: "rotate(45deg) translate(5px, 5px)" } : {}} />
          <span style={menuOpen ? { opacity: 0 } : {}} />
          <span style={menuOpen ? { transform: "rotate(-45deg) translate(5px, -5px)" } : {}} />
        </button>
      </div>
    </nav>
  );
}

/* ─── Hero ───────────────────────────────────────────────────── */
function Hero() {
  const roles = ["Frontend Developer", "B.Tech Student", "Problem Solver", "Web Enthusiast"];
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-glow-1" aria-hidden="true" />
      <div className="hero-glow-2" aria-hidden="true" />
      <div className="container hero-content">
        <h1 className="hero-name">
          Hi, I'm <span className="hero-name-accent">M.Harshith</span>
        </h1>
        <p className="hero-role" aria-live="polite">
          <span>{roles[roleIdx]}</span>
          <span className="cursor-blink" aria-hidden="true">|</span>
        </p>
        <p className="hero-desc">
          A passionate B.Tech 1st year student building fast, functional, and
          beautiful digital experiences. I love turning complex problems into
          clean, elegant code — one project at a time.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            View Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </a>
          <a href="#contact" className="btn-ghost">
            Get in Touch
          </a>
        </div>
        <div className="hero-stats" aria-label="Quick stats">
          {[
            { val: "3+", label: "Projects Built" },
            { val: "1st", label: "Year B.Tech" },
            { val: "5+", label: "Technologies" },
          ].map((s) => (
            <div key={s.label}>
              <span className="hero-stat-value">{s.val}</span>
              <span className="hero-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About ──────────────────────────────────────────────────── */
function About() {
  return (
    <section id="about">
      <div className="container">
        <p className="section-eyebrow">Who I Am</p>
        <div className="about-grid">
          <div className="about-card reveal">
            <div className="about-terminal" role="region" aria-label="About me in terminal format">
              <div className="terminal-header">
                <span className="terminal-dot red" />
                <span className="terminal-dot yellow" />
                <span className="terminal-dot green" />
                <span className="terminal-title">about.json</span>
              </div>
              <div className="terminal-line">
                <span className="prompt">$ </span>
                <span className="cmd">cat about.json</span>
              </div>
              <div className="terminal-line" style={{ marginTop: "0.75rem" }}>
                <span style={{ color: "var(--text-muted)" }}>{"{"}</span>
              </div>
              {[
                { key: "  name",     val: '"M.Harshith"',       type: "str" },
                { key: "  degree",   val: '"B.Tech CSE"',        type: "str" },
                { key: "  year",     val: '"1st Year"',          type: "str" },
                { key: "  focus",    val: '"Frontend Dev"',      type: "str" },
                { key: "  location", val: '"Hyderabad, India"',  type: "str" },
                { key: "  born",     val: "2007",                type: "val" },
                { key: "  coffee",   val: '"always"',            type: "str" },
              ].map(({ key, val, type }) => (
                <div className="terminal-line" key={key}>
                  <span className="key">{key}</span>
                  <span style={{ color: "var(--text-muted)" }}>: </span>
                  <span className={type}>{val}</span>
                  <span style={{ color: "var(--text-muted)" }}>,</span>
                </div>
              ))}
              <div className="terminal-line">
                <span style={{ color: "var(--text-muted)" }}>{"}"}</span>
              </div>
            </div>
          </div>

          <div className="about-text reveal" style={{ transitionDelay: "0.1s" }}>
            <h2 className="section-title">Crafting code with curiosity</h2>
            <p>
              I'm a first-year B.Tech Computer Science student with a growing
              passion for building web interfaces. I started my coding journey
              with HTML and CSS, and I've been hooked ever since — currently
              leveling up with JavaScript and React.
            </p>
            <p>
              My first real projects — a restaurant menu card and a Netflix
              clone — taught me more than any tutorial. I'm all about learning
              by building, breaking things, and figuring out why.
            </p>
            <p>
              When I'm not coding, I'm watching dev YouTube, exploring UI
              designs on the internet, or grinding through coding challenges.
            </p>
            <div className="about-tags" role="list" aria-label="Personal traits">
              {["Fast Learner", "Team Player", "Detail-Oriented", "Curious Builder", "Open Source"].map(
                (t) => <span className="tag" role="listitem" key={t}>{t}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Skills ─────────────────────────────────────────────────── */
function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <p className="section-eyebrow">What I Know</p>
        <h2 className="section-title">Tech Stack</h2>
        <div className="section-divider" aria-hidden="true" />
        <div className="skills-grid" role="list" aria-label="Skill categories">
          {SKILLS.map((cat, i) => (
            <article
              className="skill-category reveal"
              key={cat.name}
              style={{ "--cat-color": cat.color, transitionDelay: `${i * 0.07}s` }}
              role="listitem"
              aria-label={`${cat.name} skills`}
            >
              <span className="skill-cat-icon" aria-hidden="true">{cat.icon}</span>
              <p className="skill-cat-name">{cat.name}</p>
              <div className="skill-pills" role="list">
                {cat.pills.map((p) => (
                  <span className="skill-pill" role="listitem" key={p}>{p}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Projects ───────────────────────────────────────────────── */
function Projects() {
  const [filter, setFilter] = useState("all");
  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects">
      <div className="container">
        <p className="section-eyebrow">What I've Built</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Real projects I built while learning — each one pushed my skills further.
        </p>
        <div className="section-divider" aria-hidden="true" />

        <div className="projects-filter" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid" role="list" aria-label="Project list">
          {filtered.map((p, i) => (
            <article
              className="project-card reveal"
              key={p.id}
              style={{ transitionDelay: `${i * 0.08}s` }}
              role="listitem"
              aria-label={p.title}
            >
              <div className="project-header">
                <p className="project-number" aria-hidden="true">{p.number}</p>
                <div className="project-icon-wrap" style={{ background: p.iconBg }} aria-hidden="true">
                  {p.icon}
                </div>
                <h3 className="project-title">{p.title}</h3>
                {p.badge && (
                  <span className={`project-badge badge-${p.badge}`} aria-label={p.badge}>
                    {p.badge === "featured" ? "✦ featured" : "⏳ in progress"}
                  </span>
                )}
              </div>

              <p className="project-desc">{p.desc}</p>

              <div className="project-tech" role="list" aria-label="Technologies used">
                {p.tech.map((t) => (
                  <span className="project-tech-tag" role="listitem" key={t}>{t}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={p.github} className="project-link" aria-label={`View ${p.title} on GitHub`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
                <a href={p.live} className="project-link" aria-label={`View ${p.title} live demo`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15,3 21,3 21,9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Education ──────────────────────────────────────────────── */
function Education() {
  const items = [
    {
      date: "2025 — Present",
      title: "B.Tech in Computer Science & Engineering",
      sub: "Pursuing · 1st Year",
      desc: "Started my B.Tech journey, diving into programming fundamentals, problem solving, and web development. Currently building projects with HTML, CSS, JavaScript, and React while learning core CS concepts.",
    },
    {
      date: "2023 — 2025",
      title: "Intermediate (MPC) — Class XI & XII",
      sub: "Board of Intermediate Education, Telangana",
      desc: "Completed with strong grades. Built a solid foundation in Mathematics, Physics, and Chemistry. Began exploring web development on the side during this period.",
    },
    {
      date: "2022 — 2023",
      title: "SSC — Class X",
      sub: "Board of Secondary Education, Telangana",
      desc: "Completed with excellent grades. Discovered my interest in computers and technology, which set the direction for my career choice in Computer Science.",
    },
    {
      date: "2024",
      title: "Web Development — Self Learning",
      sub: "Self-paced · Online Courses & Projects",
      desc: "Started learning HTML, CSS, and JavaScript through online resources. Built my first projects — a Restaurant Menu Card and a Netflix clone — which sparked my passion for frontend development.",
    },
  ];

  return (
    <section id="education">
      <div className="container">
        <p className="section-eyebrow">My Journey</p>
        <h2 className="section-title">Education &amp; Learning</h2>
        <div className="section-divider" aria-hidden="true" />
        <div className="timeline" role="list" aria-label="Education timeline">
          {items.map((item, i) => (
            <div
              className="timeline-item reveal"
              key={item.title}
              style={{ transitionDelay: `${i * 0.1}s` }}
              role="listitem"
            >
              <p className="timeline-date">{item.date}</p>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-sub">{item.sub}</p>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ────────────────────────────────────────────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const contactLinks = [
    {
      icon: "✉️",
      label: "Email",
      value: "murarishettiharshith@gmail.com",
      href: "mailto:murarishettiharshith@gmail.com",
    },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/mharshith", href: "#" },
    { icon: "🐙", label: "GitHub",   value: "github.com/mharshith",      href: "#" },
    { icon: "📍", label: "Location", value: "Hyderabad, Telangana, India", href: null },
  ];

  return (
    <section id="contact">
      <div className="container">
        <p className="section-eyebrow">Let's Talk</p>
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-divider" aria-hidden="true" />
        <div className="contact-grid">
          <div className="contact-info reveal">
            <p>
              I'm open to collaborations, learning together, and building cool
              things. Whether you have a project idea or just want to say hi —
              my inbox is always open!
            </p>
            <nav className="contact-links" aria-label="Contact links">
              {contactLinks.map((c) =>
                c.href ? (
                  <a key={c.label} href={c.href} className="contact-link-item">
                    <span className="contact-link-icon" aria-hidden="true">{c.icon}</span>
                    <span>
                      <span style={{ display: "block", fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                        {c.label}
                      </span>
                      {c.value}
                    </span>
                  </a>
                ) : (
                  <div key={c.label} className="contact-link-item">
                    <span className="contact-link-icon" aria-hidden="true">{c.icon}</span>
                    <span>
                      <span style={{ display: "block", fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                        {c.label}
                      </span>
                      {c.value}
                    </span>
                  </div>
                )
              )}
            </nav>
          </div>

          <form
            className="contact-form reveal"
            onSubmit={handleSubmit}
            style={{ transitionDelay: "0.1s" }}
            aria-label="Contact form"
            noValidate
          >
            <div className="form-group">
              <label className="form-label" htmlFor="name">Name</label>
              <input id="name" name="name" type="text" className="form-input" placeholder="Your name" value={form.name} onChange={handleChange} required autoComplete="name" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={handleChange} required autoComplete="email" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="message">Message</label>
              <textarea id="message" name="message" className="form-textarea" placeholder="What's on your mind?" value={form.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start" }}>
              {sent ? "✓ Message Sent!" : "Send Message →"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <p className="footer-copy">
          © 2025 <span>M.Harshith</span> · Built with React
        </p>
        <ul className="footer-links" role="list">
          {["GitHub", "LinkedIn", "Email"].map((l) => (
            <li key={l} role="listitem"><a href="#">{l}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

/* ─── App ────────────────────────────────────────────────────── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  return (
    <div className="app">
      <div className="grid-bg" aria-hidden="true" />
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
