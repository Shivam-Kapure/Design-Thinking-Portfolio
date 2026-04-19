import React, { useEffect, useState, useRef } from 'react';
import './Portfolio.css';

import profilePic from './assets/profile.png';
import epicPic from './assets/epic_cell_hub_1776587542367.png';
import brainwavePic from './assets/brainwave_ai_1776587557193.png';
import ciiaPic from './assets/ciia_runner_up_1776587575839.png';
import evPic from './assets/ev_charging_1776587590227.png';
import wsDesignPic from './assets/workshop_design_thinking_1776587613110.png';
import wsInnovationPic from './assets/workshop_innovation_1776587628233.png';
import wsSchoolPic from './assets/workshop_school_1776587644642.png';

function useCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let requestRef;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
      }
    };

    const animateLoop = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`;
      }
      requestRef = requestAnimationFrame(animateLoop);
    };

    window.addEventListener('mousemove', onMouseMove);
    requestRef = requestAnimationFrame(animateLoop);

    const interactiveSelectors = 'a, button, .initiative-card, .workshop-card, input, textarea, .contact-email, .research-row';
    const handleMouseOver = (e) => {
      if (e.target.closest(interactiveSelectors) && ringRef.current) {
        ringRef.current.classList.add('hover');
      }
    };
    const handleMouseOut = (e) => {
      if (e.target.closest(interactiveSelectors) && ringRef.current) {
        ringRef.current.classList.remove('hover');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(requestRef);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return { dotRef, ringRef };
}

function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      const el = document.getElementById('loading-screen');
      if (el) el.style.opacity = '0';
    }, 1200);
    const timer2 = setTimeout(() => setVisible(false), 1800);
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, []);

  if (!visible) return null;
  return (
    <div id="loading-screen" className="loading-screen">
      <div className="loading-text">DR. BHAVNA AMBUDKAR</div>
    </div>
  );
}

function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`nav-container ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo" onClick={() => window.scrollTo({top: 0, left: 0, behavior: 'smooth'})} style={{cursor: 'pointer'}}>DR. BHAVNA AMBUDKAR</div>
        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#expertise">EXPERTISE</a>
          <a href="#research">RESEARCH</a>
          <a href="#epic">EPIC</a>
          <a href="#workshops">WORKSHOPS</a>
          <a href="#contact">CONTACT</a>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(true)}>
          <span /> <span /> <span />
        </button>
        <button className="theme-toggle" onClick={toggleTheme} style={{background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px', marginLeft: '24px'}}>
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </nav>
      <div className={`mobile-nav-overlay ${menuOpen ? 'open' : ''}`}>
        <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
        <a href="#expertise" onClick={() => setMenuOpen(false)}>EXPERTISE</a>
        <a href="#research" onClick={() => setMenuOpen(false)}>RESEARCH</a>
        <a href="#epic" onClick={() => setMenuOpen(false)}>EPIC</a>
        <a href="#workshops" onClick={() => setMenuOpen(false)}>WORKSHOPS</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
      </div>
    </>
  );
}

