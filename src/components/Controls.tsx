'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  Menu,
  Phone,
  Send,
  Star,
  X,
} from 'lucide-react';
import type { Project } from '../data';
import { ProjectCover, type ResolvedShot } from './ProjectCover';

const sections = [
  { label: 'Home', id: 'home' },
  { label: 'Projects', id: 'projects' },
  { label: 'Profile', id: 'about' },
  { label: 'Skills', id: 'skills' },
];

const allSections = [...sections, { label: 'Contact', id: 'contact' }];

export type ResolvedProject = Project & {
  cover: ResolvedShot | null;
  extraShots: ResolvedShot[];
  apiNote: string;
};

export function Nav({
  name,
  mark,
  avatar,
  availability,
  github,
}: {
  name: string;
  mark: string;
  avatar?: string | null;
  availability?: string;
  github?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      let current = 'home';
      for (const section of allSections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 165) {
          current = section.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach(el => el.classList.add('is-visible'));
      return;
    }

    targets.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.classList.add('is-visible');
      }
    });

    document.documentElement.classList.add('motion-ready');

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
    );

    targets.forEach(el => {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('motion-ready');
    };
  }, []);

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap header-shell">
        <div className="nav-bar">
          <a className="brand" href="#home" onClick={() => setOpen(false)}>
            <span className={`brand-mark-wrap ${avatar ? 'is-avatar' : ''}`}>
              <img
                src={avatar || mark}
                alt={avatar ? `${name} portrait` : ''}
              />
            </span>
            <span className="brand-text">
              <span>{name}</span>
              {availability && (
                <small className="brand-status">
                  <i aria-hidden="true" />
                  {availability}
                </small>
              )}
            </span>
          </a>

          <nav id="site-nav" className="nav-pill-track" data-open={open} aria-label="Main navigation">
            {sections.map(section => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? 'location' : undefined}
                className={active === section.id ? 'is-active' : undefined}
                onClick={() => setOpen(false)}
              >
                {section.label}
              </a>
            ))}
            <a
              href="#contact"
              aria-current={active === 'contact' ? 'location' : undefined}
              className={`nav-mobile-cta ${active === 'contact' ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              Contact <ArrowUpRight size={15} />
            </a>
          </nav>

          <div className="nav-actions">
            {github?.trim() && (
              <a
                className="nav-ghost-btn"
                href={github.trim()}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <ArrowUpRight size={14} />
              </a>
            )}
            <a
              href="#contact"
              className={`nav-cta ${active === 'contact' ? 'is-active' : ''}`}
            >
              Contact
              <ArrowUpRight className="nav-cta-arrow" size={15} />
            </a>
          </div>

          <button
            ref={toggle}
            type="button"
            className="menu-toggle"
            aria-controls="site-nav"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function ProjectShowcase({ items }: { items: ResolvedProject[] }) {
  const [filter, setFilter] = useState('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map(item => item.category)))],
    [items],
  );

  const visibleItems = useMemo(
    () => (filter === 'All' ? items : items.filter(item => item.category === filter)),
    [filter, items],
  );

  const selectedProject = useMemo(
    () => items.find(item => item.id === selectedId) ?? null,
    [items, selectedId],
  );

  const openModal = (id: string) => {
    setSelectedId(id);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
    setSelectedId(null);
  };

  const detailEntries = selectedProject
    ? [
        ['My contribution', selectedProject.contribution],
        ['Results', selectedProject.results],
        ['Implementation status', selectedProject.status],
        ['API integration', selectedProject.apiNote],
      ].filter(([, value]) => value.trim().length > 0)
    : [];

  return (
    <>
      <div className="project-toolbar" role="tablist" aria-label="Filter projects by category">
        {categories.map(category => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={filter === category}
            className={`filter-pill ${filter === category ? 'active' : ''}`}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visibleItems.map((project, index) => {
          const featured = filter === 'All' && index === 0;
          return (
            <article
              key={project.id}
              className={`project-card ${featured ? 'featured' : ''}`}
            >
              <ProjectCover
                id={project.id}
                title={project.title}
                visual={project.visual}
                cover={project.cover}
              />
              <div className="project-content">
                <div className="project-meta">
                  {featured && (
                    <span className="featured-label">
                      <Star size={12} />
                      Featured
                    </span>
                  )}
                  <span>{project.category}</span>
                  {project.status && <span className="status-chip">{project.status}</span>}
                </div>

                <h3>{project.title}</h3>
                <p>{project.summary}</p>

                {project.technologies.length > 0 && (
                  <ul className="tags">
                    {project.technologies.map(tech => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                )}

                <div className="project-card-actions">
                  <button
                    type="button"
                    className="detail-trigger"
                    onClick={() => openModal(project.id)}
                  >
                    View case study
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="project-modal"
        aria-labelledby={selectedProject ? `modal-title-${selectedProject.id}` : undefined}
        onClick={event => {
          if (event.target === dialogRef.current) closeModal();
        }}
        onCancel={event => {
          event.preventDefault();
          closeModal();
        }}
      >
        {selectedProject && (
          <div className="modal-shell">
            <div className="modal-header">
              <div className="project-meta">
                <span className="featured-label">
                  <Layers size={12} />
                  {selectedProject.category}
                </span>
                {selectedProject.status && (
                  <span className="status-chip">{selectedProject.status}</span>
                )}
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={closeModal}
              >
                <X size={18} />
              </button>
            </div>

            <h3 id={`modal-title-${selectedProject.id}`} className="modal-title">
              {selectedProject.title}
            </h3>

            <ProjectCover
              id={selectedProject.id}
              title={selectedProject.title}
              visual={selectedProject.visual}
              cover={selectedProject.cover}
              variant="modal"
            />

            <div className="modal-body">
              <p className="modal-summary">{selectedProject.summary}</p>
              <p className="modal-description">{selectedProject.description}</p>

              {selectedProject.workflow.length > 0 && (
                <div className="workflow-box">
                  <h4>Planned App Workflow</h4>
                  <ol className="workflow-steps">
                    {selectedProject.workflow.map((step, stepIndex) => (
                      <li key={step.name} className="workflow-step">
                        <span className="step-num">0{stepIndex + 1}</span>
                        <div>
                          <strong>{step.name}</strong>
                          <p>{step.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {detailEntries.length > 0 && (
                <div className="modal-meta-grid">
                  {detailEntries.map(([label, value]) => (
                    <div key={label} className="modal-meta-item">
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
              )}

              {selectedProject.technologies.length > 0 && (
                <div>
                  <h4 className="modal-subhead">Technologies</h4>
                  <ul className="tags">
                    {selectedProject.technologies.map(tech => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.extraShots.length > 0 && (
                <div className="modal-shots">
                  {selectedProject.extraShots.map(shot => (
                    <img key={shot.src} loading="lazy" src={shot.src} alt={shot.alt} />
                  ))}
                </div>
              )}

              {(selectedProject.repository.trim() || selectedProject.demo.trim()) && (
                <div className="project-links">
                  {selectedProject.repository.trim() && (
                    <a
                      className="button secondary"
                      href={selectedProject.repository}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Repository <ArrowUpRight size={15} />
                    </a>
                  )}
                  {selectedProject.demo.trim() && (
                    <a
                      className="button primary"
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live demo <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

export function ContactPanel({
  email,
  github,
  telegram,
  phone,
  availability,
  university,
  program,
}: {
  email: string;
  github: string;
  telegram: string;
  phone: string;
  availability: string;
  university: string;
  program: string;
}) {
  const [copiedValue, setCopiedValue] = useState<'email' | 'phone' | null>(null);
  const [draftUrl, setDraftUrl] = useState('');
  const cleanEmail = email.trim();
  const cleanPhone = phone.trim();
  const cleanTelegram = telegram.trim();
  const telegramHandle = cleanTelegram
    ? '@' + cleanTelegram.replace(/^https?:\/\/t\.me\//i, '').replace(/^@/, '').replace(/\/$/, '')
    : '';

  const copyText = async (value: string, kind: 'email' | 'phone') => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(kind);
      window.setTimeout(() => setCopiedValue(null), 2000);
    } catch {
      setCopiedValue(null);
    }
  };

  if (cleanEmail) {
    return (
      <div className="contact-panel">
        <div className="contact-panel-head">
          <div>
            <span className="panel-kicker">Direct inquiry</span>
            <strong>{cleanEmail}</strong>
          </div>
          <button
            type="button"
            className="copy-btn"
            onClick={() => copyText(cleanEmail, 'email')}
          >
            {copiedValue === 'email' ? <Check size={14} /> : <Copy size={14} />}
            {copiedValue === 'email' ? 'Copied' : 'Copy'}
          </button>
        </div>

        {(cleanTelegram || cleanPhone) && (
          <div className="direct-contact-strip">
            {cleanTelegram && (
              <a href={cleanTelegram} target="_blank" rel="noreferrer">
                <Send size={13} /> {telegramHandle}
              </a>
            )}
            {cleanPhone && (
              <a href={`tel:${cleanPhone.replace(/\s+/g, '')}`}>
                <Phone size={13} /> {cleanPhone}
              </a>
            )}
          </div>
        )}

        <form
          className="contact-form"
          onChange={() => setDraftUrl('')}
          onSubmit={event => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const subject = encodeURIComponent(String(form.get('subject') ?? ''));
            const body = encodeURIComponent(
              `${form.get('message') ?? ''}\n\n— ${form.get('name') ?? ''}`,
            );
            const href = `mailto:${cleanEmail}?subject=${subject}&body=${body}`;
            setDraftUrl(href);
            window.location.href = href;
          }}
        >
          <label>
            Your name
            <input name="name" type="text" required placeholder="Recruiter or team lead" />
          </label>
          <label>
            Subject
            <input name="subject" type="text" required placeholder="Internship opportunity" />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={3}
              required
              placeholder="Tell me about the team or project..."
            />
          </label>
          <button type="submit" className="button primary">
            <Send size={15} />
            Open email draft
          </button>
          {draftUrl && (
            <p className="draft-note" role="status">
              Email draft ready. <a href={draftUrl}>Open again</a>
            </p>
          )}
        </form>
      </div>
    );
  }

  return (
    <div className="contact-panel">
      <div className="contact-panel-head">
        <div>
          <span className="panel-kicker">Direct channels</span>
          <strong>Reach out anytime</strong>
        </div>
        {availability && (
          <span className="status-pill-green">
            <CheckCircle2 size={14} />
            {availability}
          </span>
        )}
      </div>

      <dl className="profile-quick-list">
        {cleanTelegram && (
          <div>
            <dt>Telegram</dt>
            <dd>
              <a
                className="inline-contact-link"
                href={cleanTelegram}
                target="_blank"
                rel="noreferrer"
              >
                {telegramHandle} <ArrowUpRight size={14} />
              </a>
            </dd>
          </div>
        )}
        {cleanPhone && (
          <div className="phone-copy-row">
            <div>
              <dt>Phone</dt>
              <dd>
                <a className="inline-contact-link" href={`tel:${cleanPhone.replace(/\s+/g, '')}`}>
                  {cleanPhone}
                </a>
              </dd>
            </div>
            <button
              type="button"
              className="copy-btn"
              onClick={() => copyText(cleanPhone, 'phone')}
            >
              {copiedValue === 'phone' ? <Check size={14} /> : <Copy size={14} />}
              {copiedValue === 'phone' ? 'Copied' : 'Copy'}
            </button>
          </div>
        )}
        <div>
          <dt>Education</dt>
          <dd>
            {program} · {university}
          </dd>
        </div>
      </dl>

      <div className="contact-panel-actions">
        {cleanTelegram && (
          <a
            className="button primary full-width"
            href={cleanTelegram}
            target="_blank"
            rel="noreferrer"
          >
            <Send size={15} />
            Message on Telegram
            <ArrowUpRight size={15} />
          </a>
        )}
        {github.trim() && (
          <a
            className="button secondary full-width"
            href={github.trim()}
            target="_blank"
            rel="noreferrer"
          >
            Explore GitHub Profile
            <ArrowUpRight size={15} />
          </a>
        )}
      </div>
    </div>
  );
}
