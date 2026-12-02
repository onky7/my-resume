
import { useState } from "react";
import { motion } from "motion/react";

import {
  Mail, ArrowUpRight, Download,
  Menu, X, Code2, Sparkles, MapPin,
  ExternalLink, Globe, Terminal, Send
} from "lucide-react";
import "./App.css";

const skills = [
  ["React.js", 90], ["JavaScript", 85],
  ["HTML & CSS", 95], ["Node.js", 75],
  ["UI/UX Design", 80], ["Git & Code2", 85],
  ["Responsive Design", 90], ["Problem Solving", 80]
];

const projects = [
  {
    num: "01",
    title: "Personal Portfolio",
    type: "WEB DEVELOPMENT",
    desc: "A beautiful interactive portfolio website with modern animations and responsive design.",
    tech: ["React", "CSS", "Motion"],
    link: "https://Code2.com/"
  },
  {
    num: "02",
    title: "E-Commerce Platform",
    type: "FULL STACK",
    desc: "A modern shopping experience with product browsing, responsive layouts and intuitive UI.",
    tech: ["React", "JavaScript", "API"],
    link: "https://Code2.com/"
  },
  {
    num: "03",
    title: "Task Manager",
    type: "WEB APPLICATION",
    desc: "A productivity application designed to organize tasks and manage daily workflows.",
    tech: ["React", "CSS", "JavaScript"],
    link: "https://Code2.com/"
  }
];