function Hero() {
  const [loadStage, setLoadStage] = useState(0);

  useEffect(() => {
    setTimeout(() => setLoadStage(1), 1800);
    setTimeout(() => setLoadStage(2), 1800 + 150);
    setTimeout(() => setLoadStage(3), 1800 + 300);
    setTimeout(() => setLoadStage(4), 1800 + 400);
    setTimeout(() => setLoadStage(5), 1800 + 450);
    setTimeout(() => setLoadStage(6), 1800 + 700);
    setTimeout(() => setLoadStage(7), 1800 + 1100);
  }, []);

  const st = (stageRequired) => loadStage >= stageRequired ? 'is-visible' : '';

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className={`hero-eyebrow animate-on-scroll ${st(1)}`}>
          DESIGN THINKING · INNOVATOR · 2026
        </div>
        <div className={`hero-heading animate-on-scroll ${st(2)}`}>
          AN
        </div>
        <div className={`hero-rule animate-on-scroll ${st(4)}`}></div>
        <div className={`hero-heading animate-on-scroll ${st(3)}`}>
          INTRAPRENEURIAL
        </div>
        <div className={`hero-heading animate-on-scroll ${st(5)}`}>
          ACADEMICIAN
        </div>

        <div className={`hero-sub animate-on-scroll ${st(6)}`}>
          <div className="hero-sub-card">
            <div className="hero-sub-eyebrow">PURPOSEFUL INNOVATION</div>
            <div className="hero-sub-body">
              25+ years bridging Electronics, Design Thinking, and Entrepreneurship across academia and industry.
            </div>
          </div>
          <div className="hero-sub-card">
            <div className="hero-sub-eyebrow">ECOSYSTEM BUILDER</div>
            <div className="hero-sub-body">
              Founder of EPIC at SIT Pune — nurturing the next generation of engineer-entrepreneurs.
            </div>
          </div>
        </div>
      </div>
      <div className={`scroll-indicator animate-on-scroll ${st(7)}`}>
        scroll down ↓
      </div>
    </section>
  );
}

function Marquee() {
  const baseText = "DESIGN THINKING · ELECTRONICS & TELECOM · INNOVATION ECOSYSTEM · EPIC CELL · ENTREPRENEURSHIP · BIOMEDICAL AI · WIRELESS NETWORKS · EDUCATION TECHNOLOGY · DEEP LEARNING · INTRAPRENEURSHIP · ";
  const text = baseText.repeat(10); // Repeated 10 times to ensure it covers even ultra-wides completely
  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        <span aria-hidden="true">{text}</span>
        <span aria-hidden="true">{text}</span>
      </div>
    </div>
  );
}

