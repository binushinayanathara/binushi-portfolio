import { useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Cloud,
  Network,
  Database,
  Award,
  ExternalLink,
  Users,
} from "lucide-react";
import "./App.css";

const projects = [
  {
    title: "E-Grama Sewa",
    category: "Web Application",
    description:
      "A digital platform designed to improve access to public services through an intuitive multi-dashboard system.",
    tech: ["React.js", "PHP", "MySQL"],
    icon: Database,
    link: "https://github.com/binushinayanathara/EGramaSewa",
  },
];

const skills = [
  {
    name: "Programming",
    items: ["C", "Java", "Python", "JavaScript", "HTML", "CSS"],
  },
  {
    name: "Cloud & DevOps",
    items: [
      "Microsoft Azure",
      "AWS",
      "Linux",
      "Git",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Ansible",
      "GitHub Actions",
    ],
  },
  {
    name: "Networking",
    items: ["Cisco Networking", "Cisco Packet Tracer", "TCP/IP", "VLAN", "ACL"],
  },
  {
    name: "Database & Tools",
    items: ["MySQL", "GitHub", "VS Code"],
  },
];

const communities = [
  {
    name: "IEEE Computer Society - Uva Wellassa University",
    role: "Editorial Member | 2025/26",
    description:
      "Contributing to student community activities and technical communication.",
    icon: Network,
  },
  {
    name: "AWS Student Builder Group at Uva Wellassa University",
    role: "Content Writer",
    description:
      "Supporting cloud learning and student community engagement.",
    icon: Cloud,
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Community", "#community"],
    ["Certifications", "#certifications"],
    ["Contact", "#contact"],
  ];

  return (
    <>
      <header className="header">
        <a href="#home" className="logo" aria-label="Home"></a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav active" : "nav"}>
          {navLinks.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot" />
              WELCOME TO MY PORTFOLIO
            </p>

            <h1>
              Hi, I'm <span>Binushi</span>
              <br />
              Aspiring Cloud &amp;
              <br />
              DevOps Engineer
            </h1>

            <p className="hero-description">
              An Industrial Information Technology undergraduate passionate
              about cloud technologies, DevOps, networking, and building
              technology-driven solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="btn secondary">
                Contact Me <Mail size={17} />
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/binushinayanathara"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/binushinayanathara/"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              className="hero-photo"
              src="/img.jpeg"
              alt="Portrait of Binushi Nayanathara"
              style={{
                display: "block",
                width: "min(100%, 390px)",
                aspectRatio: "4 / 5",
                objectFit: "cover",
                objectPosition: "center",
                borderRadius: "28px",
                position: "relative",
                zIndex: 2,
                boxShadow: "0 24px 70px rgba(0, 0, 0, 0.28)",
              }}
            />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>
              About <span>Me</span>
            </h2>
          </div>

          <div className="about-grid">
            <div>
              <p className="large-text">
                Technology is more than just writing code. It's about solving
                real-world problems.
              </p>
            </div>

            <div className="about-text">
              <p>
                I'm Binushi Nayanathara, an undergraduate pursuing a B.Sc.
                (Hons) in Industrial Information Technology at Uva Wellassa
                University, Sri Lanka.
              </p>
              <p>
                My career interests are Cloud Engineering and DevOps. I am also
                interested in computer networking, Linux systems, AI, and
                emerging technologies.
              </p>
              <p>
                Through academic projects and hands-on technical learning, I
                enjoy exploring technologies, strengthening my practical
                knowledge, and developing solutions to real-world problems.
              </p>
              <p>
                Beyond academics, I take part in technology communities such
                as IEEE and the AWS Student Builder Community. I value
                continuous learning, collaboration, and sharing knowledge with
                others.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>
              Technical <span>Skills</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.name}>
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{skill.name}</h3>
                <div className="tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SOME OF MY WORK</p>
            <h2>
              Featured <span>Projects</span>
            </h2>
            <p className="section-subtitle">
              Practical projects reflecting my learning journey.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <article className="project-card" key={project.title}>
                  <div className="project-icon">
                    <Icon size={26} />
                  </div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section" id="community">
          <div className="section-heading">
            <p className="eyebrow">BEYOND THE CLASSROOM</p>
            <h2>
              Community <span>Involvement</span>
            </h2>
          </div>

          <div className="skills-grid">
            {communities.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="skill-card" key={item.name}>
                  <div className="project-icon">
                    <Icon size={24} />
                  </div>
                  <span className="skill-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.name}</h3>
                  <p className="experience-type">{item.role}</p>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section certifications" id="certifications">
          <div className="section-heading">
            <p className="eyebrow">CONTINUOUS LEARNING</p>
            <h2>
              My <span>Certifications</span>
            </h2>
          </div>

          <article className="cert-card">
            <Award size={32} />
            <div>
              <p className="project-category">LinkedIn Learning</p>
              <h3>Build a CI/CD Pipeline</h3>
              <p>
                Course by Pearson and Byron Sommardahl. Focused on continuous
                integration and continuous delivery practices.
              </p>
              <a
                href="https://www.linkedin.com/learning/certificates/1cc271633102539bbc4207a2b47b9e7eeabb0c42c3dd313f2ab6833645998a01"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Certificate <ExternalLink size={16} />
              </a>
            </div>
          </article>
        </section>

        <section className="section contact" id="contact">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>
            Let's create something
            <br />
            <span>meaningful.</span>
          </h2>
          <p>
            I'm always interested in connecting with people, exploring
            opportunities, and learning together.
          </p>
          <a
            href="mailto:binunayanathara03@gmail.com"
            className="btn primary"
          >
            Get In Touch <Mail size={18} />
          </a>

          <div className="contact-socials">
            <a
              href="https://github.com/binushinayanathara"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 />
            </a>
            <a
              href="https://www.linkedin.com/in/binushinayanathara/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <ExternalLink />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
  <p>Designed &amp; built with passion by Binushi Nayanathara.</p>
  <p>© {new Date().getFullYear()} All rights reserved.</p>
</footer>
    </>
  );
}

export default App;
