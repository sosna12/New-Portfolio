import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import './App.css'
import './components/InteractiveBackground.css'
import Experience from './components/Experience'
import OpenToWork from './components/OpenToWork'
import CustomCursor from './components/CustomCursor'
import InteractiveBackground from './components/InteractiveBackground'
import TiltCard from './components/TiltCard'
import ScrollReveal from './components/ScrollReveal'
import {
  contactDetails,
  education,
  navLinks,
  personalInfo,
  projects,
  services,
  skillGroups,
  socialLinks,
} from './data/portfolioData'

const rotatingWords = [
  'Software Engineering Student',
  'Full-Stack Developer',
  'Problem Solver',
  'Creative Developer',
]

const skillIcons = {
  'C++': { label: 'C++', color: '#659ad2' },
  Java: { label: 'J', color: '#ed8b00' },
  Python: { label: 'Py', color: '#3776ab' },
  PHP: { label: 'php', color: '#777bb4' },
  'C#': { label: 'C#', color: '#9b4f96' },
  HTML: { label: '5', color: '#e34f26' },
  CSS: { label: '3', color: '#1572b6' },
  JavaScript: { label: 'JS', color: '#f7df1e' },
  Bootstrap: { label: 'B', color: '#7952b3' },
  Django: { label: 'Dj', color: '#44b78b' },
  Flask: { label: 'Fl', color: '#d9e2ec' },
  React: { label: 'R', color: '#61dafb' },
  'Java Servlets': { label: 'J', color: '#ed8b00' },
  JSP: { label: 'JSP', color: '#ed8b00' },
  MySQL: { label: 'SQL', color: '#4479a1' },
  Git: { label: 'Git', color: '#f05032' },
  GitHub: { label: 'GH', color: '#d9e2ec' },
  'VS Code': { label: 'VS', color: '#007acc' },
  'Apache NetBeans': { label: 'NB', color: '#a72145' },
  'UI/UX fundamentals': { label: 'UI', color: '#a78bfa' },
  'Graphic design': { label: 'GD', color: '#ec4899' },
  'Next.js 16': { label: 'N', color: '#000000' },
  TypeScript: { label: 'TS', color: '#3178c6' },
  'Tailwind CSS': { label: 'TW', color: '#06b6d4' },
  'shadcn/ui': { label: 'UI', color: '#000000' },
  'Lucide React': { label: 'L', color: '#3b82f6' },
  'Node.js 24': { label: 'N', color: '#339933' },
  NestJS: { label: 'N', color: '#ea2845' },
  'REST API': { label: 'API', color: '#000000' },
  Zod: { label: 'Z', color: '#3e66b4' },
  'Drizzle ORM': { label: 'D', color: '#000000' },
  Valkey: { label: 'V', color: '#00a86b' },
  'SeaweedFS': { label: 'S', color: '#2563eb' },
  'Keycloak 26': { label: 'K', color: '#2a8be6' },
  'Auth.js / NextAuth.js': { label: 'A', color: '#000000' },
  JWT: { label: 'JWT', color: '#f0b90b' },
  'Role-Based Access Control': { label: 'RBAC', color: '#8b5cf6' },
  'Multi-tenant Architecture': { label: 'MT', color: '#6366f1' },
  Docker: { label: 'D', color: '#2496ed' },
  'Docker Compose': { label: 'DC', color: '#2496ed' },
  pnpm: { label: 'p', color: '#f6922e' },
  Turborepo: { label: 'T', color: '#000000' },
  Playwright: { label: 'P', color: '#2292d4' },
  ESLint: { label: 'E', color: '#4b32c3' },
  Jira: { label: 'J', color: '#0052cc' },
  'Scrum / Agile': { label: 'S', color: '#06b6d4' },
}

