import { CalendarDays, NotebookPen, ShieldCheck } from 'lucide-react';
import type { Project } from '../data';

export type ResolvedShot = {
  src: string;
  alt: string;
};

type ProjectCoverProps = {
  id: string;
  title: string;
  visual: Project['visual'];
  cover: ResolvedShot | null;
  variant?: 'card' | 'modal';
};

function SchematicPreview({
  id,
  title,
  visual,
}: {
  id: string;
  title: string;
  visual: Project['visual'];
}) {
  if (visual === 'calendar') {
    return (
      <div className="diagram diagram-calendar" aria-hidden="true">
        <i className="register tl" /><i className="register tr" />
        <i className="register bl" /><i className="register br" />
        <div className="wire-topbar">
          <span className="wire-badge"><CalendarDays size={13} /> {id === 'uems' ? 'UEMS' : title}</span>
          <span className="wire-pills"><i /><i /></span>
        </div>
        <div className="wire-board">
          <div className="wire-card-mini">
            <span className="wire-date">EV</span>
            <div>
              <span className="wire-line w-80" />
              <span className="wire-line w-55 muted" />
            </div>
          </div>
          <div className="wire-card-mini">
            <span className="wire-date alt">ST</span>
            <div>
              <span className="wire-line w-70" />
              <span className="wire-line w-45 muted" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual === 'shield') {
    return (
      <div className="diagram diagram-shield" aria-hidden="true">
        <i className="register tl" /><i className="register tr" />
        <i className="register bl" /><i className="register br" />
        <div className="wire-phone">
          <div className="wire-notch" />
          <div className="wire-sos-ring">
            <ShieldCheck size={24} strokeWidth={1.4} />
          </div>
          <div className="wire-chip-row">
            <span>SOS</span>
            <span>Contacts</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="diagram diagram-notes" aria-hidden="true">
      <i className="register tl" /><i className="register tr" />
      <i className="register bl" /><i className="register br" />
      <div className="wire-note-sheet">
        <div className="wire-note-head">
          <NotebookPen size={15} strokeWidth={1.5} />
          <span className="wire-line w-55" />
        </div>
        <span className="wire-line w-90 muted" />
        <span className="wire-line w-75 muted" />
        <div className="wire-note-foot">
          <span className="wire-pill-sm">Saved</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCover({
  id,
  title,
  visual,
  cover,
  variant = 'card',
}: ProjectCoverProps) {
  if (cover) {
    return (
      <div className={`project-preview ${variant === 'modal' ? 'in-modal' : ''}`}>
        <img loading="lazy" src={cover.src} alt={cover.alt} />
      </div>
    );
  }

  return (
    <div
      className={`project-preview schematic ${visual} ${variant === 'modal' ? 'in-modal' : ''}`}
      aria-label="Illustrative project cover"
      role="img"
    >
      <SchematicPreview id={id} title={title} visual={visual} />
      <span className="schematic-caption" aria-hidden="true">Concept Preview</span>
    </div>
  );
}
