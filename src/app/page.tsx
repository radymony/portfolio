import { existsSync } from 'node:fs';
import path from 'node:path';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CodeXml,
  Download,
  FolderOpen,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Smartphone,
  UserRound,
  Wrench,
} from 'lucide-react';
import { ContactPanel, Nav, ProjectShowcase, type ResolvedProject } from '../components/Controls';
import { ProfileAvatar } from '../components/ProfileAvatar';
import SocialLinks from '../components/SocialLinks';
import { apiIntegration, profile, projects, skills } from '../data';

const asset = (file: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + file;

function hasFile(file: string) {
  return (
    file.startsWith('/') &&
    !file.includes('..') &&
    existsSync(path.join(process.cwd(), 'public', file))
  );
}

export default function Page() {
  const cv = hasFile(profile.cvFile) ? asset(profile.cvFile) : '';
  const photoCandidate = profile.photo.trim() || '/profile.jpg';
  const photoSrc = hasFile(photoCandidate) ? asset(photoCandidate) : null;
  const mark = asset('/lotus-mark.svg');
  const skillIcons = [CodeXml, Smartphone, Wrench];

  const resolvedProjects: ResolvedProject[] = projects.map(project => {
    const validShots = project.screenshots
      .filter(shot => hasFile(shot.file))
      .map(shot => ({ src: asset(shot.file), alt: shot.alt }));

    return {
      ...project,
      cover: validShots[0] ?? null,
      extraShots: validShots.slice(1),
      apiNote: apiIntegration[project.id] ?? '',
    };
  });

  const cleanEmail = profile.contact.email.trim();
  const cleanPhone = profile.contact.phone.trim();
  const cleanTelegram = profile.contact.telegram.trim();
  const telegramHandle = cleanTelegram
    ? '@' + cleanTelegram.replace(/^https?:\/\/t\.me\//i, '').replace(/^@/, '').replace(/\/$/, '')
    : '';

  const profileFacts = [
    { label: 'University', value: profile.university, href: '', external: false },
    { label: 'Program', value: profile.program, href: '', external: false },
    { label: 'Study year', value: profile.studyYear, href: '', external: false },
    { label: 'Graduation', value: profile.graduationDate, href: '', external: false },
    { label: 'Location', value: profile.location, href: '', external: false },
    {
      label: 'Email',
      value: cleanEmail,
      href: cleanEmail ? `mailto:${cleanEmail}` : '',
      external: false,
    },
    { label: 'Telegram', value: telegramHandle, href: cleanTelegram, external: true },
    {
      label: 'Phone',
      value: cleanPhone,
      href: cleanPhone ? `tel:${cleanPhone.replace(/\s+/g, '')}` : '',
      external: false,
    },
  ].filter(item => item.value.trim().length > 0);

  const coreTools = skills.flatMap(group => group.items);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav
        name={profile.name}
        mark={mark}
        avatar={photoSrc}
        availability={profile.availability}
        github={profile.contact.github}
      />

      <main id="main" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="hero-heading">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="hero-inner wrap">
            <div className="hero-copy">
              {profile.availability && (
                <p className="availability">
                  <span aria-hidden="true" />
                  {profile.availability}
                </p>
              )}

              <h1 id="hero-heading">
                {profile.greeting} <em>{profile.name}.</em>
              </h1>

              <p className="role">{profile.role}</p>
              <p className="intro">{profile.introduction}</p>

              <div className="hero-actions">
                <a className="button primary" href="#projects">
                  View Projects <ArrowDown size={16} />
                </a>
                <a
                  className="button secondary"
                  href={cv || '#contact'}
                  download={cv ? true : undefined}
                >
                  {cv ? <Download size={16} /> : <Mail size={16} />}
                  {cv ? 'Download CV' : 'Contact Me'}
                </a>
                {profile.contact.github.trim() && (
                  <a
                    className="button ghost"
                    href={profile.contact.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <ArrowUpRight size={15} />
                  </a>
                )}
              </div>

              <dl className="hero-metrics">
                <div>
                  <dt>Education</dt>
                  <dd>{profile.universityShort} · IT</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Web &amp; Mobile Apps</dd>
                </div>
                <div>
                  <dt>Showcase</dt>
                  <dd>{projects.length} Selected Projects</dd>
                </div>
              </dl>
            </div>

            <div className="hero-showcase">
              <div className="hero-tech-stage">
                <img
                  src={asset('/tech-hero.jpg')}
                  alt="Minimalist 3D technology illustration with frosted glass UI layers, glowing wireframe sphere, and luminous circuit pathways on a dark violet backdrop."
                  fetchPriority="high"
                  width="1152"
                  height="864"
                />
              </div>

              <aside className="hero-profile-card" aria-label="Profile overview">
                <div className="hero-profile-top">
                  <ProfileAvatar
                    photoSrc={photoSrc}
                    name={profile.name}
                    shortName={profile.shortName}
                    markSrc={mark}
                    size="sm"
                  />
                  <div className="hero-profile-identity">
                    <strong>{profile.name}</strong>
                    <span>
                      {profile.program} · {profile.universityShort}
                    </span>
                  </div>
                </div>

                <div className="hero-profile-tags">
                  <span>Next.js</span>
                  <span>TypeScript</span>
                  <span>Flutter</span>
                </div>

                <div className="hero-profile-footer">
                  <span className="mini-status">
                    <i aria-hidden="true" />
                    {profile.availability || 'Portfolio'}
                  </span>
                  <a href="#about">
                    Profile <ArrowUpRight size={14} />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="projects" className="section wrap" aria-labelledby="projects-heading" data-reveal="">
          <div className="section-heading">
            <div className="heading-group">
              <span className="section-kicker">Portfolio work</span>
              <h2 id="projects-heading">Selected projects</h2>
            </div>
            <span className="rule" />
            <span className="section-badge">
              <FolderOpen aria-hidden="true" size={16} />
              {projects.length} projects
            </span>
          </div>

          <ProjectShowcase items={resolvedProjects} />
        </section>

        <section id="about" className="section wrap" aria-labelledby="about-heading" data-reveal="">
          <div className="section-heading">
            <div className="heading-group">
              <span className="section-kicker">Developer identity</span>
              <h2 id="about-heading">Profile &amp; background</h2>
            </div>
            <span className="rule" />
            <span className="section-badge">
              <UserRound aria-hidden="true" size={16} />
              {profile.universityShort}
            </span>
          </div>

          <div className="profile-bento">
            <aside className="profile-card">
              <div className="profile-card-header">
                <ProfileAvatar
                  photoSrc={photoSrc}
                  name={profile.name}
                  shortName={profile.shortName}
                  markSrc={mark}
                  size="lg"
                />
                <h3>{profile.name}</h3>
                <p className="profile-card-role">{profile.role}</p>
                {profile.availability && (
                  <span className="availability compact">
                    <span aria-hidden="true" />
                    {profile.availability}
                  </span>
                )}
              </div>

              <dl className="profile-facts">
                {profileFacts.map(fact => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>
                      {fact.href ? (
                        <a
                          className="inline-contact-link"
                          href={fact.href}
                          target={fact.external ? '_blank' : undefined}
                          rel={fact.external ? 'noreferrer' : undefined}
                        >
                          {fact.value}
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="profile-card-actions">
                {cv ? (
                  <a className="button primary full-width" href={cv} download>
                    <Download size={15} />
                    Download CV
                  </a>
                ) : (
                  <a className="button primary full-width" href="#contact">
                    <Mail size={15} />
                    Contact for Internship
                  </a>
                )}
                {profile.contact.github.trim() && (
                  <a
                    className="button secondary full-width"
                    href={profile.contact.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub Profile <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </aside>

            <div className="profile-details-stack">
              <article className="bento-card about-narrative">
                <div className="card-eyebrow">
                  <BookOpen size={16} />
                  <span>About me</span>
                </div>
                <p className="about-copy">{profile.about}</p>

                <div className="focus-pillars">
                  <div>
                    <strong>User flow mapping</strong>
                    <span>Structuring clear paths from first screen to core action</span>
                  </div>
                  <div>
                    <strong>Screen refinement</strong>
                    <span>Iterative interface design across web and mobile apps</span>
                  </div>
                  <div>
                    <strong>Project-driven learning</strong>
                    <span>Building practical systems to grow as a developer</span>
                  </div>
                </div>
              </article>

              <article className="bento-card timeline-card">
                <div className="card-eyebrow">
                  <GraduationCap size={17} />
                  <span>Education &amp; experience</span>
                </div>

                <div className="timeline-list">
                  <div className="timeline-item">
                    <span className="timeline-dot" aria-hidden="true" />
                    <div className="timeline-content">
                      <div className="timeline-top">
                        <strong>{profile.university}</strong>
                        {(profile.studyYear || profile.graduationDate) && (
                          <span className="timeline-meta">
                            {[profile.studyYear, profile.graduationDate]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        )}
                      </div>
                      <p>{profile.program}</p>
                      {profile.location && (
                        <span className="timeline-location">
                          <MapPin size={13} />
                          {profile.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {profile.workHistory.length > 0 ? (
                    profile.workHistory.map(item => (
                      <div className="timeline-item" key={item}>
                        <span className="timeline-dot" aria-hidden="true" />
                        <div className="timeline-content">
                          <p>{item}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="timeline-item subtle">
                      <span className="timeline-dot hollow" aria-hidden="true" />
                      <div className="timeline-content">
                        <div className="timeline-top">
                          <strong>
                            <Briefcase size={14} /> Internship Goal
                          </strong>
                        </div>
                        <p>
                          Seeking a web or mobile application development internship to
                          contribute to real team projects.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </article>

              <article className="bento-card stack-summary-card">
                <div className="stack-summary-head">
                  <div className="card-eyebrow">
                    <CodeXml size={16} />
                    <span>Core toolkit &amp; readiness</span>
                  </div>
                  <a className="inline-contact-link" href="#projects">
                    {projects.length} Projects <ArrowUpRight size={14} />
                  </a>
                </div>
                <ul className="tags compact-tags">
                  {coreTools.map(tool => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className="section wrap" aria-labelledby="skills-heading" data-reveal="">
          <div className="section-heading">
            <div className="heading-group">
              <span className="section-kicker">Capabilities</span>
              <h2 id="skills-heading">Skills &amp; stack</h2>
            </div>
            <span className="rule" />
            <span className="section-badge">
              <Layers aria-hidden="true" size={16} />
              {skills.length} areas
            </span>
          </div>

          <div className="skill-grid">
            {skills.map((group, index) => {
              const Icon = skillIcons[index] ?? CodeXml;
              return (
                <article className="skill-card" key={group.name}>
                  <div className="skill-icon-box">
                    <Icon size={21} strokeWidth={1.6} />
                  </div>
                  <h3>{group.name}</h3>
                  <p>{group.context}</p>
                  <ul className="tags">
                    {group.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section id="contact" className="section wrap" aria-labelledby="contact-heading" data-reveal="">
          <div className="contact-box">
            <div className="contact-copy">
              <span className="section-kicker">Get in touch</span>
              <h2 id="contact-heading">
                Let’s connect<span>.</span>
              </h2>
              <p>{profile.invitation}</p>
              <SocialLinks />
            </div>

            <ContactPanel
              email={profile.contact.email}
              github={profile.contact.github}
              telegram={profile.contact.telegram}
              phone={profile.contact.phone}
              availability={profile.availability}
              university={profile.university}
              program={profile.program}
            />
          </div>
        </section>
      </main>

      <footer data-reveal="">
        <div className="wrap">
          <div className="footer-card">
            <div className="footer-grid">
              <div className="footer-brand-col">
                <a className="brand" href="#home">
                  <span className={`brand-mark-wrap ${photoSrc ? 'is-avatar' : ''}`}>
                    <img src={photoSrc || mark} alt="" />
                  </span>
                  <span className="brand-text">
                    <span>{profile.name}</span>
                    <small>{profile.universityShort} · {profile.program}</small>
                  </span>
                </a>
                <p className="footer-bio">{profile.role}</p>
              </div>

              <div className="footer-nav-col">
                <span className="footer-col-title">Navigation</span>
                <div className="footer-links">
                  <a href="#home">Home</a>
                  <a href="#projects">Projects</a>
                  <a href="#about">Profile</a>
                  <a href="#skills">Skills</a>
                  <a href="#contact">Contact</a>
                </div>
              </div>

              <div className="footer-contact-col">
                <span className="footer-col-title">Direct contact</span>
                <div className="footer-contact-list">
                  {cleanEmail && (
                    <a href={`mailto:${cleanEmail}`}>{cleanEmail}</a>
                  )}
                  {cleanTelegram && (
                    <a href={cleanTelegram} target="_blank" rel="noreferrer">
                      Telegram {telegramHandle}
                    </a>
                  )}
                  {cleanPhone && (
                    <a href={`tel:${cleanPhone.replace(/\s+/g, '')}`}>
                      {cleanPhone}
                    </a>
                  )}
                  {profile.contact.github.trim() && (
                    <a href={profile.contact.github} target="_blank" rel="noreferrer">
                      GitHub <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <span className="footer-copy">
                © {new Date().getFullYear()} {profile.name} · {profile.university}
              </span>
              <a className="back" href="#home">
                Back to top <ArrowUp size={15} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
