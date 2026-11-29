"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Layers3, Download, Sparkles, GraduationCap, ExternalLink, FileText, MapPin, Send } from "lucide-react";

const skills = ["Java", "JavaScript", "Python", "C", "C++", "HTML", "CSS", "React", "Next.js", "Node.js", "MongoDB", "Git & GitHub"];
const projects = [
  { n: "01", title: "QueryGuard AI", type: "AI · FULL-STACK WEB APP", desc: "Turns natural language into SQL with Gemini, validates queries with SQLGlot, and runs approved requests against SQLite.", what: "Ask database questions in plain language, review the generated SQL, and explore the results with helpful context.", features: "Query validation, interactive results, query history, AI explanations, and security monitoring.", skills: ["Python", "JavaScript", "React", "Git & GitHub"], stack: ["React", "FastAPI", "Gemini", "SQLGlot", "SQLAlchemy", "SQLite", "Recharts"], code: "https://github.com/Anupezz/QueryGuard-AI" }
];
const project = projects[0];
const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease: [.22, 1, .36, 1] } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: .07 } } };
const revealViewport = { once: true, amount: .16, margin: "0px 0px -36px 0px" };
const roles = ["Full-Stack Developer", "CS Student"];
export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeRole, setActiveRole] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [focusedSkill, setFocusedSkill] = useState("");
  const revealVariants = prefersReducedMotion
    ? { hidden: { opacity: 0, y: 0 }, show: { opacity: 1, y: 0, transition: { duration: 0 } } }
    : reveal;
  const staggerVariants = prefersReducedMotion ? { hidden: {}, show: { transition: { staggerChildren: 0 } } } : stagger;
  const selectProjectForSkill = (skill) => setFocusedSkill(skill);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;
    const moveGlow = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", moveGlow, { passive: true });
    return () => window.removeEventListener("pointermove", moveGlow);
  }, []);
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    const timer = window.setInterval(() => setActiveRole((current) => (current + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);
  return (
    <main>
      <div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress / 100})` }} /></div>
      <div className="grain" />
      <div className="ambient-glow" aria-hidden="true" />
      <header className="header wrap">
        <a className="brand" href="#home" onClick={closeMenu}>ANUP<span>.</span></a>
        <motion.button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} whileTap={{ scale: .88, rotate: menuOpen ? -8 : 8 }} transition={{ type: "spring", stiffness: 500, damping: 20 }}>{menuOpen ? <X /> : <Menu />}</motion.button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => <motion.a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} whileTap={{ scale: .96 }}>{item}</motion.a>)}
          <motion.a className="nav-cta" href="mailto:anupsalian777@gmail.com" whileTap={{ scale: .96 }}>Let&apos;s talk <ArrowUpRight size={15} /></motion.a>
        </nav>
      </header>

      <section className="hero wrap" id="home">
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={revealVariants}>
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
          <h1>Building digital<br /><span className="outline-text">experiences</span><br />that matter<span className="accent">.</span></h1>
          <p className="hero-desc">I&apos;m <strong>ANUP</strong>, a <span className="role-cycle" aria-label={roles[activeRole]}><span key={activeRole}>{roles[activeRole]}</span></span> focused on building clean, useful and thoughtful web experiences.</p>
          <div className="hero-actions"><motion.a className="button button-fill" href="#projects" whileTap={{ scale: .96, y: 2 }}>Explore my work <ArrowUpRight size={17} /></motion.a><motion.a className="text-link" href="#contact" whileTap={{ scale: .96 }}>Get in touch <ArrowDownRight size={16} /></motion.a></div>
        </motion.div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : .9, rotate: prefersReducedMotion ? 0 : 5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: prefersReducedMotion ? 0 : .9, delay: prefersReducedMotion ? 0 : .15 }}>
          <div className="art-ring ring-one" /><div className="art-ring ring-two" />
          <div className="lanyard"><span className="lanyard-loop" /><span className="lanyard-strap" /><span className="lanyard-clip" /><div className="id-card"><div className="id-card-top"><span>CEC • STUDENT ID</span><span className="id-chip">A</span></div><div className="id-avatar"><span>A</span></div><div className="id-card-name">ANUP</div><div className="id-card-role">COMPUTER SCIENCE & ENGINEERING</div><div className="id-card-rule" /><div className="id-card-info"><span>INSTITUTION</span><strong>CANARA ENGINEERING COLLEGE</strong><span>DEPARTMENT</span><strong>COMPUTER SCIENCE</strong></div><div className="id-card-foot"><span>BUILD • LEARN • CREATE</span><Code2 size={19} /></div></div></div>
          <div className="floating-tag tag-top"><Sparkles size={14} /> CURIOUS BY DEFAULT</div><div className="floating-tag tag-bottom">MANGALURU, INDIA ↗</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <div className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array(2).fill(["FRONTEND DEVELOPMENT", "UI / UX", "PROBLEM SOLVING", "CREATIVE TECHNOLOGY"]).flat().map((x, i) => <span key={i}>{x}<b>✳</b></span>)}</div></div>

      <section className="section wrap" id="about">
        <motion.div className="section-head" variants={revealVariants} initial="hidden" whileInView="show" viewport={revealViewport}><span className="section-index">01 / ABOUT</span><h2>A little about<br /><em>what I do.</em></h2></motion.div>
        <motion.div className="about-content" variants={revealVariants} initial="hidden" whileInView="show" viewport={revealViewport}>
          <p className="about-lead">I enjoy turning ideas into <span>functional digital products.</span></p>
          <p className="body-copy">I&apos;m pursuing a B.Tech in Computer Science Engineering at Canara Engineering College. I&apos;m interested in full-stack development, intuitive interfaces and solving real-world problems through technology. I value continuous learning, practical experimentation and writing maintainable code.</p>
          <div className="education-cards"><div className="education-card"><span className="edu-icon"><GraduationCap size={20}/></span><div><span>UNDERGRADUATE</span><strong>Canara Engineering College</strong><small>B.Tech · Computer Science & Engineering</small><small className="edu-year">Expected graduation: 2028</small></div><ArrowUpRight size={16}/></div><div className="education-card"><span className="edu-icon"><Layers3 size={19}/></span><div><span>PRE-UNIVERSITY</span><strong>Canara PU College</strong><small>Pre-University Course (PUC)</small></div><ArrowUpRight size={16}/></div></div><div className="about-meta"><div><span>FOCUS</span><strong>Frontend & Full-Stack Development</strong></div><div><span>BASED IN</span><strong>Mangaluru, India</strong></div><div><span>DEPARTMENT</span><strong>CSE</strong></div></div>
        </motion.div>
      </section>

      <section className="section skills-section" id="skills"><div className="wrap">
        <motion.div className="section-head" variants={revealVariants} initial="hidden" whileInView="show" viewport={revealViewport}><span className="section-index">02 / TOOLKIT</span><h2>Tools of<br /><em>the trade.</em></h2></motion.div>
        <div className="skills-layout"><div className="skills-intro"><Layers3 size={30} /><p className="body-copy">A growing toolkit for building responsive interfaces and reliable applications. Always learning, always improving.</p></div><motion.div className="skill-grid" variants={staggerVariants} initial="hidden" whileInView="show" viewport={revealViewport}>{skills.map((skill, i) => <motion.a className="skill-chip" variants={revealVariants} href="#queryguard-project" onClick={() => selectProjectForSkill(skill)} aria-label={`Show the featured project for ${skill}`} whileTap={{ scale: .97 }} key={skill}><span>0{i + 1}</span>{skill}<ArrowUpRight size={15} /></motion.a>)}</motion.div></div>
      </div></section>

      <section className="section wrap" id="projects">
        <motion.div className="section-head projects-heading" variants={revealVariants} initial="hidden" whileInView="show" viewport={revealViewport}><span className="section-index">03 / SELECTED WORK</span><h2>Ideas into<br /><em>reality.</em></h2><p className="body-copy">A selection of projects and concepts I&apos;ve been working on. More experiments are on the way.</p></motion.div>
        <motion.article id="queryguard-project" className={`project-row project-detail-card${focusedSkill ? " is-skill-focused" : ""}`} variants={revealVariants} initial="hidden" whileInView="show" viewport={revealViewport}>
          <div className="project-number">{project.n}</div>
          <div className="project-main">
            <span className="project-type">{project.type}</span>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            {focusedSkill && !project.skills.includes(focusedSkill) && <p className="skill-match-note">No showcased project is tagged with {focusedSkill} yet. Browse the featured project below.</p>}
            <div className="project-detail-grid">
              <div><span>WHAT IT DOES</span><p>{project.what}</p></div>
              <div><span>KEY FEATURES</span><p>{project.features}</p></div>
            </div>
            <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
          <motion.a className="project-detail-link" href={project.code} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source code`} whileTap={{ scale: .94 }}><Github size={17}/><span>View source</span><ArrowUpRight size={15}/></motion.a>
        </motion.article>
      </section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner"><motion.div className="contact-main" variants={revealVariants} initial="hidden" whileInView="show" viewport={revealViewport}><span className="section-index">04 / GET IN TOUCH</span><h2>Let&apos;s make<br />something<br /><em>meaningful.</em></h2><p className="contact-intro">Have an idea, an opportunity, or just want to connect? My inbox is always open.</p><motion.a className="contact-email" href="mailto:anupsalian777@gmail.com" whileTap={{ scale: .98 }}>anupsalian777@gmail.com <ArrowUpRight /></motion.a><div className="contact-socials"><motion.a href="https://github.com/Anupezz" target="_blank" rel="noreferrer" whileTap={{ scale: .96 }}><Github/> <span><small>CODE & PROJECTS</small>GitHub</span><ExternalLink size={15}/></motion.a><motion.a href="https://www.linkedin.com/in/anup-590477345/" target="_blank" rel="noreferrer" whileTap={{ scale: .96 }}><Linkedin/> <span><small>LET&apos;S CONNECT</small>LinkedIn</span><ExternalLink size={15}/></motion.a></div></motion.div><motion.div className="contact-panel" variants={revealVariants} initial="hidden" whileInView="show" viewport={revealViewport}><div className="contact-panel-head"><span>HAVE A PROJECT IN MIND?</span><span className="contact-live"><i/> OPEN TO OPPORTUNITIES</span></div><h3>Let&apos;s start a<br/>conversation.</h3><p>For internships, collaborations, project discussions or anything interesting in tech.</p><motion.a className="contact-action" href="mailto:anupsalian777@gmail.com?subject=Hello%20Anup" whileTap={{ scale: .96, y: 2 }}>Get in touch <Send size={17}/></motion.a><motion.a className="resume-download" href="/anup-resume.pdf" download whileTap={{ scale: .98 }}><FileText size={17}/> Download my resume <Download size={15}/></motion.a><div className="contact-location"><MapPin size={15}/> Mangaluru, Karnataka, India</div></motion.div></div></section>
      <footer className="footer wrap"><a className="brand" href="#home">ANUP<span>.</span></a><span>DESIGNED & BUILT BY ANUP © 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