function GithubIcon({ size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.123-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6.006 0c2.29-1.552 3.296-1.23 3.296-1.23.653 1.653.242 2.874.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.626-5.48 5.92.43.372.814 1.103.814 2.222 0 1.605-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17.5 1.452A16.2 16.2 0 0 0 12 0 16.2 16.2 0 0 0 6.5 1.452c-4.168 2.124-5.567 7.362-2.6 12.298 1.491 2.47 4.137 4.406 7.3 5.39 1.485.462 2.989.702 4.492.702 3.177 0 6.045-1.952 6.948-4.958 1.292-4.06-.56-8.295-4.698-11.73M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12c0-1.435.274-2.795.76-4a6.96 6.96 0 0 1-.37-2.597c-.001-.192-.026-.384-.048-.576a3 3 0 0 1-.132-.738c-.04-.252-.044-.416-.04-.416l.04-.004c.064-1.172 1.052-2.072 2.032-2.072q.324 0 .62.072c1.176.276 2.448 1.004 3.364 2.076.488.572.892 1.256 1.112 2.024l-.024.012c-.412.2-.864.44-1.344.808-1.484 1.14-2.228 2.404-2.228 3.884 0 .636.188 1.248.516 1.8a3.9 3.9 0 0 0 1.224 1.528c.316.34.704.612 1.14.816l-.164-.02c-1.796-.248-3.576-.716-5.184-1.272a9 9 0 0 1-1.168-.436c-.452-.2-.856-.428-1.26-.656-.56-.312-1.052-.588-1.364-.856-.352-.3-.48-.64-.48-1.004 0-.364.128-.716.352-1.04a12 12 0 0 1 .94-1.468c.384-.52.828-1.004 1.328-1.452a11.4 11.4 0 0 1 1.852-1.72c.412-.328.852-.612 1.316-.864a8 8 0 0 1 1.14-.512c.424-.152.86-.276 1.308-.388a20 20 0 0 1 1.4-.268c.516-.068 1.048-.1 1.58-.1.528 0 1.06.032 1.588.104a22 22 0 0 1 1.308.388c.368.148.712.32 1.052.512a13 13 0 0 1 1.84 1.716c.5.448.944.932 1.328 1.452.224.324.352.676.352 1.04 0 .364-.128.704-.48 1.004-.312.268-.804.544-1.364.856-.404.228-.808.456-1.26.656a9 9 0 0 1-1.168.436c-1.608.556-3.388 1.024-5.184 1.272l-.164.02c.436-.204.824-.476 1.14-.816a3.9 3.9 0 0 0 1.224-1.528c.328-.552.516-1.164.516-1.8 0-1.48-.744-2.744-2.228-3.884-.48-.368-.932-.608-1.344-.808l-.024-.012c.22-.768.624-1.452 1.112-2.024.916-1.072 2.188-1.8 3.364-2.076q.296-.072.62-.072c.98 0 1.968.9 2.032 2.072l.04.004c-.004 0-.004.164-.04.416-.048.3-.132.6-.132.738a24 24 0 0 1-.048.576c-.004.08-.012.16-.012.24 0 .492-.028.98-.076 1.464a6.96 6.96 0 0 1-.37 2.597C3.274 14.795 3 16.155 3 17.523c0 2.477 1.025 4.753 2.842 6.452C7.675 26.129 9.803 27 12 27c5.523 0 10-4.477 10-10s-4.477-10-10-10" />
    </svg>
  )
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.071 3.252.148 4.771 1.691 4.919 4.919.06 1.265.072 2.646.072 4.85s-.012 3.584-.071 4.85c-.148 3.252-1.691 4.771-4.919 4.919-1.265.06-2.646.072-4.85.072s-3.584-.012-4.85-.071-3.252-1.691-4.919-4.919c-.06-1.265-.072-2.646-.072-4.85s.012-3.584.071-4.85c.148-3.252 1.691-4.771 4.919-4.919 1.265-.06 2.646-.072 4.85-.072m0-2.163c-3.259 0-4.852.072-5.699.543-.843.47-2.091 1.12-3.143 2.171C1.399 3.807.749 5.055.279 6.309c-.52 1.359-.789 2.89-.707 4.363.073 1.333.512 2.634 1.364 3.597.725.818 1.68 1.464 2.807 1.931q.278.114.567.223c1.219.456 2.502.687 3.826.687 1.352 0 2.66-.246 3.875-.712.837-.324 1.461-.742 1.931-1.467.721-1.074 1.113-2.322 1.23-3.607.075-.783.112-1.581.112-2.382s-.037-1.599-.112-2.382c-.117-1.285-.509-2.533-1.23-3.607-.47-.725-1.094-1.143-1.931-1.467-1.215-.466-2.522-.712-3.875-.712-1.324 0-2.606.231-3.826.687a9 9 0 0 0-.567-.223c-1.127-.467-2.082-1.113-2.807-1.931-.852-.963-1.291-2.264-1.364-3.597-.082-1.473.187-3.004.707-4.363.47-1.254 1.12-2.502 2.07-3.356 1.052-.964 2.3-.15 3.143-2.171C7.148 2.235 8.741 2.163 12 2.163m0-1.414C5.363.749 2.163 3.948 2.163 7.671S5.363 14.592 12 14.592 21.837 11.394 21.837 7.671 18.637.749 12 .749m0 7.16c-2.668 0-5.066 1.464-5.066 4.599s2.398 4.599 5.066 4.599 5.066-1.464 5.066-4.599S14.668 9.909 12 9.909" />
    </svg>
  )
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  )
}