function Featured() {
  const cards = [
    {
      num: "01", tags: "Innovation · Entrepreneurship · Leadership",
      title: "EPIC Cell — SIT Pune",
      sub: "Built SIT's pre-incubator from the ground up; mentoring student startups to market",
      grad: `linear-gradient(135deg, rgba(20, 16, 12, 0.7), rgba(20, 16, 12, 0.9)), url(${epicPic})`
    },
    {
      num: "02", tags: "AI · Biomedical · Research",
      title: "Brainwave State-of-Mind Analysis",
      sub: "Published research on EEG-based mental state detection using computational intelligence",
      grad: `linear-gradient(135deg, rgba(20, 16, 12, 0.7), rgba(20, 16, 12, 0.9)), url(${brainwavePic})`
    },
    {
      num: "03", tags: "Design Thinking · Education · Industry",
      title: "CiiA — First Runner Up",
      sub: "Led SIT team to win ₹50,000 prize at Creative Ideas and Innovations in Actions 2024",
      grad: `linear-gradient(135deg, rgba(20, 16, 12, 0.7), rgba(20, 16, 12, 0.9)), url(${ciiaPic})`
    },
    {
      num: "04", tags: "EV · Communication · SIAT 2026",
      title: "EV Fast-Charging Protocols",
      sub: "Presented technical paper at SIAT 2026 comparing communication protocols for EV infrastructure",
      grad: `linear-gradient(135deg, rgba(20, 16, 12, 0.7), rgba(20, 16, 12, 0.9)), url(${evPic})`
    }
  ];

  return (
    <section className="section-padding container">
      <div className="section-header animate-on-scroll">
        <div className="section-eyebrow">FEATURED WORK</div>
        <div className="section-heading-row">
          <div className="section-heading">KEY INITIATIVES</div>
          <div className="section-sublabel">conceptual · impactful · real-world</div>
        </div>
      </div>
      <div className="initiatives-grid animate-on-scroll">
        {cards.map((c, i) => (
          <div key={i} className="initiative-card">
            <div className="initiative-card-top">
              <div className="initiative-card-num">{c.num}</div>
              <div className="initiative-card-tags">{c.tags}</div>
            </div>
            <div className="initiative-card-bg" style={{ background: c.grad, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="initiative-card-bottom">
              <div className="initiative-card-title">{c.title}</div>
              <div className="initiative-card-sub">{c.sub}</div>
            </div>
            <div className="initiative-card-overlay">
              <div className="initiative-card-view-btn">VIEW →</div>
            </div>
          </div>
        ))}
      </div>
      <a href="#research" className="btn-see-all animate-on-scroll" style={{display: 'block', textAlign: 'center', textDecoration: 'none'}}>See All Work →</a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-padding container">
      <div className="section-header animate-on-scroll">
        <div className="section-eyebrow">WHO'S THIS?</div>
        <div className="section-heading">HELLO, HI, HEY</div>
      </div>
      <div className="about-grid">
        <div className="about-left flex-col animate-on-scroll" style={{transform: "translateX(-40px)"}}>
          <div className="about-portrait">
            <img src={profilePic} alt="Dr. Bhavna Ambudkar" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </div>
          <div className="about-tags">
            <div className="about-tag">INTRAPRENEURIAL ACADEMICIAN 🎯</div>
            <div className="about-tag">INNOVATION ENABLER</div>
            <div className="about-tag">CHIEF MENTOR, EPIC</div>
          </div>
        </div>
        <div className="about-right animate-on-scroll" style={{transform: "translateX(40px)"}}>
          <div className="about-bio">
            Hello! I'm Bhavna — a dreamer with the determination to make things real. I'm a Professor in Electronics & Telecommunication Engineering at Symbiosis Institute of Technology, Pune, with 25+ years of experience spanning academia, research, and institution-building. I head the Entrepreneurship Promotion & Innovation Cell (EPIC) at SIT — a pre-incubator I helped build to nurture student entrepreneurs. I believe education is important, but what's more important is that it's appropriately applied. When I'm not mentoring startups or teaching, you'll find me ideating something new, completing a MATLAB certification, or enjoying good food with great company 🍽️. Feel free to reach out — let's talk innovation, Design Thinking, or anything that sparks curiosity:
          </div>
          <a href="mailto:bhavna.ambudkar@sitpune.edu.in" className="about-email">bhavna.ambudkar@sitpune.edu.in</a>
          <div className="about-expertise-tags">
            <span>Design Thinking</span><span>·</span>
            <span>Electronics & Telecom</span><span>·</span>
            <span>AI & Deep Learning</span><span>·</span>
            <span>Entrepreneurship</span><span>·</span>
            <span>Biomedical Systems</span><span>·</span>
            <span>Education Technology</span>
          </div>
          <div className="cta-links-row">
            <a href="https://www.linkedin.com/in/bhavna-ambudkar-2683a919/" target="_blank" rel="noopener noreferrer" className="cta-link">LINKEDIN ↗</a>
            <a href="https://scholar.google.com/citations?user=s3EygqgAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="cta-link">GOOGLE SCHOLAR ↗</a>
            <a href="https://www.researchgate.net/profile/Bhavna-Ambudkar" target="_blank" rel="noopener noreferrer" className="cta-link">RESEARCHGATE ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  const exps = [
    { num: "01", title: "DESIGN THINKING", desc: "Teaching and applying all five DT stages — Empathize, Define, Ideate, Prototype, Test — in engineering and entrepreneurship contexts." },
    { num: "02", title: "ELECTRONICS & TELECOMMUNICATIONS", desc: "25+ years of research in wireless networks, vertical handover algorithms, IoT, and heterogeneous network optimization." },
    { num: "03", title: "ENTREPRENEURSHIP PROMOTION", desc: "Founder and Incharge of EPIC at SIT Pune — a pre-incubator building India's next generation of engineer-entrepreneurs." },
    { num: "04", title: "BIOMEDICAL AI SYSTEMS", desc: "Research at the intersection of AI and human wellness — brainwave analysis, stress detection, music therapy algorithms." },
    { num: "05", title: "EDUCATION TECHNOLOGY", desc: "Integrating AI, MATLAB, and Deep Learning into engineering pedagogy for future-ready technical education." },
    { num: "06", title: "INNOVATION ECOSYSTEM DESIGN", desc: "Jury at startup conclaves (ESC + STPI), MoU partnerships with industry, and institution-building across academia." }
  ];
  return (
    <section id="expertise" className="section-padding container">
      <div className="section-header animate-on-scroll">
        <div className="section-eyebrow">AREAS OF EXPERTISE</div>
        <div className="section-heading">WHAT I DO</div>
      </div>
      <div className="expertise-grid animate-on-scroll">
        {exps.map((e, i) => (
          <div key={i} className="expertise-block">
            <div className="expertise-num">{e.num}</div>
            <div className="expertise-title">{e.title}</div>
            <div className="expertise-desc">{e.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Research() {
  const pubs = [
    { y: "2020", t: "State of Mind Analysis using Brainwaves", v: "12th Int'l Conf. on Computational Intelligence (IEEE)" },
    { y: "2019", t: "Timely Use of Technology to Reduce Perpetuate Stress Impacts", v: "Int'l Journal of Engineering & Advanced Technology" },
    { y: "2019", t: "Human Stress Detection and Relief using Music Therapy", v: "Int'l Journal of Research in Electronics & Computer Engineering" },
    { y: "2018", t: "Driver Safety Approach Using Efficient Image Processing Algorithms", v: "Intelligent Engineering Informatics (Vol. 695)" },
    { y: "2017", t: "Optimized Driver Safety through Driver Fatigue Detection Methods", v: "ICEI 2017" },
    { y: "2015", t: "Seamless and Optimised Vertical Handover Algorithm", v: "ICCCA 2015" },
    { y: "2013", t: "Application Perspective of TCP and UDP during Vertical Handover", v: "CSNT 2013 (IEEE, DOI:10.1109/CSNT.2013.88)" },
    { y: "2026", t: "EV Fast-Charging Communication Protocols Comparison", v: "SIAT 2026 (Paper 2026-26-0198)" }
  ];
  return (
    <section id="research" className="section-padding container">
      <div className="section-header animate-on-scroll">
        <div className="section-eyebrow">RESEARCH & PUBLICATIONS</div>
        <div className="section-heading-row">
          <div className="section-heading">KNOWLEDGE CONTRIBUTIONS</div>
          <div className="section-sublabel" style={{fontFamily:"'DM Sans', sans-serif", fontSize:"14px", fontStyle:"normal"}}>Cited by 116 · Google Scholar · 21+ Publications</div>
        </div>
      </div>
      <div className="research-list animate-on-scroll">
        {pubs.map((p, i) => (
          <div key={i} className="research-row">
            <div className="research-year">{p.y}</div>
            <div className="research-title">{p.t}</div>
            <div className="research-venue">{p.v}</div>
            <div className="research-arrow">→</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Epic() {
  const activities = [
    { t: "SIT Hackathon 2023", d: "Organized campus-wide innovation challenge" },
    { t: "CiiA India 2024 — 1st Runner Up", d: "Led team to ₹50,000 prize & national recognition" },
    { t: "Maharashtra Startup Conclave", d: "Served as jury, Electronics & Computer Software Export Promotion Council (ESC + STPI)" },
    { t: "Problem Formulation Workshop", d: "Monthly sessions with industry experts" },
    { t: "HoloScout at CiiA Exhibition", d: "Represented SIT's innovation at national stage" },
    { t: "School Outreach — Darshan Academy...", d: "Bringing innovation mindset to K-12 students" }
  ];
  return (
    <section id="epic" className="section-padding container">
      <div className="section-header animate-on-scroll">
        <div className="section-eyebrow">ENTREPRENEURSHIP PROMOTION & INNOVATION CELL</div>
        <div className="section-heading">BUILDING EPIC</div>
      </div>
      <div className="epic-grid animate-on-scroll">
        <div>
          <div className="epic-lead">"SIT Pune's pre-incubator, built to create an ecosystem of innovation and entrepreneurship on campus — and beyond."</div>
          <div className="epic-sub">EPIC is where engineers become entrepreneurs. As Incharge and Chief Mentor, I work with student teams, industry partners, and government bodies to take ideas from concept to market.</div>
        </div>
        <div>
          {activities.map((a, i) => (
            <div key={i} className="epic-item">
              <div className="epic-item-left">
                <div className="epic-accent-line"></div>
                <div className="epic-item-name">{a.t}</div>
              </div>
              <div className="epic-item-desc">{a.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { num: 25, label: "YEARS OF EXPERIENCE", prefix: "", suffix: "+" },
    { num: 116, label: "GOOGLE SCHOLAR CITATIONS", prefix: "", suffix: "+" },
    { num: 21, label: "RESEARCH PUBLICATIONS", prefix: "", suffix: "+" },
    { num: 500, label: "CONNECTIONS ON LINKEDIN", prefix: "", suffix: "+" },
  ];
  const [counts, setCounts] = useState(stats.map(() => 0));
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const duration = 2000;
        const interval = 20;
        const steps = duration / interval;
        const stepVals = stats.map(s => s.num / steps);

        const timer = setInterval(() => {
          start++;
          setCounts(prev => prev.map((p, i) => Math.min(stats[i].num, Math.floor(stepVals[i] * start))));
          if (start >= steps) clearInterval(timer);
        }, interval);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="stats-strip" ref={ref}>
      <div className="stats-grid container animate-on-scroll">
        {stats.map((s, i) => (
          <div key={i} className="stat-block">
            <div className="stat-num">{s.prefix}{counts[i]}{s.suffix}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Workshops() {
  const ws = [
    { type: "DESIGN THINKING WORKSHOP", title: "Problem Formulation Masterclass", aud: "Students & Industry Professionals · SIT Pune", yr: "2023–2024", grad: `linear-gradient(rgba(20, 16, 12, 0.7), rgba(20, 16, 12, 0.8)), url(${wsDesignPic})` },
    { type: "INNOVATION BOOTCAMP", title: "From Idea to Prototype", aud: "Engineering Students · EPIC Cell", yr: "2022–2025", grad: `linear-gradient(rgba(20, 16, 12, 0.7), rgba(20, 16, 12, 0.8)), url(${wsInnovationPic})` },
    { type: "SCHOOL OUTREACH PROGRAM", title: "Entrepreneurship for the Next Generation", aud: "K-12 Students · Darshan Academy & Akshara...", yr: "2024–2025", grad: `linear-gradient(rgba(20, 16, 12, 0.7), rgba(20, 16, 12, 0.8)), url(${wsSchoolPic})` },
  ];
  return (
    <section id="workshops" className="section-padding container">
      <div className="section-header animate-on-scroll">
        <div className="section-eyebrow">WORKSHOPS & TRAINING</div>
        <div className="section-heading-row">
          <div className="section-heading">CONDUCTED SESSIONS</div>
          <div className="section-sublabel" style={{fontSize: "18px"}}>short, impactful sessions · REAL WORLD APPLICATIONS</div>
        </div>
      </div>
      <div className="workshops-grid animate-on-scroll">
        {ws.map((w, i) => (
          <div key={i} className="workshop-card">
            <div className="workshop-band" style={{background: w.grad, backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
            <div className="workshop-content">
              <div className="workshop-type">{w.type}</div>
              <div className="workshop-title">{w.title}</div>
              <div className="workshop-audience">{w.aud}</div>
              <div className="workshop-year">{w.yr}</div>
            </div>
            <div className="workshop-card-overlay">
              <div className="workshop-card-view-btn">VIEW →</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Thoughts() {
  const blogs = [
    { sub: "Apr 2026 · LEADERSHIP", t: '"Engagement comes from the Heart, not the brain." — Why human-centered thinking must lead AI adoption in education' },
    { sub: "2025 · INNOVATION", t: '"Education must be applied, not just acquired." — The gap between engineering classrooms and real-world entrepreneurship' },
    { sub: "2025 · GLOBAL LEARNING", t: 'Selected for International Study Tour 🇪🇺 — What a European academic immersion taught me about India\'s innovation potential' }
  ];
  return (
    <section className="section-padding container">
      <div className="section-header animate-on-scroll">
        <div className="section-eyebrow">THOUGHT LEADERSHIP</div>
        <div className="section-heading-row">
          <div className="section-heading">DESIGN INSIGHTS</div>
          <div className="section-sublabel" style={{fontSize: "18px"}}>ideas on the future of education · SMALL SCALE VISUAL</div>
        </div>
      </div>
      <div className="insights-scroll animate-on-scroll">
        {blogs.map((b, i) => (
          <div key={i} className="insight-card">
            <div className="insight-meta">{b.sub}</div>
            <div className="insight-title">{b.t}</div>
            <a href="https://www.linkedin.com/in/bhavna-ambudkar-2683a919/" target="_blank" rel="noopener noreferrer" className="insight-link">Read →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [btnText, setBtnText] = useState("SEND MESSAGE →");
  const onSubmit = (e) => {
    e.preventDefault();
    setBtnText("SENT ✓");
    setTimeout(() => setBtnText("SEND MESSAGE →"), 2000);
  }
  return (
    <section id="contact" className="section-padding container">
      <div className="section-eyebrow animate-on-scroll">CONTACT & COLLABORATION</div>
      <div className="contact-giant animate-on-scroll">LET'S TALK</div>
      <div className="contact-grid animate-on-scroll">
        <div>
          <div className="contact-copy">Reach out for Design Thinking workshops, research collaborations, entrepreneurship mentorship, consulting, or just a good conversation about innovation and technology.</div>
          <div className="contact-email">bhavna.ambudkar@sitpune.edu.in</div>
          <div className="contact-epic">epic@sitpune.edu.in</div>
          <div className="contact-socials">
            <a href="https://www.linkedin.com/in/bhavna-ambudkar-2683a919/" target="_blank" rel="noopener noreferrer" className="contact-social-link">LINKEDIN ↗</a>
            <a href="https://scholar.google.com/citations?user=s3EygqgAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="contact-social-link">GOOGLE SCHOLAR ↗</a>
            <a href="https://www.researchgate.net/profile/Bhavna-Ambudkar" target="_blank" rel="noopener noreferrer" className="contact-social-link">RESEARCHGATE ↗</a>
            <a href="https://unipune1.academia.edu/BhavnaAmbudkar" target="_blank" rel="noopener noreferrer" className="contact-social-link">ACADEMIA.EDU ↗</a>
          </div>
        </div>
        <div>
          <form className="contact-form" onSubmit={onSubmit}>
            <input className="contact-input" type="text" placeholder="Name" required />
            <input className="contact-input" type="email" placeholder="Email" required />
            <input className="contact-input" type="text" placeholder="Workshop / Research / Consulting / Other" />
            <textarea className="contact-textarea" placeholder="Message" required></textarea>
            <button className="btn-submit" type="submit">{btnText}</button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-text footer-left">© 2026 DR. BHAVNA AMBUDKAR</div>
      <div className="footer-text footer-center">SYMBIOSIS INSTITUTE OF TECHNOLOGY, PUNE · EPIC CELL</div>
      <div className="footer-text footer-right" onClick={() => window.scrollTo(0,0)}>↑ BACK TO TOP</div>
    </footer>
  );
}

export default function Portfolio() {
  const { dotRef, ringRef } = useCursor();
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'light') {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // add classes with stagger by applying increasing delay directly?
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15 });

    const obsElements = document.querySelectorAll('.animate-on-scroll');
    obsElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-wrapper">
      <div id="cursor-dot" ref={dotRef}></div>
      <div id="cursor-ring" ref={ringRef}></div>
      <LoadingScreen />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Marquee />
      <Featured />
      <About />
      <Expertise />
      <Research />
      <Epic />
      <Stats />
      <Workshops />
      <Thoughts />
      <Contact />
      <Footer />
    </div>
  );
}
