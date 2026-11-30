import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Cloud,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  PanelsTopLeft,
  Server,
  Sun,
  Workflow,
  X,
} from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import { contactMailto } from './data';

const skillIcons = {
  code: Code2,
  layout: PanelsTopLeft,
  server: Server,
  database: Database,
  brain: BrainCircuit,
  cloud: Cloud,
  workflow: Workflow,
};

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}

function ResumeButton({ email, resume, compact = false }) {
  const hasResume = Boolean(resume?.available && resume?.url);
  const subject = encodeURIComponent('Request for CV');
  return (
    <a
      className={`ui-button outline${compact ? ' small' : ''}`}
      href={hasResume ? resume.url : `mailto:${email}?subject=${subject}`}
      {...(hasResume ? { download: resume.filename || true } : {})}
      title={hasResume ? 'Download the relevant CV' : 'Request a copy of my CV by email'}
    >
      <Download size={compact ? 14 : 16} />
      {hasResume ? 'Download CV' : 'Request CV'}
    </a>
  );
}

function SocialLinks({ profile, labels = false }) {
  const links = [
    { name: 'GitHub', href: profile.github, Icon: Github },
    ...(profile.linkedin ? [{ name: 'LinkedIn', href: profile.linkedin, Icon: Linkedin }] : []),
    { name: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
  ];

  return (
    <div className={`social-links${labels ? ' labeled' : ''}`}>
      {links.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          title={name}
          {...(name !== 'Email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <Icon size={labels ? 16 : 18} />
          {labels && <span>{name}</span>}
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectVisual kind={project.visual} />
      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.highlights?.length > 0 && (
          <>
          <p className="project-work-label">What I worked on</p>
          <ul className="project-highlights">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
          </>
        )}
        <div className="project-meta">
          {project.type && <span className="project-type">{project.type}</span>}
          {project.status && <span className="project-status"><span className="status-dot" />{project.status}</span>}
        </div>
        <div className="tag-list">
          {project.tech.map((tech) => <span className="tech-tag" key={tech}>{tech}</span>)}
        </div>
        {(project.github || project.live) && (
          <div className="project-links">
            {project.github && <a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={15} />GitHub</a>}
            {project.live && <a className="text-link" href={project.live} target="_blank" rel="noopener noreferrer">Live project <ArrowUpRight size={15} /></a>}
          </div>
        )}
      </div>
    </article>
  );
}

export default function PortfolioPage({ profile }) {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [contactOpened, setContactOpened] = useState(false);

  const themeKey = useMemo(() => `portfolio-theme-${profile.theme}`, [profile.theme]);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    let storedPreference = null;
    try {
      storedPreference = window.localStorage.getItem(themeKey);
    } catch {
      // The page remains usable when browser storage is unavailable.
    }

    const applyTheme = () => {
      const nextDark = storedPreference
        ? storedPreference === 'dark'
        : profile.defaultTheme === 'system' && Boolean(media?.matches);
      setDark(nextDark);
      document.documentElement.classList.toggle('dark', nextDark);
    };

    applyTheme();

    const onSystemThemeChange = (event) => {
      if (storedPreference === null && profile.defaultTheme === 'system') {
        setDark(event.matches);
        document.documentElement.classList.toggle('dark', event.matches);
      }
    };
    media?.addEventListener?.('change', onSystemThemeChange);

    const sections = document.querySelectorAll('main section[id]');
    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            setActive(entry.target.id);
          }
        });
      }, { rootMargin: '-10% 0px -40% 0px', threshold: 0 });
      sections.forEach((section) => observer.observe(section));
    } else {
      sections.forEach((section) => section.classList.add('revealed'));
    }

    document.title = profile.pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', profile.pageDescription);

    return () => {
      media?.removeEventListener?.('change', onSystemThemeChange);
      observer?.disconnect();
    };
  }, [profile, themeKey]);

  function toggleTheme() {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      window.localStorage.setItem(themeKey, nextDark ? 'dark' : 'light');
    } catch {
      // Theme toggle still works for the current page session.
    }
  }

  function submitContact(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const senderEmail = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    if (!name || !senderEmail || !message) return;

    window.location.href = contactMailto(name, senderEmail, message, profile.email);
    setContactOpened(true);
  }

  const experienceSection = (
    <section id="experience" className="section">
      <div className="container experience-layout">
        <SectionHeading number={profile.experienceFirst ? '03' : '04'} title={profile.experienceTitle} subtitle="The roles, teams and technical environments I have worked in." />
        <div className="timeline">
          {profile.experience.map((job) => (
            <article className="timeline-item" key={`${job.company}-${job.role}`}>
              <span className="timeline-dot" />
              <div className="job-top"><h3>{job.role}</h3><span>{job.dates}</span></div>
              <p className="job-company">{job.company}</p>
              <p className="job-description">{job.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  const projectsSection = (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading number={profile.experienceFirst ? '04' : '03'} title={profile.projectsTitle} subtitle={profile.projectsSubtitle || "Selected projects and practical technical work."} />
        <p className="project-visual-note">Project visuals are custom technical overviews of the documented systems and workflows, rather than screenshots of application interfaces.</p>
        <div className="projects-grid">
          {profile.projects.map((project) => <ProjectCard project={project} key={project.title} />)}
        </div>
      </div>
    </section>
  );

  return (
    <div className={`portfolio-theme theme-${profile.theme}`}>
      <a href="#main" className="skip-link">Skip to content</a>

      <header className="site-header">
        <div className="header-inner">
          <a href="/" className="wordmark" aria-label="Kalindu home">{profile.shortName}<span className="wordmark-slash">/</span></a>
          <nav aria-label="Main navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`}>
            {profile.nav.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={active === item.toLowerCase() ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="header-resume"><ResumeButton email={profile.email} resume={profile.resume} compact /></div>
            <button
              className="icon-button"
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={dark ? 'Light theme' : 'Dark theme'}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="icon-button menu-toggle"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero container revealed">
          <div className="hero-eyebrow"><span className="accent-line" />{profile.role}</div>
          <h1>Kalindu Kaushan<br /><span>Gunawardane.</span></h1>
          <p className="hero-role">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-buttons">
            <a className="ui-button primary" href={profile.primaryAction.href}>{profile.primaryAction.label}<ArrowUpRight size={16} /></a>
            <ResumeButton email={profile.email} resume={profile.resume} />
          </div>
          <div className="hero-bottom">
            <SocialLinks profile={profile} />
            <span className="location"><MapPin size={14} />{profile.location}</span>
          </div>
          <a href="#about" className="scroll-link" aria-label="Scroll to About"><ArrowDown size={16} /><span>A little about me</span></a>
          <span className="hero-index" aria-hidden="true">PORTFOLIO / 2026</span>
        </section>

        <section id="about" className="section">
          <div className="container about-layout">
            <SectionHeading number="01" title={profile.aboutTitle} />
            <div className="about-content">
              {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="facts-row">
                <span><MapPin size={16} />Colombo, Sri Lanka</span>
                <span><GraduationCap size={18} />BSc (Hons) IT · SLIIT</span>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <SectionHeading number="02" title={profile.skillsTitle} subtitle={profile.skillsSubtitle} />
            <div className="skills-grid">
              {profile.skills.map((skill) => {
                const Icon = skillIcons[skill.icon] || Code2;
                return (
                  <article className="skill-card" key={skill.title}>
                    <div className="skill-title"><Icon size={19} strokeWidth={1.5} /><h3>{skill.title}</h3></div>
                    <div className="tag-list">
                      {skill.items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {profile.experienceFirst ? <>{experienceSection}{projectsSection}</> : <>{projectsSection}{experienceSection}</>}

        <section id="education" className="section">
          <div className="container">
            <SectionHeading number="05" title={profile.educationTitle} />
            <div className="education-layout">
              <div className="education-degree">
                <GraduationCap size={28} strokeWidth={1.5} />
                <div>
                  <span className="project-category">{profile.education.dates}</span>
                  <h3>{profile.education.degree}</h3>
                  <p>{profile.education.institution}</p>
                  <span className="award"><GraduationCap size={14} />{profile.education.award}</span>
                </div>
              </div>
              <div className="certifications">
                {profile.certifications.map((certification) => (
                  <div key={certification}><Check size={16} /><span>{certification}</span><time>{profile.certificationYear}</time></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-layout">
            <div>
              <div className="hero-eyebrow"><span className="accent-line" />GET IN TOUCH</div>
              <h2>{profile.contactTitle}</h2>
              <p>{profile.contactDescription}</p>
              <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={18} /></a>
              <SocialLinks profile={profile} labels />
            </div>

            <form onSubmit={submitContact} className="contact-form">
              <div className="form-row">
                <label htmlFor="contact-name">Name<input id="contact-name" name="name" placeholder="Your name" autoComplete="name" required /></label>
                <label htmlFor="contact-email">Email<input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
              </div>
              <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" placeholder="Tell me what you have in mind…" rows="5" required /></label>
              <button className="ui-button primary" type="submit">Send message <ArrowRight size={16} /></button>
              <p className="form-note" aria-live="polite">
                {contactOpened
                  ? 'Your email application should open with a prefilled message. Review it and send it from there.'
                  : 'This form opens your email application with the message details filled in.'}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="container site-footer-wrap">
        <div className="site-footer">
          <p>© 2026 Kalindu Kaushan Gunawardane</p>
          <a href="#">Back to top <ArrowUpRight size={14} /></a>
        </div>
        <div className="portfolio-variants" aria-label="Other portfolio views">
          <span>Portfolio views</span>
          <a href="/">Developer</a>
          <a href="/it-support">IT Support</a>
          <a href="/data-analyst">Data & ML</a>
          <a href="/it-audit">IT Audit & Risk</a>
        </div>
      </footer>
    </div>
  );
}