function SkillCard({ title, icon: Icon, items }) {
  return (
    <div className="skill-card">
      <TiltCard className="skill-card-content">
        <div className="skill-card-header">
          <div className="skill-icon-wrap">
            <Icon size={18} />
          </div>
          <h3>{title}</h3>
          <span className="skill-count">{items.length}</span>
        </div>
        <div className="skill-items" aria-label={`${title} skills`}>
          {items.map((item) => {
            const techName = typeof item === 'string' ? item : item.name
            const techDesc = typeof item === 'string' ? '' : item.description
            const iconInfo = skillIcons[techName] ?? {}
            return (
              <div
                key={techName}
                className="skill-item"
              >
                <span
                  className="skill-tag-icon"
                  style={{ '--skill-icon-color': iconInfo.color ?? '#8ab4f8' }}
                  aria-hidden="true"
                >
                  {iconInfo.label ?? techName.slice(0, 2)}
                </span>
                <span className="skill-item-name">{techName}</span>
                {techDesc && <span className="skill-item-desc">{techDesc}</span>}
              </div>
            )
          })}
        </div>
      </TiltCard>
    </div>
  )
}

function ProjectCard({ project }) {
  const hasDemo = Boolean(project.demo && project.demo !== '#')
  const hasSource = Boolean(project.source && project.source !== '#')

  return (
    <article className="project-card">
      <TiltCard className="project-card-content">
        <div className="project-image-wrap">
        <img src={project.image} alt={`${project.title} project preview`} />
      </div>
      <div className="project-body">
        <div className="project-header-row">
          <h3>{project.title}</h3>
          <span className="project-chip">Case Study</span>
        </div>
        <p className="project-problem">
          <strong>Problem solved:</strong> {project.problem}
        </p>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>
              <CheckCircle2 size={15} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <div className="tech-stack">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          <a
            href={hasDemo ? project.demo : '#'}
            className={`btn btn-primary btn-small ${!hasDemo ? 'disabled-link' : ''}`}
            target={hasDemo ? '_blank' : undefined}
            rel={hasDemo ? 'noreferrer' : undefined}
            aria-disabled={!hasDemo}
            onClick={(event) => {
              if (!hasDemo) {
                event.preventDefault()
              }
            }}
          >
            Live Demo
            <ExternalLink size={14} />
          </a>
          <a
            href={hasSource ? project.source : '#'}
            className={`btn btn-outline-light btn-small ${!hasSource ? 'disabled-link' : ''}`}
            target={hasSource ? '_blank' : undefined}
            rel={hasSource ? 'noreferrer' : undefined}
            aria-disabled={!hasSource}
            onClick={(event) => {
              if (!hasSource) {
                event.preventDefault()
              }
            }}
          >
            Source Code
          </a>
        </div>
      </div>
      </TiltCard>
    </article>
  )
}

