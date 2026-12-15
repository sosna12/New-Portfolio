import { useState } from 'react'
import {
  BriefcaseBusiness,
  Code2,
  MapPin,
  ExternalLink,
  Award,
  BookOpen,
  X,
} from 'lucide-react'
import { experienceData } from '../data/experienceData'

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  )
}

function TechTag({ tech }) {
  return (
    <span key={tech} className="skill-tag">
      {tech}
    </span>
  )
}

function TimelineEntry({ entry }) {
  return (
    <article className="timeline-entry">
      <div className="timeline-marker">
        <BriefcaseBusiness size={18} />
      </div>
      <div className="timeline-content">
        <div className="timeline-header">
          <h3>{entry.organization}</h3>
          <span className="timeline-period">{entry.period}</span>
        </div>
        <h4 className="timeline-title">{entry.title}</h4>
        <p className="timeline-location">
          <MapPin size={14} />
          <span>{entry.location}</span>
        </p>
        <p className="timeline-description">{entry.description}</p>
        <div className="timeline-section">
          <h5>Responsibilities</h5>
          <ul className="responsibility-list">
            {entry.responsibilities.map((responsibility, index) => (
              <li key={index}>{responsibility}</li>
            ))}
          </ul>
        </div>
        <div className="timeline-section">
          <h5>Technologies &amp; Tools</h5>
          <div className="tech-tags">
            {entry.technologies.map((tech) => (
              <TechTag key={tech} tech={tech} />
            ))}
          </div>
        </div>
        <div className="timeline-section">
          <h5>Skills Gained</h5>
          <div className="tech-tags">
            {entry.skillsGained.map((skill) => (
              <TechTag key={skill} tech={skill} />
            ))}
          </div>
        </div>
        {entry.projects && entry.projects.length > 0 && (
          <div className="timeline-section">
            <h5>Related Projects</h5>
            <ul className="project-links-list">
              {entry.projects.map((project) => (
                <li key={project.name}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    {project.name}
                    <ExternalLink size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  )
}

function LearningCard({ item }) {
  const hasCertificates = item.certificates && item.certificates.length > 0

  return (
    <article className="learning-card">
      <div className="learning-header">
        <div className="learning-icon">
          <BookOpen size={20} />
        </div>
        <div className="learning-meta">
          <span className="learning-provider">{item.provider}</span>
          <span className="learning-status">{item.status}</span>
        </div>
      </div>
      <h3 className="learning-title">{item.program}</h3>
      {item.providerFull && (
        <p className="learning-provider-full">{item.providerFull}</p>
      )}
      {item.awardDate && (
        <p className="learning-award-date">
          <Award size={14} />
          <span>Awarded: {item.awardDate}</span>
        </p>
      )}
      {hasCertificates && (
        <div className="certificate-grid">
          {item.certificates.map((cert, index) => (
            <CertificateCard key={index} cert={cert} />
          ))}
        </div>
      )}
      {!hasCertificates && item.topics.length > 0 && (
        <div className="learning-section">
          <h5>Topics Studied</h5>
          <div className="tech-tags">
            {item.topics.map((topic) => (
              <TechTag key={topic} tech={topic} />
            ))}
          </div>
        </div>
      )}
      {!hasCertificates && item.skills.length > 0 && (
        <div className="learning-section">
          <h5>Skills Developed</h5>
          <div className="tech-tags">
            {item.skills.map((skill) => (
              <TechTag key={skill} tech={skill} />
            ))}
          </div>
        </div>
      )}
      {!hasCertificates && item.certificateUrl && (
        <a
          href={item.certificateUrl}
          target="_blank"
          rel="noreferrer"
          className="certificate-link"
        >
          <Award size={16} />
          View Certificate
        </a>
      )}
    </article>
  )
}

function CertificateCard({ cert }) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const imageName = cert.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  const imageUrl = `/images/certificate-${imageName}.png`

  return (
    <article className="certificate-card">
      <div className="certificate-header">
        <div className="certificate-icon">
          <Award size={20} />
        </div>
        <span className="certificate-status">{cert.status}</span>
      </div>
      <h4 className="certificate-title">{cert.title}</h4>
      <span className="certificate-provider">{cert.provider}</span>
      <span className="certificate-date">{cert.date}</span>
      <div className="certificate-image-wrap">
        <img
          src={imageUrl}
          alt={`${cert.title} certificate`}
          className="certificate-thumbnail"
          onClick={() => setPreviewOpen(true)}
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
        <div className="certificate-no-image">
          <Award size={24} />
          <span>Certificate</span>
        </div>
      </div>
      <a
        href={cert.verificationUrl}
        target="_blank"
        rel="noreferrer"
        className="verify-link"
      >
        Verify Certificate
        <ExternalLink size={14} />
      </a>
      {previewOpen && (
        <div className="certificate-preview-overlay" onClick={() => setPreviewOpen(false)}>
          <div className="certificate-preview-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="certificate-preview-close"
              onClick={() => setPreviewOpen(false)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
            <img
              src={imageUrl}
              alt={`${cert.title} certificate preview`}
              className="certificate-preview-image"
            />
          </div>
        </div>
      )}
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="experience-column">
          <SectionTitle
            eyebrow="Professional Experience"
            title="My Experience"
            subtitle="Professional employment, internships, and continuous learning in software engineering."
          />

          <p className="experience-intro">
            {experienceData.introduction}
          </p>

          <div className="experience-grid">
            <div className="experience-column-professional">
              <h2 className="experience-subheading">
                <BriefcaseBusiness size={20} className="subheading-icon" />
                Professional Experience
              </h2>
              <div className="timeline">
                {experienceData.professionalExperience.map((entry, index) => (
                  <TimelineEntry key={index} entry={entry} />
                ))}
              </div>
            </div>

            <div className="experience-column-learning">
              <h2 className="experience-subheading">
                <Code2 size={20} className="subheading-icon" />
                Learning &amp; Professional Development
              </h2>
              <div className="learning-grid">
                {experienceData.learningAndDevelopment.map((item, index) => (
                  <LearningCard key={index} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
