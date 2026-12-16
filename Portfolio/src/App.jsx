import { useEffect, useState } from "react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "technologies", label: "Technologies" },
  { id: "projects", label: "Projects" },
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
      "Building modern WordPress websites with AI-assisted workflows",
      "Focus on performance, UX, and clean, maintainable development",
      "WordPress development and general web development for client projects",
    ],
    skills: ["WordPress Development", "Web Development", "Performance", "UX"],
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
    title: "CMS & E-commerce",
    items: ["WordPress", "WooCommerce", "Elementor", "Wix", "SEO"],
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

const PROJECTS = [
  {
    title: "Zeest Media",
    type: "Company Website",
    description:
      "Website for a full-service digital marketing and media agency offering SEO, web development, content marketing, and branding — built to improve online visibility and support business growth.",
    tech: ["HTML", "Tailwind", "JavaScript", "React.js", "Next.js"],
    link: "https://staging.zeestmedia.com/",
    linkLabel: "View live site",
  },
  {
    title: "TESAQ",
    type: "Corporate Website",
    description:
      "Full corporate website for TESAQ LLC, an Islamabad-based IT services firm, with custom layouts, responsive design, and structured service pages covering telecom, cloud, data, DevOps, and consulting.",
    tech: ["WordPress", "WooCommerce", "PHP", "Elementor", "Responsive Design"],
    link: "https://tesaq.com",
    linkLabel: "View live site",
  },
  {
    title: "JPM Home Lets Ltd",
    type: "Client Website",
    description:
      "A completed client website project, delivered as a modern, responsive site for the business.",
    tech: ["WordPress", "Responsive Design"],
    link: null,
    linkLabel: null,
  },
  {
    title: "Fresh-Hub",
    type: "Full-Stack Application",
    description:
      "React application with a Bootstrap UI and an Express.js backend for JWT-based authentication, secure public and private routes for role-based access, and PostgreSQL for user data.",
    tech: ["React.js", "Bootstrap", "Express.js", "PostgreSQL", "JWT"],
    link: "https://github.com/Nasir-afridi/fyp-fresh-hub",
    linkLabel: "View on GitHub",
  },
];

const SERVICES = [
  {
    title: "WordPress Development",
    description:
      "Modern, fast WordPress websites — custom layouts, theme customization, and clean structure that is easy to maintain and grow.",
  },
  {
    title: "React Frontend Development",
    description:
      "Responsive, component-based interfaces with React.js and JavaScript, built mobile-first with attention to usability.",
  },
  {
    title: "E-commerce Solutions",
    description:
      "WooCommerce stores with product setup, payment integration, and a smooth shopping experience across devices.",
  },
  {
    title: "Wix Websites",
    description:
      "Modern, SEO-friendly Wix websites for businesses, portfolios, and brands that need a polished online presence.",
  },
  {
    title: "Performance & SEO",
    description:
      "Speed optimization and SEO best practices — lean assets, semantic structure, and Core Web Vitals-friendly builds.",
  },
  {
    title: "API Integration",
    description:
      "REST API integration in React and WordPress for dynamic content, authentication, and third-party services.",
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
        <section id="home" className="hero" aria-labelledby="hero-heading">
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
                I&apos;m a WordPress developer based in Taxila, Pakistan,
                currently at AI Nexus Solution. I build fast, responsive,
                user-focused websites with WordPress and React, and I care
                about clean code that stays easy to maintain.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  View my work
                </a>
                <a className="button button-ghost" href="#contact">
                  Get in touch
                </a>
              </div>
              <ul className="hero-chips" aria-label="Core skills">
                <li>WordPress</li>
                <li>React.js</li>
                <li>Responsive Design</li>
                <li>SEO</li>
                <li>Performance</li>
              </ul>
            </div>

            <div className="hero-media reveal is-visible">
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

        {/* ---------- About ---------- */}
        <section id="about" className="section" aria-labelledby="about-heading">
          <div className="container">
            <SectionHeading eyebrow="About" title="Turning ideas into fast, usable websites" />
            <div className="about-grid">
              <div className="card reveal">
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
                  Today I focus on WordPress and modern frontend development,
                  paying close attention to performance, usability, and code
                  quality — so the sites I deliver are not only good-looking,
                  but fast, reliable, and effective for the businesses behind
                  them.
                </p>
                <p>
                  Alongside client work, I&apos;m learning Golang and exploring
                  AI tools and patterns to build smarter digital experiences.
                </p>
              </div>

              <div className="about-side">
                <div className="card reveal">
                  <h3>What I bring</h3>
                  <ul className="check-list">
                    <li>Performance-optimized, lightweight builds</li>
                    <li>Mobile-first responsive design</li>
                    <li>SEO-friendly structure and content</li>
                    <li>API integrations and dynamic content</li>
                    <li>Clean, maintainable code</li>
                  </ul>
                </div>
                <div className="card card-accent reveal">
                  <h3>Currently learning</h3>
                  <p>
                    <strong>Golang</strong> for high-performance backend
                    services, and <strong>AI-assisted development</strong> —
                    new tools and patterns that make websites smarter and
                    development faster.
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
              intro="From frontend internship to WordPress developer — a steady focus on building real websites for real businesses."
            />
            <h3 id="experience-heading" className="visually-hidden">
              Work experience and education
            </h3>

            <ol className="timeline">
              {EXPERIENCE.map((job) => (
                <li key={`${job.company}-${job.period}`} className="timeline-item reveal">
                  <div className="timeline-marker" aria-hidden="true" />
                  <article className="card timeline-card">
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

            <article className="card education-card reveal">
              <p className="eyebrow">Education</p>
              <h3>Diploma of Associate Engineering — Computer Information Technology</h3>
              <p className="timeline-company">
                International Islamic University, Islamabad · Sep 2022 — Jul 2025
              </p>
              <p>
                Core concepts of programming, web development, databases, and
                networking, with hands-on experience in HTML, CSS, and
                Bootstrap.
              </p>
            </article>
          </div>
        </section>

        {/* ---------- Technologies ---------- */}
        <section id="technologies" className="section" aria-labelledby="technologies-heading">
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
              {TECH_GROUPS.map((group) => (
                <div key={group.title} className="card tech-card reveal">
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
        <section id="projects" className="section section-alt" aria-labelledby="projects-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Projects"
              title="Selected work"
              intro="Client websites and applications built with WordPress, React, and modern tooling."
            />
            <h3 id="projects-heading" className="visually-hidden">
              Project list
            </h3>
            <div className="project-grid">
              {PROJECTS.map((project) => (
                <article key={project.title} className="card project-card reveal">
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
                    <p className="project-note">Completed client project</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="section" aria-labelledby="services-heading">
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
                <article key={service.title} className="card service-card reveal">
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
        <section id="contact" className="section section-alt" aria-labelledby="contact-heading">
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
              {CONTACTS.map((contact) => (
                <a
                  key={contact.label}
                  className="card contact-card reveal"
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

            <div className="card cta-card reveal">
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
