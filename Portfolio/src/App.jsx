import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "technologies", label: "Technologies" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

const EXPERIENCE = [
  {
    role: "WordPress Developer",
    company: "AI Nexus Solution",
    type: "Full-time",
    period: "Jul 2026 — Present",
    location: "Islamabad, Pakistan · On-site",
    current: true,
    points: [
      "Build a complete WordPress website roughly every day, solo and end-to-end — typically 5–10 pages per site",
      "Use an AI-assisted workflow to deliver fast without compromising quality, performance, or UX",
      "Develop custom WordPress plugins and customize themes to match each client's requirements",
      "Focus on clean, maintainable development that clients can easily manage after handover",
    ],
    skills: [
      "WordPress Development",
      "Plugin Development",
      "Theme Customization",
      "AI-Assisted Development",
      "Performance",
      "UX",
    ],
  },
  {
    role: "Junior WordPress Developer",
    company: "Zeest Media & Marketing",
    type: "Full-time",
    period: "Mar 2026 — Jul 2026",
    location: "Islamabad, Pakistan · On-site",
    points: [
      "Built and customized WordPress and Wix websites for clients",
      "Developed responsive interfaces with JavaScript and React.js",
      "Applied SEO best practices and performance optimization",
    ],
    skills: ["WordPress", "JavaScript", "React.js", "SEO"],
  },
  {
    role: "Frontend Developer (Internship)",
    company: "CapregSoft (Private) Limited",
    type: "Internship",
    period: "Jun 2025 — Dec 2025",
    location: "Wah Cantonment, Punjab, Pakistan · On-site",
    points: [
      "Built React user interfaces with a mobile-first, responsive approach",
      "Customized WordPress themes with SEO-friendly structure",
      "Integrated REST APIs and improved UI responsiveness across devices",
    ],
    skills: ["Front-End Development", "WordPress Development", "React.js"],
  },
];

const TECH_GROUPS = [
  {
    title: "Frontend",
    items: ["React.js", "JavaScript", "HTML", "CSS", "Bootstrap", "Responsive Web Design"],
  },
  {
    title: "WordPress & E-commerce",
    items: [
      "WordPress",
      "Plugin Development",
      "Theme Customization",
      "WooCommerce",
      "Elementor",
      "Wix",
      "SEO",
    ],
  },
  {
    title: "Backend & Data",
    items: ["API Development", "Express.js", "PostgreSQL", "Golang (currently learning)"],
  },
  {
    title: "Tools & Workflow",
    items: ["Git", "GitHub", "Performance Optimization", "AI-assisted Development"],
  },
];

const SELECTED_WORK = [
  {
    title: "Daily WordPress Website Builds",
    type: "What I build every day",
    description:
      "In my current role I build a complete WordPress website roughly every day, on my own from start to finish — typically 5–10 pages, responsive, SEO-friendly, and ready for the client to manage after handover. AI-assisted workflows help me move fast while keeping quality, performance, and UX high.",
    tech: ["WordPress", "Elementor", "AI-Assisted Workflow", "SEO", "Responsive Design"],
    link: null,
    note: "Current role · AI Nexus Solution",
  },
  {
    title: "Custom Plugin Development",
    type: "WordPress capability",
    description:
      "When a site needs functionality beyond what themes and off-the-shelf plugins offer, I build custom WordPress plugins tailored to the exact requirement — clean, maintainable code that fits the site instead of bloating it.",
    tech: ["WordPress", "PHP", "Custom Features", "Clean Code"],
    link: null,
    note: "Day-to-day capability",
  },
  {
    title: "Theme Customization",
    type: "WordPress capability",
    description:
      "I customize WordPress themes to match a brand and a brief — layouts, styling, and structure adapted so each site looks purpose-built, stays responsive on every device, and remains easy to update.",
    tech: ["WordPress", "Elementor", "CSS", "Responsive Design"],
    link: null,
    note: "Day-to-day capability",
  },
  {
    title: "Zeest Media",
    type: "Delivered company website",
    description:
      "Website for a full-service digital marketing and media agency offering SEO, web development, content marketing, and branding — built to improve online visibility and support business growth.",
    tech: ["HTML", "Tailwind", "JavaScript", "React.js", "Next.js"],
    link: null,
    note: "Delivered & handed over",
  },
  {
    title: "JPM Home Lets Ltd",
    type: "Delivered client website",
    description:
      "A completed client website project, delivered as a modern, responsive site for the business and handed over to the client.",
    tech: ["WordPress", "Responsive Design"],
    link: null,
    note: "Delivered & handed over",
  },
  {
    title: "Fresh-Hub",
    type: "Full-stack application",
    description:
      "React application with a Bootstrap UI and an Express.js backend for JWT-based authentication, secure public and private routes for role-based access, and PostgreSQL for user data.",
    tech: ["React.js", "Bootstrap", "Express.js", "PostgreSQL", "JWT"],
    link: "https://github.com/Nasir-afridi/fyp-fresh-hub",
    linkLabel: "View on GitHub",
  },
];

