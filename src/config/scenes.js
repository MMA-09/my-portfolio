// Palette carried over from the original identity.
export const GRIP = '#ff5a36';
export const LANE = '#ffcc33';
export const TEAL = '#4fd1c5';
export const BLUE = '#6fb3ff';
export const MINT = '#8fd7a3';
export const ASPHALT = '#0d0f13';

// Camera keyframes = scroll segments + 1. Camera flies in -Z through a
// sequence of "worlds" that sit at fixed Z stations; each world's content is
// static in space, the camera moves through it. Projects share one station
// with the camera panning sideways between nodes instead of diving deeper.
export const KEYFRAMES = [
  { key: 'board', worldZ: 0, pos: [0, 0.6, 5.6], look: [0, -0.4, 0], fov: 42, accent: GRIP, fog: 0.032 },
  { key: 'origin', worldZ: -16, pos: [2.1, 0.4, -10.6], look: [0, -0.1, -16], fov: 36, accent: TEAL, fog: 0.045 },
  { key: 'learning', worldZ: -32, pos: [-2.6, 1.3, -26], look: [0, 0.35, -32], fov: 40, accent: LANE, fog: 0.04 },
  { key: 'build', worldZ: -48, pos: [2.6, 0.7, -42], look: [0, 0, -48], fov: 40, accent: GRIP, fog: 0.045 },
  { key: 'proj-1', worldZ: -64, pos: [-14, 0.6, -58], look: [-14, 0, -64], fov: 38, accent: TEAL, fog: 0.04 },
  { key: 'proj-2', worldZ: -64, pos: [-7, 0.6, -58], look: [-7, 0, -64], fov: 38, accent: LANE, fog: 0.04 },
  { key: 'proj-3', worldZ: -64, pos: [0, 0.6, -58], look: [0, 0, -64], fov: 38, accent: GRIP, fog: 0.04 },
  { key: 'proj-4', worldZ: -64, pos: [7, 0.6, -58], look: [7, 0, -64], fov: 38, accent: BLUE, fog: 0.04 },
  { key: 'proj-5', worldZ: -64, pos: [14, 0.6, -58], look: [14, 0, -64], fov: 38, accent: MINT, fog: 0.04 },
  { key: 'toolkit', worldZ: -80, pos: [0, 1.0, -74], look: [0, 0.2, -80], fov: 42, accent: TEAL, fog: 0.04 },
  { key: 'journey', worldZ: -96, pos: [0, 1.2, -90], look: [0, 0, -96], fov: 44, accent: GRIP, fog: 0.05 },
  { key: 'rec-honors', worldZ: -112, pos: [0, 0.8, -106], look: [0, 0, -112], fov: 42, accent: LANE, fog: 0.05 },
  { key: 'rec-academics', worldZ: -128, pos: [0, 0.8, -122], look: [0, 0, -128], fov: 42, accent: BLUE, fog: 0.05 },
  { key: 'rec-service', worldZ: -144, pos: [0, 0.8, -138], look: [0, 0, -144], fov: 42, accent: TEAL, fog: 0.05 },
  { key: 'current', worldZ: -160, pos: [0, 0.7, -155], look: [0, 0, -160], fov: 38, accent: TEAL, fog: 0.04 },
  { key: 'final', worldZ: -176, pos: [0, 0.5, -170], look: [0, -0.1, -176], fov: 40, accent: GRIP, fog: 0.06 },
];

export const SEGMENTS = KEYFRAMES.length - 1;
export const PAGES = SEGMENTS;

export const at = (key) => {
  const i = KEYFRAMES.findIndex((k) => k.key === key);
  if (i < 0) throw new Error(`Unknown keyframe: ${key}`);
  return i;
};
export const kfOf = (key) => KEYFRAMES[at(key)];

const one = (key) => [at(key), at(key)];

// Chapters group keyframes for the HUD + text overlays.
// span = inclusive [fromKeyframe, toKeyframe] index range.
export const CHAPTERS = [
  { id: 'board', label: 'THE BOARD', span: one('board') },
  { id: 'origin', label: 'ORIGIN', span: one('origin') },
  { id: 'learning', label: 'LEARNING', span: one('learning') },
  { id: 'build', label: 'BUILD', span: one('build') },
  { id: 'projects', label: 'PROJECTS', span: [at('proj-1'), at('proj-5')] },
  { id: 'toolkit', label: 'TOOLKIT', span: one('toolkit') },
  { id: 'journey', label: 'JOURNEY', span: one('journey') },
  { id: 'rec-honors', label: 'RECORD · HONORS', span: one('rec-honors') },
  { id: 'rec-academics', label: 'RECORD · ACADEMICS', span: one('rec-academics') },
  { id: 'rec-service', label: 'RECORD · SERVICE', span: one('rec-service') },
  { id: 'current', label: 'CURRENT POSITION', span: one('current') },
  { id: 'final', label: 'NEXT LINE', span: one('final') },
].map((c, i) => ({ ...c, mono: `CH.${String(i + 1).padStart(2, '0')}` }));

export const chapterOf = (id) => {
  const c = CHAPTERS.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown chapter: ${id}`);
  return c;
};

export const TOTAL_FRAMES = 120;

// Pad point-spans (most chapters own a single keyframe) out to a full
// keyframe-unit-wide hold range so text has a comfortable read window
// instead of only being at full opacity for a single instant of scroll.
export function chapterOffsetRange(span) {
  const from = Math.max(span[0] - 0.5, 0) / SEGMENTS;
  const to = Math.min(span[1] + 0.5, SEGMENTS) / SEGMENTS;
  return [from, to];
}

// Smooth 0..1..0 visibility for a chapter given the global scroll offset,
// with an ease-in/out margin bleeding into neighboring transitions.
export function chapterVisibility(offset, span, fadeFrac = 0.14) {
  const [from, to] = chapterOffsetRange(span);
  const span_ = Math.max(to - from, 1 / SEGMENTS);
  const fade = Math.max(span_ * fadeFrac, 0.03 * (10 / SEGMENTS));
  if (offset < from - fade || offset > to + fade) return 0;
  if (offset < from) return (offset - (from - fade)) / fade;
  if (offset > to) return 1 - (offset - to) / fade;
  return 1;
}

// Local 0..1 progress across a chapter's own span (for internal animation,
// e.g. which project node is focused, or path travel within Journey).
export function chapterLocalProgress(offset, span) {
  const [from, to] = chapterOffsetRange(span);
  if (to <= from) return offset >= from ? 1 : 0;
  return Math.min(Math.max((offset - from) / (to - from), 0), 1);
}

export function currentChapterIndex(offset) {
  const scaled = offset * SEGMENTS;
  let idx = 0;
  for (let i = 0; i < CHAPTERS.length; i++) {
    const [from, to] = CHAPTERS[i].span;
    if (scaled >= from - 0.5 && scaled <= to + 0.5) idx = i;
  }
  return idx;
}

// The frame number a keyframe lands on in the HUD counter (1..TOTAL_FRAMES).
export const frameAt = (key) => Math.round((at(key) / SEGMENTS) * TOTAL_FRAMES) + 1;
