import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'

const DEMO_PROPS: EliasProps = {
  brand: { name: 'E.M', href: '#top' },
  navStatus: { label: 'Editorial Studio', detail: 'Available' },
  navLinks: {
    left: [
      { label: 'Work', href: '#top', active: true },
      { label: 'Books', href: '#books' }
    ],
    right: [
      { label: 'Essays', href: '#essays' },
      { label: 'About', href: '#about' }
    ]
  },
  navCta: { label: 'Contact', href: '#contact' },
  name: { first: 'Elias', last: 'Monroe' },
  intro: {
    roles: ['Author', 'Creative Technologist'],
    headline: ['Writing quiet tools', 'for loud times.'],
    description: 'Essays, books and interfaces built around slow attention and durable craft.'
  },
  portrait: {
    src: '/assets/avatar-maya.png',
    alt: 'Editorial portrait',
    width: 800,
    height: 1000
  },
  bookCard: { href: '#books', open: 'Open', close: 'Close and show the next book', folio: '01' },
  books: [
    {
      label: 'The Latest Book',
      title: 'Small Days, Long Life',
      coverLines: ['Small', 'Days,', 'Long Life'],
      topics: ['Attention', 'Notes'],
      art: 'days',
      colors: { cover: '#d3e6f1', type: '#171412', spine: '#ff4829' },
      chapter: 'Chapter one',
      chapterTitle: 'The quiet hour',
      text: 'Before the city wakes, the page asks for very little: one honest sentence and the patience to stay with it.'
    },
    {
      label: 'Featured Essay',
      title: 'Deep Work, Light Life',
      coverLines: ['Deep Work,', 'Light Life'],
      topics: ['Craft', 'Practice'],
      art: 'lamp',
      colors: { cover: '#d3e3d2', type: '#171412', spine: '#171412' },
      chapter: 'Chapter two',
      chapterTitle: 'At the desk',
      text: 'A lamp, a notebook and the discipline to measure progress in completed paragraphs rather than notifications.'
    }
  ],
  letter: {
    eyebrow: 'Letter to tomorrow',
    greeting: 'Dear tomorrow,',
    stamp: 'Sealed',
    postmark: 'Archive',
    seal: 'EM',
    sealing: 'Postmarked',
    counter: 'Letter',
    messages: [
      'Build things that remain legible ten years from now.',
      'Protect morning hours before opening the inbox.'
    ]
  },
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' }
  ]
}

export default function EliasAuthorHeroDemo() {
  return <Elias {...DEMO_PROPS} />
}
