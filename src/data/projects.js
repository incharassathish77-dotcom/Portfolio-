// Seven projects, in display order. Cards show name, one-line description and links only;
// everything else appears in the details view that opens when a card is clicked.
//   live: URL  -> "Live Demo" button
//   live: null + comingSoon: true -> "Coming soon" (no link) in the details view
//   live: null + comingSoon: false -> no live demo shown at all
// Only information supplied by Inchara is shown; sections with no data are left out.

export const projects = [
  {
    id: 'tastequest',
    name: 'TasteQuest',
    tagline: 'Discover traditional Indian dishes, find places to try them and share reviews.',
    description: [
      'TasteQuest is a web application that helps users discover traditional Indian dishes, explore places where they can try them, and read or submit reviews.',
    ],
    flow: ['State', 'Dish', 'Place', 'Review'],
    techGroups: [
      { title: 'Frontend', items: [{ name: 'React.js' }, { name: 'Vite' }, { name: 'JavaScript' }, { name: 'JSX' }, { name: 'HTML5' }, { name: 'CSS3' }, { name: 'React Router' }] },
      { title: 'Backend', items: [{ name: 'Supabase' }, { name: 'PostgreSQL' }] },
      { title: 'Development tools', items: [{ name: 'Visual Studio Code' }, { name: 'Git' }, { name: 'GitHub' }, { name: 'Vercel' }] },
    ],
    status: 'In development',
    github: 'https://github.com/incharassathish77-dotcom/tastequest',
    live: null,
    comingSoon: true,
  },
  {
    id: 'skilltree',
    name: 'AI-Powered Skill Tree Simulator',
    tagline: 'A gamified learning platform with RPG skill trees and a personal AI mentor.',
    description: [
      'An AI-powered gamified learning platform that combines RPG game mechanics, interactive skill trees, personalized AI mentoring, Vibe Coding and a rich community hub.',
    ],
    techGroups: [
      { title: 'Structure and styling', items: [
        { name: 'HTML5', note: 'Semantic SPA structure' },
        { name: 'Vanilla CSS', note: 'Custom design system with CSS variables, glassmorphism and neon animations' },
      ] },
      { title: 'Application logic', items: [
        { name: 'Vanilla JavaScript', note: 'Application logic and localStorage state persistence' },
      ] },
      { title: 'Libraries', items: [
        { name: 'Chart.js', note: 'Radar chart for skill analytics' },
        { name: 'Canvas Confetti', note: 'Level-up celebration particles' },
      ] },
    ],
    github: 'https://github.com/incharassathish77-dotcom/acp_practice_cls_1',
    live: 'https://aipoweredskilltreesimulator.vercel.app/',
  },
  {
    id: 'ipl',
    name: 'IPL Ticket Booking',
    tagline: 'Browse IPL matches, pick your seats and book tickets in a few simple steps.',
    description: [
      'A modern and interactive web application designed to make IPL match ticket booking simple, fast and enjoyable.',
      'Users can browse upcoming matches, choose preferred seating options, complete booking steps and view their recent booking history through a smooth experience.',
    ],
    techGroups: [
      { title: 'Frontend', items: [
        { name: 'React' }, { name: 'Vite' }, { name: 'React Router DOM' },
        { name: 'CSS', note: 'Styling and responsive UI' },
      ] },
      { title: 'Backend and data', items: [{ name: 'Supabase JavaScript Client' }] },
    ],
    status: 'In development',
    github: 'https://github.com/incharassathish77-dotcom/ipl-ticket-booking',
    live: null,
    comingSoon: true,
  },
  {
    id: 'admisia',
    name: 'Admisia',
    tagline: 'An online admission system to explore colleges, apply and track your application.',
    description: [
      'Admisia is a web-based Online Admission Management System that simplifies the college admission process.',
      'Students can create an account, explore colleges, submit applications, manage their profiles and track their application status through a single platform.',
    ],
    techGroups: [
      { title: 'Frontend', items: [{ name: 'React.js' }, { name: 'JavaScript' }, { name: 'HTML5' }, { name: 'CSS3' }, { name: 'Vite' }, { name: 'React Router' }] },
      { title: 'Backend', items: [{ name: 'Supabase' }] },
      { title: 'Development tools', items: [{ name: 'Git' }, { name: 'GitHub' }] },
    ],
    github: 'https://github.com/dhanush07bk-coder/SEEAIMLB-Admisia',
    live: 'https://seeaimlb-admisia.vercel.app/',
  },
  {
    id: 'graphics-editor',
    name: '2D Graphics Editor',
    tagline: 'A keyboard-driven 2D graphics editor for the console, written in C.',
    description: [
      'A console-based 2D Graphics Editor developed in C using a character-based canvas.',
      'It is an interactive, keyboard-driven vector graphics editor that runs inside the Windows console. It renders shapes on an 80×20 character canvas using ANSI colours and supports both outline and filled shapes.',
    ],
    techGroups: [
      { title: 'Programming language', items: [{ name: 'C' }] },
      { title: 'Graphics and rendering', items: [{ name: 'Character-based console canvas' }] },
      { title: 'Algorithms', items: [{ name: 'Line drawing' }, { name: 'Rectangle drawing' }, { name: 'Circle drawing' }, { name: 'Triangle drawing' }] },
      { title: 'User interface', items: [{ name: 'Interactive keyboard navigation' }] },
    ],
    features: ['Shape creation', 'Shape deletion', 'Shape modification', 'Live previews', 'Coordinate selection', 'Colour customization'],
    platform: 'Windows Console / Terminal',
    github: 'https://github.com/incharassathish77-dotcom/acp_mini_proj',
    live: null,
    comingSoon: false, // no live demo for this project
  },
  {
    id: 'resqflow',
    name: 'RESQFLOW',
    tagline: 'A Bengaluru-focused emergency response prototype that organises reports and resources.',
    description: [
      'A Bengaluru-focused disaster intelligence and coordinated emergency response prototype.',
      'RESQFLOW brings public emergency reports, NGO relief inventory, rescue-team operations and administrative incident prioritization into one React application.',
      'It demonstrates how field reports and available resources can be organized into a reviewable response workflow.',
    ],
    techGroups: [
      { title: 'Framework and build', items: [{ name: 'React 18' }, { name: 'JavaScript / JSX' }, { name: 'Vite 6' }] },
      { title: 'UI', items: [{ name: 'Tailwind CSS 3' }, { name: 'Lucide React Icons' }] },
    ],
    status: 'Hackathon prototype',
    github: 'https://github.com/kdivyagovind-spec/Sarvam-RESQFLOW',
    live: 'https://sarvam-resqflow.vercel.app/',
  },
  {
    id: 'gosetu',
    name: 'GOSETU',
    tagline: 'A livestock field operations and veterinary care coordination platform.',
    description: [
      'GOSETU is an integrated livestock field operations and veterinary care coordination platform connecting farmers, field officers, veterinarians and organizations.',
      'It supports centralized animal records, field visit management, veterinary assistance, case tracking and follow-up coordination.',
    ],
    techGroups: [], // not supplied yet, so the Technologies section is not shown
    github: 'https://github.com/incharassathish77-dotcom/GOSETU',
    live: null,
    comingSoon: true,
  },
]
