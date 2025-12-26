// app/page.tsx
import "./globals.css"
import ContactForm from "./components/ContactForm"

const services = [
  {
    icon: "🌐",
    title: "Full Stack Web Development",
    description:
      "Modern, responsive web applications with clean architecture and clear separation of frontend & backend technologies.",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    icon: "🧠",
    title: "Backend & APIs",
    description:
      "Secure REST APIs, authentication, payment integration, and third-party services focused on scalability and maintainability.",
    tags: ["Node.js", "Express", "MongoDB", "Firebase", "AWS"],
  },
  {
    icon: "📱",
    title: "Mobile App Development",
    description:
      "Cross-platform mobile applications with React Native & Flutter for both iOS and Android platforms.",
    tags: ["React Native", "Flutter", "Expo", "Firebase"],
  },
]

const projects = [
  {
    name: "E-Commerce Platform",
    role: "Full Stack Development",
    description:
      "Complete e-commerce solution with product management, payment integration, and admin dashboard for local businesses.",
    stack: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    result: "Increased online sales by 150%",
    linkLabel: "Live project",
  },
  {
    name: "Restaurant Management System",
    role: "Frontend + Backend",
    description:
      "Digital menu system with order management, kitchen display, and customer feedback integration.",
    stack: ["React", "Express.js", "PostgreSQL"],
    result: "Reduced order processing time by 40%",
    linkLabel: "Case study available",
  },
  {
    name: "Mobile Fitness App",
    role: "Mobile Development",
    description:
      "Cross-platform fitness tracking app with workout plans, progress tracking, and social features.",
    stack: ["React Native", "Firebase", "Redux"],
    result: "1000+ downloads in first month",
    linkLabel: "Available on stores",
  },
]

const techStack = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  mobile: ["React Native", "Flutter", "Expo"],
  backend: ["Node.js", "Express.js", "MongoDB", "PostgreSQL"],
  cloud: ["AWS", "Firebase", "Vercel", "Digital Ocean"],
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
              <div className="brand-name">Aja Technologies</div>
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
                Professional web & mobile development services in Vapi, Gujarat
              </div>
              <h1 className="hero-title">
                We build <span>production-ready</span> applications for businesses & startups.
              </h1>
              <p className="hero-text">
                <b>Aja Technologies</b> is a professional development agency with expertise in 
                modern web and mobile technologies. We focus on{" "}
                <b>clean architecture, scalable solutions</b> and{" "}
                <b>exceptional user experiences</b>.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Start your project 🚀
                </a>
                <a href="#projects" className="btn btn-secondary">
                  View our work ↗
                </a>
              </div>
              <div className="hero-meta">
                <div>
                  <strong>Professional</strong>
                  Quality development services
                </div>
                <div>
                  <strong>Full Stack</strong>
                  Web & Mobile expertise
                </div>
                <div>
                  <strong>Based in Vapi</strong>
                  Serving clients globally
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-card">
                <h3>What we excel at</h3>
                <p>Comprehensive skillset directly applicable to your business needs.</p>
                <ul className="skills-list">
                  <li>📱 React Native & Flutter mobile applications</li>
                  <li>🧠 Modern backend APIs with Node.js & databases</li>
                  <li>🌐 Next.js & React web applications</li>
                  <li>⚙️ Cloud deployment & DevOps solutions</li>
                </ul>
                <p className="hero-note">
                  Whether you have existing designs or need complete development from scratch, 
                  we can help bring your ideas to life efficiently.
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
                <h2 className="section-title">Our Services</h2>
                <p className="section-subtitle">
                  From concept to deployment, we provide comprehensive development services 
                  tailored to your business requirements.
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
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">
                  Showcasing our recent work and the impact we've delivered for our clients 
                  across various industries.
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
                <h2 className="section-title">Technology Stack</h2>
                <p className="section-subtitle">
                  Modern tools and technologies we use to build robust, scalable 
                  applications for our clients.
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
                <h2 className="section-title">Let's discuss your project</h2>
                <p className="section-subtitle">
                  Ready to bring your ideas to life? Send us your project details and 
                  we'll get back to you with a comprehensive proposal.
                </p>
              </div>
            </div>
            <div className="grid-2">
              <div className="card">
                <h3 className="card-title">Contact Information</h3>
                <p className="card-text">
                  Get in touch with us directly for immediate assistance or detailed project discussions.
                </p>
                <ul className="contact-list">
                  <li>
                    📧 <b>Email</b>: vishalrsingh@zohomail.in
                  </li>
                  <li>
                    📞 <b>Phone</b>: +91 90337 89778
                  </li>
                  <li>
                    📍 <b>Location</b>: Vapi, Gujarat, India
                  </li>
                  <li>
                    🌐 <b>Serving</b>: Global clients remotely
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
          <span>© {currentYear} Aja Technologies. Built with Next.js & passion.</span>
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