const experience = [
  {
    date: "2025 — PRESENT",
    role: "Your Professional Role",
    company: "Your Company",
    desc: "Add your actual work experience, responsibilities and achievements here."
  },
  {
    date: "2024 — 2025",
    role: "Web Development Learner",
    company: "Personal Projects",
    desc: "Learning modern web technologies and building practical development projects."
  }
];

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"], ["About", "#about"],
    ["Skills", "#skills"], ["Experience", "#experience"],
    ["Projects", "#projects"], ["Contact", "#contact"]
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">ONKAR<span>.</span></a>

      <div className={`nav-links ${open ? "show" : ""}`}>
        {links.map(([name, href]) => (
          <a key={name} href={href} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
        <a className="nav-resume" href="/resume.pdf" download>
          Resume <Download size={15}/>
        </a>
      </div>

      <button className="menu-btn" onClick={() => setOpen(!open)}
        aria-label="Toggle menu">
        {open ? <X/> : <Menu/>}
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="orb orb-one"/>
      <div className="orb orb-two"/>

      <div className="hero-content">
        <motion.div className="availability"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}>
          <span className="status-dot"/>
          OPEN TO OPPORTUNITIES
        </motion.div>

        <motion.p className="eyebrow"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}>
          HELLO, I'M
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>
          Onkar <span>Vighe.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}>
          Building digital experiences
          <br/>
          <span>with creativity & code.</span>
        </motion.h2>

        <motion.p className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}>
          I'm a passionate developer focused on creating
          beautiful, interactive and user-friendly digital
          experiences with modern web technologies.
        </motion.p>

        <motion.div className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}>
          <a href="#projects" className="btn-primary">
            Explore My Work <ArrowUpRight size={18}/>
          </a>
          <a href="#contact" className="btn-secondary">
            Let's Talk
          </a>
        </motion.div>

        <div className="social-icons">
          <a href="https://Code2.com/" target="_blank" rel="noreferrer"
            aria-label="Code2"><Code2/></a>
          <a href="https://Globe.com/" target="_blank" rel="noreferrer"
            aria-label="Globe"><Globe/></a>
          <a href="mailto:your@email.com" aria-label="Email"><Mail/></a>
          <a href="https://Globe.com/" target="_blank" rel="noreferrer"
            aria-label="Globe"><Globe/></a>
        </div>
      </div>

      <motion.div className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}>
        <div className="profile-ring">
          <div className="profile-inner">
            <span className="profile-placeholder">OV</span>
            <img src="/profile.jpg" alt="Onkar Vighe"
              onError={(e) => { e.currentTarget.style.display = "none"; }}/>
          </div>
        </div>

        <div className="float-card float-one">
          <Code2/>
          <div><strong>Developer</strong><small>Creative coding</small></div>
        </div>

        <div className="float-card float-two">
          <Sparkles/>
          <div><strong>Creative Mind</strong><small>Ideas into reality</small></div>
        </div>

        <div className="orbit orbit-a"/>
        <div className="orbit orbit-b"/>
      </motion.div>

      <a href="#about" className="scroll-text">
        SCROLL TO EXPLORE <span/>
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <Reveal>
        <p className="section-label">01 / ABOUT ME</p>
        <h2 className="section-title">
          More than code. <span>A creative mindset.</span>
        </h2>
        <div className="about-grid">
          <p className="about-copy">
            I'm Onkar Vighe, a passionate developer who loves
            turning creative ideas into meaningful digital
            experiences. I enjoy exploring new technologies,
            solving problems and building products that look
            great and work beautifully.
          </p>
          <div className="about-facts">
            <div><MapPin/><span>India</span></div>
            <div><Code2/><span>Web Development</span></div>
            <div><Globe/><span>Always Learning</span></div>
            <div><Terminal/><span>Creative Problem Solving</span></div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <Reveal>
        <p className="section-label">02 / WHAT I DO</p>
        <h2 className="section-title">
          Skills & <span>Technologies.</span>
        </h2>
        <p className="section-subtitle">
          Technologies I work with and continue to explore.
        </p>
      </Reveal>

      <div className="skills-grid">
        {skills.map(([name, level], i) => (
          <Reveal key={name} delay={i * 0.06}>
            <div className="skill-card">
              <div className="skill-info">
                <span>{name}</span><span>{level}%</span>
              </div>
              <div className="skill-track">
                <motion.div className="skill-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.2 }}/>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="skill-note">
        * Skill levels are editable examples. Update them to reflect your real abilities.
      </p>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <Reveal>
        <p className="section-label">03 / MY JOURNEY</p>
        <h2 className="section-title">
          Experience & <span>Education.</span>
        </h2>
      </Reveal>

      <div className="timeline">
        {experience.map((item, i) => (
          <Reveal key={item.role} delay={i * 0.15}>
            <div className="timeline-item">
              <span className="timeline-dot"/>
              <div className="timeline-card">
                <span className="timeline-date">{item.date}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <Reveal>
        <p className="section-label">04 / SELECTED WORK</p>
        <h2 className="section-title">
          Featured <span>Projects.</span>
        </h2>
        <p className="section-subtitle">
          A selection of projects showcasing my creativity and skills.
        </p>
      </Reveal>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <Reveal key={project.num} delay={i * 0.12}>
            <motion.article className="project-card"
              whileHover={{ y: -10, rotateX: 2, rotateY: -2 }}
              transition={{ duration: 0.3 }}>
              <div className="project-top">
                <span>{project.num}</span>
                <a href={project.link} target="_blank" rel="noreferrer"
                  aria-label={`Open ${project.title}`}>
                  <ExternalLink/>
                </a>
              </div>
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="tech-list">
                {project.tech.map(t => <span key={t}>{t}</span>)}
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <Reveal>
        <p className="section-label">05 / LET'S CONNECT</p>
        <h2 className="contact-title">
          Let's create something <span>amazing.</span>
        </h2>
        <p className="contact-copy">
          Have an idea, opportunity or project in mind?
          I'd love to hear from you. Let's make it happen.
        </p>
        <a href="mailto:your@email.com" className="btn-primary contact-btn">
          Get In Touch <Send size={17}/>
        </a>
        <div className="contact-links">
          <a href="mailto:your@email.com"><Mail/> Email</a>
          <a href="https://Code2.com/" target="_blank" rel="noreferrer"><Code2/> Code2</a>
          <a href="https://Globe.com/" target="_blank" rel="noreferrer"><Globe/> Globe</a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">ONKAR<span>.</span></a>
      <p>Designed & developed with passion.</p>
      <p>© {new Date().getFullYear()} Onkar Vighe</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Experience/>
        <Projects/>
        <Contact/>
      </main>
      <Footer/>
    </>
  );
}
