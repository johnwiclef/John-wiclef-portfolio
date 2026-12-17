 import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Download, Code2, BrainCircuit, Cloud, Database, ExternalLink, GraduationCap, Award, Menu } from 'lucide-react';
import './style.css';

const skills = [
  { title: 'Programming', items: ['Python', 'C', 'Java', 'C++', 'JavaScript'], icon: Code2 },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'], icon: Code2 },
  { title: 'Backend & APIs', items: ['Node.js', 'Express.js', 'REST APIs', 'JSON', 'CRUD'], icon: Database },
  { title: 'Database & Cloud', items: ['SQL', 'MongoDB', 'AWS', 'Vercel'], icon: Cloud },
  { title: 'AI foundations', items: ['Artificial Intelligence', 'Deep Learning', 'NLP', 'Computer Vision'], icon: BrainCircuit },
  { title: 'Tools & practices', items: ['Git', 'GitHub', 'XAMPP', 'Agile'], icon: Code2 },
];

const certifications = [
  ['Artificial Intelligence Primer Certification', 'Infosys Springboard · May 2026'],
  ['Introduction to AI, Deep Learning, NLP, Data Science and RPA', 'Infosys Springboard · May 2026'],
  ['Computer Vision 101', 'Infosys Springboard · May 2026'],
  ['AWS Academy Graduate — Cloud Foundations', 'Amazon Web Services · Sep 2024'],
  ['Cybersecurity Foundation', 'Infosys Springboard · Aug 2024'],
  ['Cyber Security Awareness', 'Infosys Springboard · Aug 2024'],
  ['Big Data, Artificial Intelligence, and Ethics', 'Coursera · Nov 2023'],
  ['Human Computer Interaction', 'NPTEL'],
];

