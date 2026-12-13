// All project content lives here. The home page "Selected works" and the
// /projects/<category> pages both read from this file.
//
// Order matters: the home page shows the first HOME_PROJECT_COUNT projects
// below, and the first one is the large featured card.
//
// Detail pages: `href` is the project's own page. If a project has no detail
// page yet, leave `href: null` and give it a `liveLink`; it will open that instead.
//
// Thumbnails: `image` is shown when SHOW_PROJECT_IMAGES is true. If a project
// has no thumbnail file yet, set its `image` to null and it will show its
// name instead of a broken image.

import { covers } from './covers'

// Thumbnails are shown on the home page and the category pages (16:10, under ~500 KB)
export const SHOW_PROJECT_IMAGES = true

// How many projects the home page "Selected works" section shows
export const HOME_PROJECT_COUNT = 4

export const categories = [
  {
    slug:  'uiux',
    label: 'UI/UX',
    title: 'UI/UX design',
    blurb: 'Apps, dashboards and websites, from research and wireframes to high-fidelity screens and prototypes.',
  },
  {
    slug:  'development',
    label: 'Development',
    title: 'Development',
    blurb: 'Websites and web apps I have built in code, from small sites to full-stack projects.',
  },
  {
    slug:  'book-covers',
    label: 'Book covers',
    title: 'Book covers',
    blurb: 'Covers that turn a whole story into a single image, through illustration, photography and typography.',
  },
]

export const projects = [
  // ── Home page: these first four, in this order ──────────────────
  {
    title:      'The Bubble Bath',
    subtitle:   'Dog grooming spa · Design and build',
    desc:       'Designed and built the first website for a Bangalore dog grooming spa, from Figma designs to a live Next.js site.',
    tags:       ['UI/UX', 'Figma', 'Next.js'],
    status:     'Live',
    type:       'live',
    categories: ['uiux', 'development'],
    href:       '/project/thebubblebath',
    liveLink:   'https://thebubblebath.in/',
    image:      '/projects/bubblebath/home-tab.png',
  },
  {
    title:      'Essence and Flavours',
    subtitle:   'Home bakery · Design and build',
    desc:       'Designed and built the first website for a Bangalore home bakery known for eggless and sugar-free bakes, from Figma designs to a live Next.js site.',
    tags:       ['UI/UX', 'Figma', 'Next.js'],
    status:     'Live',
    type:       'live',
    categories: ['uiux', 'development'],
    href:       '/project/enf',
    liveLink:   'https://essenceandflavours.in/',
    image:      '/projects/enf/home-tab.png',
  },
  {
    title:      'Namma Kudla',
    subtitle:   'Travel guide · Figma prototype',
    desc:       'A travel guide app designed for Mangalore, helping tourists and daily commuters navigate local bus routes, tourist spots, and accommodation. Focused on solving real-world usability challenges.',
    tags:       ['UI/UX', 'Figma', 'Prototyping', 'User Research'],
    status:     'Ongoing',
    type:       'uiux',
    categories: ['uiux'],
    href:       '/project/kudla',
    protoLink:  'https://www.figma.com/proto/ndOXsD0DgwaGzAKpgVTeX4/Namma-Kudla?node-id=0-1&t=v8y5imqdor3NuSIT-1',
    caseStudy:  '/case_study/kudla',
    image:      '/projects/kudla/screen-1.png',
  },
  {
    title:      'AxiomVee',
    subtitle:   'Marketing website · Design and build',
    desc:       'Designed and built the marketing website for AxiomVee, a trust platform for US IT staffing, from Figma designs to a live Next.js site.',
    tags:       ['UI/UX', 'Figma', 'Next.js', 'Tailwind CSS'],
    status:     'Live',
    type:       'live',
    categories: ['uiux', 'development'],
    href:       '/project/axiomvee',
    liveLink:   'https://axiomvee.com/',
    image:      '/projects/axiomvee/home-tab.png',
  },

  // ── Category pages only (not on the home page) ──────────────────
  {
    title:      'GrooveX',
    subtitle:   'Music recommendation · Figma prototype',
    desc:       'A mood-based music recommendation app that curates songs based on user mood, preferred genres, and language. Designed with detailed wireframes and interactive prototypes demonstrating full app flow.',
    tags:       ['UI/UX', 'Figma', 'Wireframing', 'Interaction Design'],
    status:     'Completed',
    type:       'uiux',
    categories: ['uiux'],
    href:       '/project/groovex',
    protoLink:  'https://www.figma.com/proto/fuVVaoIsq8Z5P0EKl1dybe/GrooveX?node-id=0-1&t=5bjCEKP5zdio8Qvw-1',
    image:      '/projects/groovex.png',        // set to null if the file doesn't exist yet
  },
  {
    title:      'Wellness Web',
    subtitle:   'Mental health awareness · Web app',
    desc:       'A mental health awareness website featuring blog posts and podcast sections covering key topics. Built with vanilla HTML, CSS, and JavaScript with a calming, desktop-first design.',
    tags:       ['HTML', 'CSS', 'JavaScript'],
    status:     'Completed',
    type:       'dev',
    categories: ['development'],
    href:       '/project/wellnessweb',
    image:      '/projects/wellnessweb.png',    // set to null if the file doesn't exist yet
  },
  {
    title:      'Blockchain Voting System',
    subtitle:   'Facial recognition · React.js',
    desc:       'A secure digital voting system leveraging blockchain technology and facial recognition for biometric verification. Contributed to React.js frontend, integrating OpenCV and face_recognition with SQLite.',
    tags:       ['React.js', 'Python', 'OpenCV', 'SQLite', 'Blockchain'],
    status:     'Completed',
    type:       'dev',
    categories: ['development'],
    href:       '/project/voting',
    image:      '/projects/voting.png',         // set to null if the file doesn't exist yet
  },
]

// Book covers come from covers.js so there is one place to edit them.
const coverProjects = covers.map((c) => ({
  title:      c.title,
  subtitle:   c.genre,
  desc:       c.summary,
  tags:       c.tools,
  status:     'Book cover',
  type:       'cover',
  categories: ['book-covers'],
  href:       `/creative/${c.slug}`,
  image:      c.image,
}))

export function getCategory(slug) {
  return categories.find((c) => c.slug === slug)
}

export function getProjectsByCategory(slug) {
  if (slug === 'book-covers') return coverProjects
  return projects.filter((p) => p.categories.includes(slug))
}