function ServiceCard({ service }) {
  const Icon = service.icon

  return (
    <div className="service-card">
      <TiltCard className="service-card-content">
        <div className="service-icon">
        <Icon size={22} />
      </div>
      <h3>{service.title}</h3>
        <p>{service.description}</p>
      </TiltCard>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeWord, setActiveWord] = useState(0)
  const [typedWord, setTypedWord] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [theme, setTheme] = useState('dark')
  const statusTimerRef = useRef(null)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const initialTheme = stored || 'dark'
    setTheme(initialTheme)
    document.documentElement.setAttribute('data-theme', initialTheme)
  }, [])

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) {
        window.clearTimeout(statusTimerRef.current)
      }
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  }

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      setTypedWord(rotatingWords[0])
      return undefined
    }

    const word = rotatingWords[activeWord]
    let delay = isDeleting ? 42 : 82
    let timer

    if (!isDeleting && typedWord === word) {
      delay = 1500
      timer = window.setTimeout(() => setIsDeleting(true), delay)
    } else if (isDeleting && typedWord === '') {
      delay = 250
      timer = window.setTimeout(() => {
        setActiveWord((previous) => (previous + 1) % rotatingWords.length)
        setIsDeleting(false)
      }, delay)
    } else {
      timer = window.setTimeout(() => {
        setTypedWord(
          isDeleting ? word.slice(0, typedWord.length - 1) : word.slice(0, typedWord.length + 1),
        )
      }, delay)
    }

    return () => window.clearTimeout(timer)
  }, [activeWord, isDeleting, typedWord])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  const validateForm = () => {
    const nextErrors = {}

    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please use a valid email address.'
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please add a subject.'
    }

    if (!formData.message.trim() || formData.message.trim().length < 15) {
      nextErrors.message = 'Message should be at least 15 characters long.'
    }

    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('Please fix the highlighted fields before sending your message.')
      return
    }

    setIsSubmitting(true)
    setStatus('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const responseText = await response.text()
      let result = {}

      if (responseText) {
        try {
          result = JSON.parse(responseText)
        } catch {
          throw new Error(
            'The server returned an unexpected response. Make sure the backend is running with `npm run server`.',
          )
        }
      }

      if (!response.ok) {
        throw new Error(
          result.error ||
            `Unable to send your message (server error ${response.status}).`,
        )
      }

      if (!result.message) {
        throw new Error(
          'The server did not confirm delivery. Make sure the backend is running with `npm run server`.',
        )
      }

      setStatusType('success')
      setStatus('Message sent successfully! I\'ll get back to you soon.')
      setFormData({ name: '', email: '', subject: '', message: '' })

      if (statusTimerRef.current) {
        window.clearTimeout(statusTimerRef.current)
      }
      statusTimerRef.current = window.setTimeout(() => {
        setStatus('')
        setStatusType('')
      }, 5000)
    } catch (error) {
      setStatusType('error')
      setStatus(
        error instanceof TypeError
          ? 'Could not connect to the server. Please try again later or email me directly.'
          : error.message,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialButtons = [
    { href: socialLinks.github, label: 'GitHub', icon: GithubIcon },
    { href: socialLinks.linkedin, label: 'LinkedIn', icon: LinkedinIcon },
    { href: socialLinks.instagram, label: 'Instagram', icon: InstagramIcon },
    { href: `https://wa.me/${contactDetails.phone}`, label: 'WhatsApp', icon: WhatsAppIcon },
  ]

  return (
    <div className="app-shell">
      <InteractiveBackground />
      <CustomCursor />
      <header className="topbar">
        <nav className="navbar container" aria-label="Main navigation">
          <a href="#home" className="brand" aria-label="Sosna Adugna home">
            <img
              src={`${import.meta.env.BASE_URL}images/me-logo.png`}
              alt="Sosna Adugna logo"
              className="brand-logo"
            />
            <span className="brand-name">Sosna Adugna</span>
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-primary nav-cta">
              Let&apos;s Talk
            </a>
          </div>
          <button
            type="button"
            className="theme-toggle"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <ScrollReveal delay={100}>
            <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow light">
                <Sparkles size={15} />
                Student developer building practical digital products
              </p>
              <h1>
                Hi, I&apos;m <span className="text-gradient">Sosna Adugna.</span>
              </h1>
              <div className="rotating-row">
                <span className="rotating-prefix">I am a</span>
                <span className="visually-hidden">Software Engineering Student</span>
                <span className="rotating-word" aria-hidden="true">
                  {typedWord}
                  <span className="typing-cursor" />
                </span>
              </div>
              <p className="lead">{personalInfo.summary}</p>

              <div className="cta-row">
                <a href="#projects" className="btn btn-primary btn-large">
                  Explore My Projects
                  <ArrowRight size={18} />
                </a>
                <a href="#contact" className="btn btn-outline-light btn-large">
                  Contact Me
                </a>
              </div>

              <div className="social-links" aria-label="Social media links">
                {socialButtons.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={label}
                    className="social-link"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-visual" aria-label="Profile photo">
              <div className="orb orb-one" aria-hidden="true" />
              <div className="orb orb-two" aria-hidden="true" />
              <div className="portrait-card">
                <img src={`${import.meta.env.BASE_URL}images/sosna-portrait.png`} alt="Sosna Adugna" />
              </div>
              <div className="floating-badge">
                <MapPin size={14} />
                Ethiopia
              </div>
            </div>
          </div>
          </ScrollReveal>
        </section>

        <section id="about" className="section about-section">
          <ScrollReveal delay={200}>
            <div className="container">
            <div className="about-column">
              <SectionTitle
                eyebrow="About Me"
                title="Curious, practical, always learning."
                subtitle="Software Engineering student focused on creating useful digital experiences."
              />
              <div className="about-copy">
                <p>{personalInfo.about}</p>
                <p>{personalInfo.promise}</p>
              </div>
              <div className="info-panel">
                <div className="info-card">
                  <span className="info-label">Location</span>
                  <strong>{personalInfo.location}</strong>
                </div>
                <div className="info-card">
                  <span className="info-label">Career Goal</span>
                  <strong>{personalInfo.objective}</strong>
                </div>
              </div>
              <a href={`${import.meta.env.BASE_URL}cv/Sosna-Adugna-CV.pdf`} className="btn btn-primary btn-large" download>
                <Download size={18} />
                Download CV
              </a>
            </div>
          </div>
          </ScrollReveal>
        </section>

        <section id="skills" className="section skills-section muted-section">
          <ScrollReveal delay={300}>
            <div className="container">
            <div className="skills-column">
              <SectionTitle
                eyebrow="Technical Skills"
                title="Tools I’m learning and building with."
                subtitle="Strong fundamentals, user-centered design, and practical software delivery."
              />
              <div className="skill-grid">
                {skillGroups.map((group) => (
                  <SkillCard key={group.title} title={group.title} icon={group.icon} items={group.items} />
                ))}
              </div>
            </div>
          </div>
          </ScrollReveal>
        </section>

        <section id="projects" className="section">
          <ScrollReveal delay={400}>
            <div className="container">
            <SectionTitle
              eyebrow="Projects"
              title="Featured work and product thinking."
              subtitle="Selected projects that reflect my interest in useful digital experiences and problem solving."
            />

            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
          </ScrollReveal>
        </section>

        <section id="services" className="section muted-section">
          <ScrollReveal delay={500}>
            <div className="container">
            <SectionTitle
              eyebrow="What I Can Do"
              title="Practical services I can offer at my current level."
              subtitle="I focus on useful, readable, and responsive digital solutions with a strong learning mindset."
            />

            <div className="service-grid">
              {services.map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>
          </div>
          </ScrollReveal>
        </section>

        <section id="education" className="section">
          <ScrollReveal delay={600}>
            <div className="container">
            <SectionTitle
              eyebrow="Education"
              title="Software Engineering studies and academic path."
              subtitle="Current academic focus and learning direction."
            />

            <div className="education-card">
              <div className="education-badge">
                <GraduationCap size={28} />
              </div>
              <div className="education-text">
                <h3>{education.degree}</h3>
                <p className="uni-name">{education.university}</p>
                <p>{education.status}</p>
                <p>{education.expectedGraduation}</p>
                <p>{education.note}</p>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </section>

        <Experience />

        <section id="contact" className="section contact-section">
          <ScrollReveal delay={700}>
            <div className="container">
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-5">
                <div className="contact-panel">
                  <SectionTitle
                    eyebrow="Contact"
                    title="Let’s build something meaningful."
                    subtitle="I’m open to internship opportunities, collaborations, and freelance work."
                  />
                  <div className="contact-list">
                    <a href="https://wa.me/251962541317" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                      <WhatsAppIcon size={16} />
                      <span>WhatsApp: +251962541317</span>
                    </a>
                    <a href="https://t.me/ANsos1221" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                      <Send size={16} />
                      <span>Telegram: @ANsos1221</span>
                    </a>
                    <a href="tel:+251962541317" aria-label="Phone">
                      <Phone size={16} />
                      <span>Phone: +251962541317</span>
                    </a>
                    <a href="https://www.instagram.com/sosnaadu/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <InstagramIcon size={16} />
                      <span>Instagram: sosnaadu</span>
                    </a>
                    <a href="https://www.linkedin.com/in/sosna-adugna/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <LinkedinIcon size={16} />
                      <span>LinkedIn: sosna-adugna</span>
                    </a>
                    <a href="mailto:sosadu3@gmail.com" aria-label="Email">
                      <Mail size={16} />
                      <span>Email: sosadu3@gmail.com</span>
                    </a>
                    <div className="contact-line">
                      <MapPin size={16} />
                      <span>{contactDetails.location}</span>
                    </div>
                    <div className="contact-line">
                      <CheckCircle2 size={16} />
                      <span>{contactDetails.availability}</span>
                    </div>
                  </div>
                  <div className="mini-socials">
                    <a href={"https://github.com/sosna12"} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                      <GithubIcon />
                    </a>
                    <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                      <LinkedinIcon />
                    </a>
                    <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram profile">
                      <InstagramIcon />
                    </a>
                    <a href={`https://wa.me/${contactDetails.phone}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                      <WhatsAppIcon />
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name">Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'error' : ''}
                        placeholder="Your name"
                      />
                      {errors.name ? <small className="field-error">{errors.name}</small> : null}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="email">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'error' : ''}
                        placeholder="you@example.com"
                      />
                      {errors.email ? <small className="field-error">{errors.email}</small> : null}
                    </div>

                    <div className="col-12">
                      <label htmlFor="subject">Subject</label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        className={errors.subject ? 'error' : ''}
                        placeholder="Project inquiry or internship opportunity"
                      />
                      {errors.subject ? <small className="field-error">{errors.subject}</small> : null}
                    </div>

                    <div className="col-12">
                      <label htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className={errors.message ? 'error' : ''}
                        rows="6"
                        placeholder="Tell me about your project, team, or opportunity..."
                      />
                      {errors.message ? <small className="field-error">{errors.message}</small> : null}
                    </div>
                  </div>

                  <div className="form-actions">
                    <button
                      type="submit"
                      className="btn btn-primary btn-large"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      <ArrowRight size={18} />
                    </button>
                  </div>

                  {status ? (
                    <p className="form-status" aria-live="polite">
                      {status}
                    </p>
                  ) : null}
                </form>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <a href="#home" className="brand footer-brand">
              <img
                src={`${import.meta.env.BASE_URL}images/me-logo.png`}
                alt="Sosna Adugna logo"
                className="brand-logo"
              />
              <span className="brand-name">Sosna Adugna</span>
            </a>
            <p className="footer-tagline">Software Engineering Student · Aspiring Full-Stack Developer</p>
          </div>

          <div className="footer-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="footer-socials">
            <a href={"https://github.com/sosna12"} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon size={18} />
            </a>
            <a href={contactDetails.email} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="footer-base">
          <div className="container footer-base-inner">
            <span>© {new Date().getFullYear()} Sosna Adugna Aya</span>
            <a href="#home" className="back-to-top">
              Back to Top
            </a>
          </div>
        </div>
      </footer>
      <OpenToWork />
    </div>
  )
}

export default App
