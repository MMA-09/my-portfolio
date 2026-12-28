import { useChapterVisibility } from './useChapterVisibility';
import Headline from './Headline';
import { HERO, ORIGIN, LEARNING, BUILD, PROJECTS, TOOLKIT, JOURNEY, RECORDS, CURRENT, FINAL } from './sceneContent';
import { at, chapterOf, frameAt, TOTAL_FRAMES } from '../config/scenes';
import './overlays.css';

const PROJECT_POS = ['pos-left-bottom', 'pos-bottom-center', 'pos-right-bottom', 'pos-left-bottom', 'pos-bottom-center'];
const RECORD_ACCENT = { 'rec-honors': 'var(--lane)', 'rec-academics': 'var(--teal)', 'rec-service': 'var(--grip)' };
const span = (id) => chapterOf(id).span;

function Panel({ span, position, children, rise = 26 }) {
  const { visibility } = useChapterVisibility(span);
  if (visibility <= 0.001) return null;
  return (
    <div
      className={`scene-panel ${position}`}
      style={{
        opacity: visibility,
        '--rise': `${(1 - visibility) * rise}px`,
        filter: `blur(${(1 - visibility) * 6}px)`,
      }}
    >
      {children}
    </div>
  );
}

export default function ChapterOverlays() {
  return (
    <>
      <Panel span={span('board')} position="pos-bottom-center">
        <div className="scene-mono">{HERO.kicker}</div>
        <Headline lines={HERO.headline} />
        <p className="scene-body">{HERO.body}</p>
        <div className="scene-cue">{HERO.scrollCue}</div>
        <div className="scene-cue" style={{ marginTop: 10, opacity: 0.75 }}>
          <span style={{ color: 'var(--grip)' }}>◆</span> {HERO.tapHint}
        </div>
      </Panel>

      <Panel span={span('origin')} position="pos-left-center">
        <div className="scene-mono" style={{ color: 'var(--teal)' }}>
          {ORIGIN.mono}
        </div>
        <Headline lines={ORIGIN.headline} />
        <p className="scene-body">{ORIGIN.body}</p>
      </Panel>

      <Panel span={span('learning')} position="pos-right-center">
        <div className="scene-mono" style={{ color: 'var(--lane)' }}>
          {LEARNING.mono}
        </div>
        <Headline lines={LEARNING.headline} />
        <p className="scene-body">{LEARNING.body}</p>
        <div className="scene-blocks">
          {LEARNING.blocks.map((b) => (
            <div key={b.tag}>
              <div className="scene-block-tag">{b.tag}</div>
              <div className="scene-block-title">{b.title}</div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel span={span('build')} position="pos-left-center">
        <div className="scene-mono">{BUILD.mono}</div>
        <Headline lines={BUILD.headline} />
        <p className="scene-body">{BUILD.body}</p>
        <div className="scene-blocks">
          {BUILD.blocks.map((b) => (
            <div key={b.tag}>
              <div className="scene-block-tag" style={{ color: 'var(--grip)' }}>
                {b.tag}
              </div>
              <div className="scene-block-title">{b.title}</div>
            </div>
          ))}
        </div>
      </Panel>

      {PROJECTS.map((p, i) => (
        <Panel key={p.name} span={[at(p.key), at(p.key)]} position={PROJECT_POS[i]}>
          <div className="project-frame mono">FRAME {frameAt(p.key)} / {TOTAL_FRAMES}</div>
          <div className="project-number">{String(i + 1).padStart(2, '0')}</div>
          <div className="project-name">{p.name}</div>
          <p className="project-desc">{p.description}</p>
          <div className="project-meta">
            <div>
              <b>ROLE</b> — {p.role}
            </div>
            <div>
              <b>TECH</b> — {p.tech}
            </div>
            <div>
              <b>STATUS</b> — {p.status}
            </div>
          </div>
          {p.url && (
            <a className="project-view" href={p.url} target="_blank" rel="noreferrer">
              VIEW PROJECT →
            </a>
          )}
        </Panel>
      ))}

      <Panel span={span('toolkit')} position="pos-wide" rise={20}>
        <div className="scene-mono" style={{ color: 'var(--teal)' }}>
          {TOOLKIT.mono}
        </div>
        <Headline lines={TOOLKIT.headline} className="record-headline" />
        <p className="scene-body" style={{ marginTop: 12 }}>
          {TOOLKIT.body}
        </p>
        <div className="record-grid">
          {TOOLKIT.items.map((it) => (
            <div className="record-item" key={it.tag}>
              <div className="record-tag" style={{ color: 'var(--teal)' }}>
                {it.tag}
              </div>
              <div className="record-title">{it.title}</div>
              <div className="record-detail">{it.detail}</div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel span={span('journey')} position="pos-top-center" rise={18}>
        <div className="scene-mono">{JOURNEY.mono}</div>
        <Headline lines={JOURNEY.headline} />
        <p className="scene-body">{JOURNEY.body}</p>
        <div className="scene-blocks scene-blocks-inline">
          {JOURNEY.blocks.map((b) => (
            <div key={b.tag}>
              <div className="scene-block-tag" style={{ color: 'var(--lane)' }}>
                {b.tag}
              </div>
              <div className="scene-block-title">{b.title}</div>
            </div>
          ))}
        </div>
        <div className="scene-mono" style={{ marginTop: 28, color: 'var(--teal)' }}>
          // HONORS
        </div>
        <div className="honor-grid">
          {JOURNEY.honors.map((h, i) => (
            <div className="honor" key={h}>
              <div className="honor-n">{String(i + 1).padStart(2, '0')}</div>
              <div className="honor-t">{h}</div>
            </div>
          ))}
        </div>
      </Panel>

      {Object.entries(RECORDS).map(([id, r]) => (
        <Panel key={id} span={span(id)} position="pos-wide" rise={20}>
          <div className="scene-mono" style={{ color: RECORD_ACCENT[id] }}>
            {r.mono}
          </div>
          <Headline lines={r.headline} className="record-headline" />
          <div className="record-grid">
            {r.items.map((it) => (
              <div className="record-item" key={it.tag + it.title}>
                <div className="record-tag" style={{ color: RECORD_ACCENT[id] }}>
                  {it.tag}
                </div>
                <div className="record-title">{it.title}</div>
                <div className="record-detail">
                  {it.href ? (
                    <a href={it.href} target="_blank" rel="noreferrer">
                      {it.hrefLabel}
                    </a>
                  ) : (
                    it.detail
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      ))}

      <Panel span={span('current')} position="pos-center">
        <div className="scene-mono" style={{ color: 'var(--teal)' }}>
          {CURRENT.mono}
        </div>
        <Headline lines={CURRENT.headline} />
        <div className="status-rows">
          {CURRENT.status.map((s) => (
            <div className="status-row" key={s.label}>
              <span className="label">{s.label}</span>
              <span className="value">{s.value}</span>
            </div>
          ))}
        </div>
        <p className="scene-body">{CURRENT.body}</p>
      </Panel>

      <Panel span={span('final')} position="pos-bottom-center">
        <div className="scene-mono">{FINAL.mono}</div>
        <Headline lines={FINAL.headline} />
        <p className="scene-body">{FINAL.body}</p>
        <div className="scene-links">
          {FINAL.links.map((l) => (
            <a key={l.label} href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {l.label}
            </a>
          ))}
        </div>
      </Panel>
    </>
  );
}