function App() {
  return <div className="site-shell">
    <header className="nav">
      <a className="brand" href="#home"><span className="brand-mark">J</span><span>john<span className="accent">.</span></span></a>
      <nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact" className="nav-cta">Let's talk <ArrowUpRight size={15}/></a></nav>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES</div>
          <p className="intro">Hello, I'm</p>
          <h1>John Wiclef<br/><span className="gradient-text">Thomas Mathew.</span></h1>
          <h2>MCA Student <span className="muted">·</span> Aspiring Software Developer</h2>
          <p className="hero-description">I enjoy building for the web, exploring emerging AI technologies, and turning ideas into useful digital experiences. Currently pursuing my MCA at St. Joseph's University, Bengaluru.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button secondary" href="/John-Wiclef-Thomas-Mathew-Resume.pdf" target="_blank" rel="noreferrer"><Download size={17}/> Download résumé</a>
          </div>
          <div className="hero-socials">
            <a href="mailto:johnwiclef13@gmail.com" aria-label="Email"><Mail size={18}/></a>
            <a href="https://linkedin.com/in/john-wiclef-thomas-mathew-3547bb313" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href="https://github.com/johnwiclef" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <span className="social-note">Bengaluru, Karnataka, India</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative code illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="hero-card">
            <div className="window-dots"><i/><i/><i/></div>
            <div className="code-line"><span className="code-purple">const</span> developer = {'{'}</div>
            <div className="code-line indent"><span className="code-blue">name</span>: <span className="code-green">'John'</span>,</div>
            <div className="code-line indent"><span className="code-blue">focus</span>: <span className="code-green">'Web + AI'</span>,</div>
            <div className="code-line indent"><span className="code-blue">learning</span>: <span className="code-green">'Always'</span></div>
            <div className="code-line">{'}'};</div>
            <div className="terminal-cursor">▍</div>
          </div>
          <div className="floating-tag tag-top"><Code2 size={16}/> Build</div>
          <div className="floating-tag tag-bottom"><BrainCircuit size={16}/> Explore AI</div>
          <div className="hero-glow"/>
        </div>
        <a href="#about" className="scroll-hint">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>
        <div className="about-grid">
          <div><h2 className="section-title">Curious mind.<br/><span className="gradient-text">Builder's mindset.</span></h2></div>
          <div className="about-text"><p>I'm currently pursuing a <strong>Master of Computer Applications (MCA)</strong> and building on my foundation in computer applications and software development.</p><p>My interests span frontend and backend development, cloud technologies, and artificial intelligence. I bring a willingness to learn, problem-solving, teamwork, and adaptability to every project.</p>
            <div className="quick-facts"><div><span className="fact-number">2025–27</span><span>MCA journey</span></div><div><span className="fact-number">8+</span><span>Certifications</span></div><div><span className="fact-number">4+</span><span>Programming languages</span></div></div>
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-kicker">02 / WHAT I WORK WITH</div>
        <div className="section-heading"><h2 className="section-title">My <span className="gradient-text">toolkit.</span></h2><p>A growing set of technologies and concepts I use and continue to explore.</p></div>
        <div className="skills-grid">{skills.map(({title, items, icon: Icon}) => <article className="skill-card" key={title}><div className="skill-icon"><Icon size={20}/></div><h3>{title}</h3><div className="tags">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="section" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div>
        <div className="section-heading"><h2 className="section-title">Things I've <span className="gradient-text">built.</span></h2><p>Academic work and hands-on learning.</p></div>

        <article className="project-card">
          <div className="project-visual"><div className="browser"><div className="browser-bar"><i/><i/><i/><span>institution.edu</span></div><div className="mock-site"><div className="mock-nav"><b>EDU<span>.</span></b><div/> <div/> <div/></div><div className="mock-hero"><small>WELCOME TO OUR INSTITUTION</small><strong>Learning today.<br/>Leading tomorrow.</strong><span/></div><div className="mock-blocks"><i/><i/><i/></div></div></div></div>
          <div className="project-info"><span className="project-type">ACADEMIC PROJECT · FRONTEND</span><h3>Ramana Vidyaniketan Website</h3><p>Designed and developed a website for Ramana Vidyaniketan using HTML, CSS, and JavaScript. Focused on a clear content structure, consistent page layouts, and easy navigation so visitors can quickly find institutional information.</p><div className="tags"><span className="tag">HTML</span><span className="tag">CSS</span><span className="tag">JavaScript</span></div><div className="project-foot project-links"><span>Academic project</span><a href="https://github.com/johnwiclef/Ramana-vidyaniketan" target="_blank" rel="noreferrer">GitHub <ExternalLink size={15}/></a></div></div>
        </article>

        <article className="project-card additional-project">
          <div className="project-visual project-visual-threadly"><div className="project-preview"><span className="preview-label">THREADLY STORE</span><strong>Style that<br/><span>speaks.</span></strong><div className="preview-lines"><i/><i/><i/></div></div></div>
          <div className="project-info"><span className="project-type">WEB DEVELOPMENT</span><h3>Threadly Store</h3><p>An e-commerce storefront project. Explore the source code on GitHub or visit the live website.</p><div className="tags"><span className="tag">GitHub</span><span className="tag">Vercel</span></div><div className="project-foot project-links"><a href="https://github.com/johnwiclef/threadly-store" target="_blank" rel="noreferrer">GitHub <ExternalLink size={15}/></a><a href="https://threadly-store-9j3h.vercel.app/" target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a></div></div>
        </article>

        <article className="project-card additional-project">
          <div className="project-visual project-visual-phishwraith"><div className="project-preview"><span className="preview-label">PHISHWRAITH</span><strong>Think secure.<br/><span>Stay aware.</span></strong><div className="preview-shield"><Code2 size={30}/></div></div></div>
          <div className="project-info"><span className="project-type">CYBERSECURITY PROJECT</span><h3>Phishwraith</h3><p>A project exploring phishing and cybersecurity. Visit the GitHub repository to view the source code and project details.</p><div className="tags"><span className="tag">GitHub</span><span className="tag">Cybersecurity</span></div><div className="project-foot project-links"><a href="https://github.com/johnwiclef/Phishwraith" target="_blank" rel="noreferrer">GitHub <ExternalLink size={15}/></a></div></div>
        </article>
        <p className="project-note">More projects will be added as I build and publish them.</p>
      </section>

      <section className="section education-section" id="education">
        <div className="section-kicker">04 / MY JOURNEY</div>
        <div className="section-heading"><h2 className="section-title">Education & <span className="gradient-text">learning.</span></h2></div>
        <div className="timeline">
          <div className="timeline-item current"><div className="timeline-date">2025 — 2027</div><div className="timeline-content"><span className="timeline-icon"><GraduationCap size={18}/></span><div><h3>Master of Computer Applications (MCA)</h3><p>St. Joseph's University, Bengaluru</p><span className="timeline-detail">Currently pursuing · Computer Science</span></div><span className="current-label">IN PROGRESS</span></div></div>
          <div className="timeline-item"><div className="timeline-date">2022 — 2025</div><div className="timeline-content"><span className="timeline-icon"><GraduationCap size={18}/></span><div><h3>Bachelor of Computer Applications (BCA)</h3><p>St. Joseph's University, Bengaluru</p><span className="timeline-detail">CGPA: 7.71</span></div></div></div>
          <div className="timeline-item"><div className="timeline-date">2020 — 2022</div><div className="timeline-content"><span className="timeline-icon"><GraduationCap size={18}/></span><div><h3>PUC — CEBA</h3><p>St. Joseph's Pre-University College</p><span className="timeline-detail">78%</span></div></div></div>
          <div className="timeline-item"><div className="timeline-date">2019 — 2020</div><div className="timeline-content"><span className="timeline-icon"><GraduationCap size={18}/></span><div><h3>SSLC</h3><p>Madonna School</p><span className="timeline-detail">88.48%</span></div></div></div>
        </div>
      </section>

      <section className="section cert-section">
        <div className="section-kicker">05 / CONTINUOUS LEARNING</div>
        <div className="section-heading"><h2 className="section-title">Certifications<span className="gradient-text">.</span></h2><p>Courses and certifications that support my learning journey.</p></div>
        <div className="cert-list">{certifications.map(([name, org], i) => <div className="cert-row" key={name}><span className="cert-index">{String(i+1).padStart(2,'0')}</span><span className="cert-icon"><Award size={17}/></span><div className="cert-name"><strong>{name}</strong><span>{org}</span></div><ArrowUpRight className="cert-arrow" size={17}/></div>)}</div>
      </section>

      <section className="contact-section" id="contact"><div className="contact-inner"><div className="section-kicker">06 / GET IN TOUCH</div><h2>Have an idea?<br/><span className="gradient-text">Let's build it.</span></h2><p>I'm looking forward to connecting, learning, and exploring opportunities in software development.</p><a className="button primary" href="mailto:johnwiclef13@gmail.com">Say hello <ArrowUpRight size={17}/></a><div className="contact-details"><span><Mail size={16}/> johnwiclef13@gmail.com</span><span><MapPin size={16}/> Bengaluru, India</span></div></div></section>
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">J</span><span>john<span className="accent">.</span></span></a><span>Designed & built by John Wiclef Thomas Mathew</span><span>© {new Date().getFullYear()}</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