const SERVICES = [
  {
    title: "WordPress Website Development",
    description:
      "Complete, modern WordPress websites built end-to-end — typically 5–10 pages, responsive, SEO-friendly, and delivered ready to manage. This is my day-to-day work.",
  },
  {
    title: "Custom Plugin Development",
    description:
      "Bespoke WordPress plugins for the functionality your site actually needs, written cleanly so they stay maintainable as your site grows.",
  },
  {
    title: "Theme Customization",
    description:
      "Existing themes adapted to your brand and requirements — layouts, styling, and structure refined until the site feels purpose-built.",
  },
  {
    title: "WooCommerce E-commerce",
    description:
      "WooCommerce stores with product setup, payment integration, and a smooth shopping experience across devices.",
  },
  {
    title: "React Frontend Development",
    description:
      "Responsive, component-based interfaces with React.js and JavaScript, including REST API integration, built mobile-first.",
  },
  {
    title: "Performance & SEO",
    description:
      "Speed optimization and SEO best practices — lean assets, semantic structure, and Core Web Vitals-friendly builds, accelerated with AI-assisted workflows.",
  },
];

const CONTACTS = [
  {
    label: "Email",
    value: "nasirwc05@gmail.com",
    href: "mailto:nasirwc05@gmail.com",
  },
  {
    label: "WhatsApp / Phone",
    value: "+92 318 7295615",
    href: "https://wa.me/923187295615",
    external: true,
  },
  {
    label: "Location",
    value: "Taxila, Punjab, Pakistan",
    href: "https://maps.google.com/?q=Taxila,Punjab,Pakistan",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nasir-afridi",
    href: "https://www.linkedin.com/in/nasir-afridi/",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/Nasir-afridi",
    href: "https://github.com/Nasir-afridi",
    external: true,
  },
];

const ROTATING_ROLES = [
  "complete WordPress websites",
  "custom WordPress plugins",
  "customized WordPress themes",
  "WooCommerce stores",
  "fast, SEO-friendly sites",
];

const MARQUEE_ITEMS = [
  "WordPress",
  "Plugin Development",
  "Theme Customization",
  "React.js",
  "JavaScript",
  "WooCommerce",
  "Elementor",
  "SEO",
  "Responsive Design",
  "Performance",
  "Git & GitHub",
  "AI-Assisted Development",
];

const STATS = [
  { value: 1, suffix: " / day", label: "Website build pace" },
  { display: "5–10", label: "Pages per build" },
  { value: 3, label: "Professional roles" },
  { value: 16, label: "Skills on LinkedIn" },
];

function ArrowIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function Stat({ value, display, suffix, label }) {
  const numberRef = useRef(null);

  useEffect(() => {
    const el = numberRef.current;
    if (!el) return undefined;
    if (display || value == null) {
      el.textContent = display ?? "";
      return undefined;
    }
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      el.textContent = String(value);
      return undefined;
    }
    let frame;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1100;
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, display]);

  return (
    <div className="stat">
      <span className="stat-value">
        <span ref={numberRef}>{display ?? 0}</span>
        {suffix ? <span className="stat-suffix">{suffix}</span> : null}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [roleText, setRoleText] = useState(ROTATING_ROLES[0]);
  const progressRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const timelineRef = useRef(null);
  const timelineFillRef = useRef(null);

  /* Typing / rotating role words in the hero */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    let roleIndex = 0;
    let charIndex = ROTATING_ROLES[0].length;
    let deleting = true;
    let timer;
    const step = () => {
      const word = ROTATING_ROLES[roleIndex];
      if (deleting) {
        charIndex -= 1;
        setRoleText(word.slice(0, Math.max(charIndex, 0)));
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % ROTATING_ROLES.length;
          timer = setTimeout(step, 320);
          return;
        }
        timer = setTimeout(step, 34);
      } else {
        const nextWord = ROTATING_ROLES[roleIndex];
        charIndex += 1;
        setRoleText(nextWord.slice(0, charIndex));
        if (charIndex >= nextWord.length) {
          deleting = true;
          timer = setTimeout(step, 1900);
          return;
        }
        timer = setTimeout(step, 62);
      }
    };
    timer = setTimeout(step, 2100);
    return () => clearTimeout(timer);
  }, []);

  /* Scroll progress bar + desktop cursor glow */
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const updateProgress = () => {
      ticking = false;
      const bar = progressRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    };
    const onPointerMove = (event) => {
      const glow = cursorGlowRef.current;
      if (glow) {
        glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        glow.style.opacity = "1";
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (finePointer && !reduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  /* Experience timeline: gradient line fills as you scroll through it */
  useEffect(() => {
    const timeline = timelineRef.current;
    const fill = timelineFillRef.current;
    if (!timeline || !fill) return undefined;
    const items = Array.from(timeline.querySelectorAll(".timeline-item"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fill.style.transform = "scaleY(1)";
      items.forEach((item) => item.classList.add("is-active"));
      return undefined;
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = timeline.getBoundingClientRect();
      // The fill reaches the point ~62% down the viewport, so it grows
      // ahead of what the reader is looking at.
      const trigger = window.innerHeight * 0.62;
      const progress = Math.min(
        Math.max((trigger - rect.top) / Math.max(rect.height, 1), 0),
        1,
      );
      fill.style.transform = `scaleY(${progress})`;
      const fillEndY = rect.top + rect.height * progress;
      items.forEach((item) => {
        const marker = item.querySelector(".timeline-marker");
        const markerY = marker
          ? marker.getBoundingClientRect().top + marker.offsetHeight / 2
          : item.getBoundingClientRect().top;
        item.classList.toggle("is-active", fillEndY >= markerY - 4);
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Card tilt + shine tracking (desktop, motion-safe) */
  const handleTilt = (event) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
  };
  const resetTilt = (event) => {
    const el = event.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  const tiltProps = { onMouseMove: handleTilt, onMouseLeave: resetTilt };

  /* Gentle magnetic pull on primary buttons */
  const handleMagnetic = (event) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--bx", `${(event.clientX - rect.left - rect.width / 2) * 0.12}px`);
    el.style.setProperty("--by", `${(event.clientY - rect.top - rect.height / 2) * 0.22}px`);
  };
  const resetMagnetic = (event) => {
    event.currentTarget.style.setProperty("--bx", "0px");
    event.currentTarget.style.setProperty("--by", "0px");
  };
  const magneticProps = { onMouseMove: handleMagnetic, onMouseLeave: resetMagnetic };

  /* Hero mouse parallax (CSS variables consumed by portrait/badges) */
  const handleHeroParallax = (event) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--px", x.toFixed(3));
    event.currentTarget.style.setProperty("--py", y.toFixed(3));
  };

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV_LINKS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="scroll-progress" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-bar" />
      </div>
      <div ref={cursorGlowRef} className="cursor-glow" aria-hidden="true" />

      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark" aria-hidden="true">
              MN
            </span>
            <span className="brand-name">Muhammad Nasir</span>
          </a>

          <button
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <ul id="nav-menu" className={`nav-links${menuOpen ? " is-open" : ""}`}>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={activeSection === link.id ? "is-active" : undefined}
                  aria-current={activeSection === link.id ? "true" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
                Hire Me
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section
          id="home"
          className="hero"
          aria-labelledby="hero-heading"
          onMouseMove={handleHeroParallax}
        >
          <div className="aurora" aria-hidden="true">
            <span className="aurora-blob aurora-blob-a" />
            <span className="aurora-blob aurora-blob-b" />
            <span className="aurora-blob aurora-blob-c" />
            <span className="hero-grid-lines" />
          </div>
          <div className="container hero-grid">
            <div className="hero-copy reveal is-visible">
              <p className="availability">
                <span className="availability-dot" aria-hidden="true" />
                Open to work · Taxila (on-site) / Remote
              </p>
              <h1 id="hero-heading">
                Muhammad Nasir
                <span className="hero-headline">
                  Building modern WordPress websites with AI — performance, UX
                  &amp; clean development.
                </span>
              </h1>
              <p className="hero-intro">
                I&apos;m a WordPress developer at AI Nexus Solution who
                builds a complete WordPress website roughly every day —
                solo, end-to-end, typically 5–10 pages — using an
                AI-assisted workflow. I also develop custom plugins and
                customize themes, with a focus on speed, UX, and clean code
                clients can maintain after handover.
              </p>
              <p className="hero-rotating">
                <span className="visually-hidden">
                  I build complete WordPress websites, custom WordPress
                  plugins, customized WordPress themes, WooCommerce stores,
                  and fast, SEO-friendly sites.
                </span>
                <span aria-hidden="true">
                  I build{" "}
                  <span className="rotating-word">{roleText}</span>
                  <span className="typing-caret" />
                </span>
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work" {...magneticProps}>
                  View my work
                </a>
                <a className="button button-ghost" href="#contact">
                  Get in touch
                </a>
              </div>
              <ul className="hero-chips" aria-label="Core skills">
                <li>WordPress</li>
                <li>Plugin Development</li>
                <li>Theme Customization</li>
                <li>React.js</li>
                <li>SEO &amp; Performance</li>
              </ul>
              <div className="stats-row" aria-label="Portfolio highlights">
                {STATS.map((stat) => (
                  <Stat key={stat.label} {...stat} />
                ))}
              </div>
            </div>

            <div className="hero-media reveal is-visible">
              <div className="portrait-orbit" aria-hidden="true" />
              <span className="float-badge float-badge-wp" aria-hidden="true">
                <span className="float-badge-dot dot-wp" />
                WordPress
              </span>
              <span className="float-badge float-badge-react" aria-hidden="true">
                <span className="float-badge-dot dot-react" />
                React.js
              </span>
              <span className="float-badge float-badge-seo" aria-hidden="true">
                <span className="float-badge-dot dot-seo" />
                SEO
              </span>
              <span className="float-badge float-badge-ai" aria-hidden="true">
                <span className="float-badge-dot dot-ai" />
                AI + UX
              </span>
              <div className="portrait-card">
                <img
                  src="/My-Img.jpeg"
                  alt="Portrait of Muhammad Nasir"
                  width="400"
                  height="400"
                  fetchPriority="high"
                />
                <div className="portrait-meta">
                  <p className="portrait-role">WordPress Developer</p>
                  <p className="portrait-place">AI Nexus Solution · Taxila, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy}>
                {MARQUEE_ITEMS.map((item) => (
                  <span className="marquee-item" key={`${copy}-${item}`}>
                    {item}
                    <span className="marquee-star">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- About ---------- */}
        <section id="about" className="section" aria-labelledby="about-heading">
          <div className="container">
            <SectionHeading eyebrow="About" title="Turning ideas into fast, usable websites" />
            <div className="about-grid">
              <div className="card reveal reveal-left">
                <h3 id="about-heading" className="visually-hidden">
                  About Muhammad Nasir
                </h3>
                <p>
                  My path into development started with programming fundamentals
                  in C++, where I learned to break problems down and build
                  solutions step by step. Over time I specialized in web
                  development, turning complex requirements into clean,
                  maintainable websites and applications.
                </p>
                <p>
                  Today, at AI Nexus Solution, I build a complete WordPress
                  website roughly every day on my own — typically 5–10
                  pages, from first layout to final handover — using AI in
                  my workflow to move fast without cutting corners. I also
                  develop custom plugins and customize themes, paying close
                  attention to performance, usability, and code quality, so
                  every site is fast, reliable, and effective for the
                  business behind it.
                </p>
                <p>
                  Alongside client work, I&apos;m learning Golang and exploring
                  AI tools and patterns to build smarter digital experiences.
                </p>
              </div>

              <div className="about-side">
                <div className="card reveal reveal-right" style={{ "--reveal-delay": "120ms" }}>
                  <h3>What I bring</h3>
                  <ul className="check-list">
                    <li>Solo, end-to-end delivery — a full site roughly every day</li>
                    <li>Custom plugin development &amp; theme customization</li>
                    <li>AI-assisted workflow for fast, consistent delivery</li>
                    <li>Performance-optimized, mobile-first, SEO-friendly builds</li>
                    <li>Clean, maintainable code clients can manage</li>
                  </ul>
                </div>
                <div className="card card-accent reveal reveal-right" style={{ "--reveal-delay": "240ms" }}>
                  <h3>Currently learning</h3>
                  <p>
                    <strong>Golang</strong> for high-performance backend
                    services, alongside deeper{" "}
                    <strong>AI-assisted development</strong> — the tools and
                    patterns that already help me ship a complete website a
                    day, and make each build smarter.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Experience ---------- */}
        <section id="experience" className="section section-alt" aria-labelledby="experience-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Experience"
              title="Where I've worked"
              intro="From frontend internship to building a complete WordPress website roughly every day — real sites, for real businesses, delivered solo."
            />
            <h3 id="experience-heading" className="visually-hidden">
              Work experience and education
            </h3>

            <ol className="timeline" ref={timelineRef}>
              <span className="timeline-track" aria-hidden="true">
                <span ref={timelineFillRef} className="timeline-fill" />
              </span>
              {EXPERIENCE.map((job, index) => (
                <li
                  key={`${job.company}-${job.period}`}
                  className="timeline-item reveal reveal-right"
                  style={{ "--reveal-delay": `${index * 130}ms` }}
                >
                  <div className="timeline-marker" aria-hidden="true" />
                  <article className="card timeline-card tilt-card" {...tiltProps}>
                    <div className="timeline-head">
                      <div>
                        <h3>{job.role}</h3>
                        <p className="timeline-company">
                          {job.company} · {job.type}
                        </p>
                      </div>
                      <div className="timeline-when">
                        <p className="timeline-period">
                          {job.period}
                          {job.current ? <span className="badge">Present</span> : null}
                        </p>
                        <p className="timeline-location">{job.location}</p>
                      </div>
                    </div>
                    <ul className="check-list">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <ul className="chip-list" aria-label={`Skills used at ${job.company}`}>
                      {job.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>

          </div>
        </section>

        {/* ---------- Education ---------- */}
        <section id="education" className="section education-section" aria-labelledby="education-heading">
          <div className="container">
            <SectionHeading eyebrow="Education" title="Academic foundation" />
            <article className="card education-card reveal reveal-zoom">
              <div className="education-main">
                <h3 id="education-heading">
                  Diploma of Associate Engineering — Computer Information
                  Technology
                </h3>
                <p className="timeline-company">
                  International Islamic University, Islamabad
                </p>
                <p>
                  Core concepts of programming, web development, databases,
                  and networking — the foundation behind the practical,
                  delivery-focused work I do today.
                </p>
              </div>
              <div className="education-side">
                <p className="education-period">Sep 2022 — Jul 2025</p>
                <ul className="chip-list" aria-label="Education focus areas">
                  <li>Programming</li>
                  <li>Web Development</li>
                  <li>Databases</li>
                  <li>Networking</li>
                  <li>HTML · CSS · Bootstrap</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- Technologies ---------- */}
        <section id="technologies" className="section section-alt" aria-labelledby="technologies-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Technologies"
              title="Tools & tech I work with"
              intro="A practical stack for building, optimizing, and maintaining modern websites."
            />
            <h3 id="technologies-heading" className="visually-hidden">
              Technologies grouped by area
            </h3>
            <div className="tech-grid">
              {TECH_GROUPS.map((group, index) => (
                <div
                  key={group.title}
                  className="card tech-card tilt-card reveal reveal-zoom"
                  style={{ "--reveal-delay": `${index * 110}ms` }}
                  {...tiltProps}
                >
                  <h3>{group.title}</h3>
                  <ul className="chip-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="work" className="section" aria-labelledby="work-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Selected Work"
              title="What I build, day to day"
              intro="Client websites are handed over to their owners after delivery, so instead of links that disappear, here is the work itself: the builds I ship every day, the capabilities behind them, and delivered projects."
            />
            <h3 id="work-heading" className="visually-hidden">
              Selected work and capabilities
            </h3>
            <div className="project-grid">
              {SELECTED_WORK.map((project, index) => (
                <article
                  key={project.title}
                  className={`card project-card tilt-card reveal${index === 0 ? " project-card-featured" : ""}`}
                  style={{ "--reveal-delay": `${(index % 2) * 130}ms` }}
                  {...tiltProps}
                >
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="chip-list" aria-label={`Technologies used in ${project.title}`}>
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  {project.link ? (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.linkLabel}
                      <ArrowIcon />
                    </a>
                  ) : (
                    <p className="project-note">{project.note}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="section section-alt" aria-labelledby="services-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Services"
              title="How I can help"
              intro="From a new business website to performance fixes on an existing one."
            />
            <h3 id="services-heading" className="visually-hidden">
              Services offered
            </h3>
            <div className="service-grid">
              {SERVICES.map((service, index) => (
                <article
                  key={service.title}
                  className="card service-card tilt-card reveal reveal-zoom"
                  style={{ "--reveal-delay": `${(index % 3) * 110}ms` }}
                  {...tiltProps}
                >
                  <p className="service-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="section" aria-labelledby="contact-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something fast and modern"
              intro="Have a project in mind, or a role that fits? I'm open to work in Taxila (on-site) and remote opportunities."
            />
            <h3 id="contact-heading" className="visually-hidden">
              Contact details
            </h3>

            <div className="contact-grid">
              {CONTACTS.map((contact, index) => (
                <a
                  key={contact.label}
                  className="card contact-card tilt-card reveal"
                  style={{ "--reveal-delay": `${index * 90}ms` }}
                  {...tiltProps}
                  href={contact.href}
                  {...(contact.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="contact-label">{contact.label}</span>
                  <span className="contact-value">{contact.value}</span>
                  <ArrowIcon />
                </a>
              ))}
            </div>

            <div className="card cta-card reveal reveal-zoom">
              <h3>Ready to bring your project to life?</h3>
              <p>
                Tell me about your website or idea — I&apos;ll reply with honest
                next steps, no obligation.
              </p>
              <div className="hero-actions cta-actions">
                <a
                  className="button button-primary"
                  href="https://wa.me/923187295615?text=Hi%20Muhammad!%20I%20visited%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  {...magneticProps}
                >
                  Message on WhatsApp
                </a>
                <a
                  className="button button-ghost"
                  href="mailto:nasirwc05@gmail.com?subject=Project%20Inquiry%20-%20Portfolio"
                >
                  Send an email
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © {new Date().getFullYear()} Muhammad Nasir · WordPress Developer ·
            Taxila, Pakistan
          </p>
          <nav aria-label="Footer">
            <a href="https://www.linkedin.com/in/nasir-afridi/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/Nasir-afridi" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="#home">Back to top</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
