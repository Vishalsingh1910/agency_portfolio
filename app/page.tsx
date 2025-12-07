// app/page.tsx
import "./globals.css"
import ContactForm from "./components/ContactForm"

const services = [
  {
    icon: "🌐",
    title: "Full Stack Web Development",
    description:
      "Modern, responsive web apps with clean architecture and clear separation of frontend & backend.",
    tags: ["React", "Next.js", "TypeScript", "SaaS", "Dashboards"],
  },
  {
    icon: "🧠",
    title: "Backend & APIs",
    description:
      "Secure REST APIs, auth, payments, and integrations focused on scalability and maintainability.",
    tags: ["Node.js", "Supabase", "PostgreSQL", "Firebase"],
  },
  {
    icon: "📱",
    title: "Mobile App Development",
    description:
      "Cross-platform mobile apps with React Native & Flutter for iOS and Android.",
    tags: ["React Native", "Flutter", "Expo"],
  },
]

const projects = [
  {
    name: "RecipeHub – Cooking Social App",
    role: "End-to-end dev",
    description:
      "Social app for cooking lovers to post recipes, follow creators, and save favourites.",
    stack: ["React Native", "Supabase", "PostgreSQL"],
    result: "5k+ MAU (replace with your real metric when you have it)",
    linkLabel: "Case study coming soon",
  },
  {
    name: "Client Portal – B2B Dashboard",
    role: "Frontend + backend",
    description:
      "Dashboard for clients to view analytics, invoices and manage their accounts.",
    stack: ["Next.js", "Node.js", "Supabase"],
    result: "Reduced manual reporting by 60%",
    linkLabel: "Internal project",
  },
  {
    name: "Booking App – Mobile MVP",
    role: "Mobile dev",
    description:
      "Booking app with schedule management, notifications and simple payments.",
    stack: ["React Native", "Firebase"],
    result: "MVP delivered in 6 weeks",
    linkLabel: "Screens on request",
  },
]

const techStack = {
  frontend: ["React", "Next.js", "TypeScript"],
  mobile: ["React Native", "Flutter", "Expo"],
  backend: ["Node.js", "Supabase", "Firebase"],
  infra: ["PostgreSQL", "Vercel", "Cloud Functions"],
}

export default function HomePage() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="page">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <div className="brand-logo">A</div>
            <div className="brand-text">
              <div className="brand-name">Your Agency</div>
              <div className="brand-tagline">Full Stack & Mobile Development</div>
            </div>
          </a>
          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#projects">Work</a>
            <a href="#stack">Tech Stack</a>
            <a href="#contact" className="nav-cta">
              Let&apos;s talk
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="badge">
                <span className="badge-dot" />
                React Native & full stack development for web & mobile
              </div>
              <h1 className="hero-title">
                We build <span>production-ready</span> apps for startups & businesses.
              </h1>
              <p className="hero-text">
                <b>Your Agency</b> is led by a React Native developer with 2+ years
                of experience building real-world apps. Focus on{" "}
                <b>clean architecture, scalable backends</b> and{" "}
                <b>smooth mobile experiences</b>.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Start a project 🚀
                </a>
                <a href="#projects" className="btn btn-secondary">
                  View recent work ↗
                </a>
              </div>
              <div className="hero-meta">
                <div>
                  <strong>2+ years</strong>
                  Professional experience
                </div>
                <div>
                  <strong>Mobile first</strong>
                  React Native & Flutter
                </div>
                <div>
                  <strong>Backend aware</strong>
                  Supabase, Firebase, Node.js
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-card">
                <h3>What we&apos;re good at</h3>
                <p>Practical skillset directly useful to your product.</p>
                <ul className="skills-list">
                  <li>📱 React Native apps with clean navigation & state</li>
                  <li>🧠 Supabase/Firebase auth, database & storage</li>
                  <li>🌐 Next.js frontends that feel snappy</li>
                  <li>⚙️ Simple, maintainable backend APIs</li>
                </ul>
                <p className="hero-note">
                  If you already have designs or an existing codebase, we can jump in
                  and help ship faster.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Services</h2>
                <p className="section-subtitle">
                  From idea to store-ready app. You can plug us into your existing
                  team or treat us as your dev partner.
                </p>
              </div>
            </div>
            <div className="grid-3">
              {services.map((service) => (
                <div key={service.title} className="card">
                  <div className="service-icon">{service.icon}</div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-text">{service.description}</p>
                  <div className="tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Selected Work</h2>
                <p className="section-subtitle">
                  Replace these with your real apps and add links/screenshots. Focus on
                  outcomes, not just tech.
                </p>
              </div>
            </div>
            <div className="grid-2">
              {projects.map((project) => (
                <div key={project.name} className="card project-card">
                  <h3 className="card-title">{project.name}</h3>
                  <p className="project-role">{project.role}</p>
                  <p className="card-text">{project.description}</p>
                  <div className="project-bottom">
                    <div className="tags">
                      {project.stack.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="project-result">{project.result}</p>
                    <p className="project-link">{project.linkLabel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECH STACK */}
        <section id="stack">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Tech Stack</h2>
                <p className="section-subtitle">
                  Tools and technologies we&apos;re comfortable shipping production apps
                  with.
                </p>
              </div>
            </div>
            <div className="grid-2">
              {Object.entries(techStack).map(([area, items]) => (
                <div key={area} className="card">
                  <h3 className="card-title">
                    {area.charAt(0).toUpperCase() + area.slice(1)}
                  </h3>
                  <div className="tags">
                    {items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Let&apos;s talk about your project</h2>
                <p className="section-subtitle">
                  Send a short brief and we&apos;ll reply with questions, timelines and
                  rough pricing. No spammy follow-ups.
                </p>
              </div>
            </div>
            <div className="grid-2">
              <div className="card">
                <h3 className="card-title">Contact details</h3>
                <p className="card-text">
                  You can also send a detailed brief with screens or docs directly.
                </p>
                <ul className="contact-list">
                  <li>
                    📧 <b>Email</b>: you@youragency.com
                  </li>
                  <li>
                    💬 <b>WhatsApp</b>: +91-00000-00000
                  </li>
                  <li>
                    📍 <b>Based in</b>: Your city, working with global clients
                  </li>
                </ul>
              </div>

              {/* Contact form posts to our API route */}
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {currentYear} Your Agency. Built with Next.js.</span>
          <div className="footer-links">
            <a href="#top">Back to top ↑</a>
            <a href="#services">Services</a>
            <a href="#projects">Work</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}