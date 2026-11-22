import gfg from '../assets/images/certs/gfg.jpg'
import igniteC from '../assets/images/certs/ignite-completion.jpg'
import igniteP from '../assets/images/certs/ignite-proficiency.jpg'
import ibmA from '../assets/images/certs/ibm-data-analysis.jpg'
import ibmV from '../assets/images/certs/ibm-data-viz.jpg'
import ibmP from '../assets/images/certs/ibm-python-ds.jpg'
import sarvam from '../assets/images/certs/sarvam-participation.jpg'
import aarambh from '../assets/images/certs/aarambh-participation.jpg'
import udemyDsa from '../assets/images/certs/udemy-dsa-python.jpg'

// Certificates are grouped by course or organisation. Every certificate image stays
// separate and reachable: a group opens a viewer you can step through.
import { newestFirst } from '../utils/sortByDate'

// `iso` is the issue / completion date (YYYY-MM-DD). Groups and the certificates inside them are
// listed newest first; anything without a date would go last.
const rawGroups = [
  {
    id: 'python-core',
    title: 'Python Core',
    issuer: 'IBM SkillsBuild',
    summary: 'Three IBM certificates covering Python for data science, analysis and visualisation.',
    items: [
      { id: 'ibm-py', title: 'Python for Data Science', date: '30 March 2026', image: ibmP, iso: '2026-03-30' },
      { id: 'ibm-da', title: 'Data Analysis Using Python', date: '1 April 2026', image: ibmA, iso: '2026-04-01' },
      { id: 'ibm-dv', title: 'Data Visualization Using Python', date: '7 April 2026', image: ibmV, iso: '2026-04-07' },
    ],
  },
  {
    id: 'wadhwani',
    title: 'Wadhwani Foundation',
    issuer: 'Ignite India 5.0',
    summary: 'Two certificates from the Ignite India 5.0 programme, 42 hours of coursework.',
    items: [
      { id: 'ignite-c', title: 'Certificate of Content Completion', date: '9 December 2025', image: igniteC, iso: '2025-12-09' },
      { id: 'ignite-p', title: 'Certificate of Proficiency', date: '23 January 2026', image: igniteP, iso: '2026-01-23' },
    ],
  },
  {
    id: 'gfg',
    title: 'GeeksforGeeks Coding Contest',
    issuer: 'REVA University · AiFi, The AIML Club (AI RENA 2.0)',
    summary: 'Participation in the coding contest at REVA’s AI Fest.',
    items: [
      { id: 'gfg', title: 'Certificate of Participation', date: '5 March 2026', image: gfg, iso: '2026-03-05' },
    ],
  },
  {
    id: 'build-with-sarvam',
    title: 'Build With Sarvam 2026',
    issuer: 'Vertex Club, School of Computer Science and Engineering, REVA University',
    summary: 'Participation in the 24-hour AI hackathon held on 13 and 14 November 2026.',
    items: [
      { id: 'sarvam', title: 'Certificate of Participation', date: '13 and 14 November 2026', image: sarvam, iso: '2026-11-14' },
    ],
  },
  {
    id: 'aarambh',
    title: 'Aarambh Hackathon',
    issuer: 'Orion Club, School of Computer Science and Engineering, REVA University',
    summary: 'Participation in the Aarambh Hackathon held on 12 November 2026.',
    items: [
      { id: 'aarambh', title: 'Certificate of Participation', date: '12 November 2026', image: aarambh, iso: '2026-11-12' },
    ],
  },
  {
    id: 'dsa-python',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy · Instructor Elshad Karimov',
    summary: 'Certificate of completion for a 46.5-hour course on data structures and algorithms in Python.',
    items: [
      { id: 'udemy-dsa', title: 'Certificate of Completion', date: '19 November 2026', image: udemyDsa, iso: '2026-11-19' },
    ],
  },
]

const latest = (g) => g.items.map((i) => i.iso).filter(Boolean).sort().pop() || null

export const certGroups = newestFirst(
  rawGroups.map((g) => ({ ...g, items: newestFirst(g.items, (i) => i.iso) })),
  latest,
)
