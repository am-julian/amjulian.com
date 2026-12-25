// All copy and links for the page live in this file.
// Edit here; the layout in src/pages/index.astro should not need to change.
// `npm run todos` lists every TODO still open.

import type { ImageMetadata } from 'astro';
import transmuteShot from '../assets/transmute.png';
import portrait from '../assets/julian.jpg';

export const links = {
  linkedin: 'https://www.linkedin.com/in/julianatehortua/',
  github: 'https://github.com/am-julian',
  transmute: 'https://transmute.amjulian.com',
};

export const meta = {
  title: 'Julian Atehortua · Product leader who builds',
  description:
    'Julian Atehortua is VP of Product at Halliday and builds Transmute, a Commander deckbuilder for the Magic cards you already own.',
};

export const hero = {
  name: 'Julian Atehortua',
  // The last word gets the highlighter.
  line: ['Product leader who', 'builds.'],
  photo: portrait as ImageMetadata | null,
  photoAlt: 'Julian Atehortua, smiling, in a rust overshirt',
};

export const now = {
  heading: 'Now',
  body: [
    "I'm VP of Product at Halliday. Before that: Netflix and Morgan Stanley. Stanford GSB.",
    "On the side I'm building Transmute.",
  ],
};

export const transmute = {
  heading: 'Featured build',
  name: 'Transmute',
  tagline: 'The cards you have are the deck you want.',
  what: 'It turns a Magic: The Gathering collection you already own into fun Commander decks.',
  how: 'Under it: a deterministic deckbuilding engine. Every build is tested in simulated games against precons.',
  note: 'Building an AI-native product for the hobby community',
  cta: 'Open Transmute',
  screenshot: transmuteShot as ImageMetadata | null,
  screenshotAlt:
    'Transmute showing a deck it built for the commander Tannuk, Steadfast Second: a score of 99 out of 100, $44.52 of cards to buy, and the plan for how the deck wins',
};

// Three entries max, one line each. `impact: null` renders a visible placeholder.
export const work: { company: string; role: string | null; impact: string | null }[] = [
  {
    company: 'Halliday',
    role: 'VP of Product',
    impact:
      'First product hire. Helping take the company from buy-now-pay-later to a developer payments platform, through its Series A and beyond.',
  },
  {
    company: 'Netflix',
    role: 'Content Strategy & Analysis, Manager',
    impact:
      'Built the investment cases behind content decisions across 11 markets in Asia.',
  },
  {
    company: 'Morgan Stanley',
    role: 'Investment Banking Analyst',
    impact: 'Worked on $17B+ of M&A, PIPEs and IPOs in consumer and retail.',
  },
];

// Cut from v1. Set `show: true` to bring the section back; empty `posts` shows the placeholder line.
export const writing = {
  show: false,
  heading: 'Writing',
  placeholder: 'Nothing published here yet. Until the first post, I write on',
  posts: [] as { title: string; href: string; date: string }[],
};
