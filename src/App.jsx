import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  Briefcase, 
  Code2, 
  FileText, 
  Globe, 
  Layers, 
  Linkedin, 
  Mail, 
  MapPin, 
  Terminal, 
  TrendingUp 
} from 'lucide-react';
import './styles.css';

const skills = [
  "Business Analysis", "FSD Documentation", "System Integration Testing", "User Acceptance Testing", 
  "Banking Systems", "Treasury Products", "FX ODA", "Market Linked Deposits", "Order Management Systems",
  "Jira", "Postman", "SoapUI", "Process Mapping"
];

const projects = [
  {
    title: "Market Linked Deposit",
    subtitle: "End-to-End Banking System",
    description: "Designed the full lifecycle including product setup, simulation, and reporting. Validated complex financial calculations.",
    tags: ["Treasury", "FSD", "UAT"],
    icon: <TrendingUp size={40} strokeWidth={1} />,
    size: "col-span-8"
  },
  {
    title: "FX Online Dealing",
    subtitle: "Workflow Automation",
    description: "Optimized FX dealing workflows, handling cut-off times and automating notifications for operational efficiency.",
    tags: ["Automation", "FX", "Workflow"],
    icon: <Globe size={40} strokeWidth={1} />,
    size: "col-span-4"
  },
  {
    title: "Mutual Fund OMS",
    subtitle: "Investment Platform",
    description: "Mapped front-to-back office processes for mutual funds and bonds. Managed integration testing with core banking.",
    tags: ["Investment", "OMS", "Integration"],
    icon: <Layers size={40} strokeWidth={1} />,
    size: "col-span-6"
  },
  {
    title: "System Integration",
    subtitle: "Technical Bridge",
    description: "Acting as the key translator between business stakeholders and technical development teams.",
    tags: ["Bridge", "Communication"],
    icon: <Code2 size={40} strokeWidth={1} />,
    size: "col-span-6"
  }
];

function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'profile', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 300;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <div className="noise-overlay" />
      
      {/* Background Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {/* Floating Dock Navigation */}
      <nav className="dock-nav">
        <a href="#home" className={`dock-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a>
        <a href="#profile" className={`dock-link ${activeSection === 'profile' ? 'active' : ''}`}>Profile</a>
        <a href="#projects" className={`dock-link ${activeSection === 'projects' ? 'active' : ''}`}>Work</a>
        <a href="#contact" className={`dock-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
      </nav>

      <main className="wrapper">
        {/* Hero Section */}
        <section id="home" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '100px' }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p style={{ color: 'var(--accent-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Business Analyst & Consultant
            </p>
            <h1 className="display-text">
              Building Financial<br />
              <span style={{ color: 'var(--text-muted)' }}>Systems for the Future.</span>
            </h1>
            <p style={{ maxWidth: '600px', marginTop: '2rem', fontSize: '1.2rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
              Specializing in Banking Technology, Treasury Products, and System Implementation. 
              Bridging the gap between complex business requirements and robust technical solutions.
            </p>
            
            <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem' }}>
              <a href="#projects" className="btn-modern">View Selected Work</a>
            </div>
          </motion.div>
        </section>

        {/* Marquee Skills */}
        <div className="marquee-container" style={{ margin: '4rem 0' }}>
          <div className="marquee-content">
            {[...skills, ...skills].map((skill, i) => (
              <span key={i} className={`skill-item ${i % 2 === 0 ? 'highlight' : ''}`}>
                {i % 2 === 0 && <Terminal size={18} />} {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Profile Section */}
        <section id="profile" style={{ padding: '6rem 0' }}>
          <div className="section-title">
            <Briefcase size={32} color="var(--accent-gold)" />
            <h2>The Architect of Requirements</h2>
          </div>
          
          <div className="bento-grid">
            <div className="bento-item col-span-12">
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>From Concept to Code</h3>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '800px' }}>
                With deep expertise in FX Online Dealing Accounts (ODA), Market Linked Deposits (MLD), and Order Management Systems (OMS), 
                I translate intricate financial needs into clear, actionable Functional Specification Documents (FSD).
                I ensure that what is built is exactly what the business needs, validating every step through rigorous SIT and UAT.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Bento Grid */}
        <section id="projects" style={{ padding: '6rem 0' }}>
          <div className="section-title">
            <Layers size={32} color="var(--accent-gold)" />
            <h2>Selected Works</h2>
          </div>

          <div className="bento-grid">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                className={`bento-item ${project.size}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="card-decoration">
                  {project.icon}
                </div>
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '2rem' }}>
                    <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                      {project.icon}
                    </div>
                    <ArrowRight size={20} color="var(--accent-gold)" style={{ opacity: 0.7 }} />
                  </div>
                  
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                  <p style={{ color: 'var(--accent-gold)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                    {project.subtitle}
                  </p>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    {project.description}
                  </p>
                  
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {project.tags.map(tag => (
                      <span key={tag} style={{ 
                        fontSize: '0.75rem', 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '99px', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: 'var(--text-muted)'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{ padding: '6rem 0', paddingBottom: '10rem' }}>
          <div className="bento-grid">
            <div className="bento-item col-span-6">
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Let's Build the Future</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
                Open for consulting and full-time opportunities in Banking & FinTech.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <a href="mailto:emuhammadmaulfi@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-primary)', fontSize: '1.2rem' }}>
                  <div style={{ padding: '1rem', background: 'var(--bg-card-hover)', borderRadius: '50%' }}>
                    <Mail size={24} color="var(--accent-gold)" />
                  </div>
                  emuhammadmaulfi@gmail.com
                </a>
                
                <a href="https://www.linkedin.com/in/ersyal-muhammad" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-primary)', fontSize: '1.2rem' }}>
                  <div style={{ padding: '1rem', background: 'var(--bg-card-hover)', borderRadius: '50%' }}>
                    <Linkedin size={24} color="var(--accent-gold)" />
                  </div>
                  linkedin.com/in/ersyal-muhammad
                </a>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)', fontSize: '1.2rem' }}>
                  <div style={{ padding: '1rem', background: 'var(--bg-card-hover)', borderRadius: '50%' }}>
                    <MapPin size={24} color="var(--accent-gold)" />
                  </div>
                  Bogor, Indonesia
                </div>
              </div>
            </div>

            <div className="bento-item col-span-6" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-card-hover)' }}>
              <div style={{ textAlign: 'center' }}>
                <FileText size={64} color="var(--accent-gold)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
                <h3 style={{ marginBottom: '1rem' }}>Need a detailed CV?</h3>
                <button className="btn-modern">Download Resume</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
