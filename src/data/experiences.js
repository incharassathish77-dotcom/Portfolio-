import { newestFirst } from '../utils/sortByDate'

// `date` is the (last) day of the event, YYYY-MM-DD. Entries with no known date have none
// and are listed after the dated ones. Nothing is guessed.
const rawGroups = [
  {
    id: 'hackathons', icon: 'rocket', title: 'Hackathons',
    items: [
      { name: 'Smart India Hackathon 2026', detail: 'Internal college selection round, taken part in as a member of a college team.' },
      { name: 'Web Development Course Hackathon', detail: 'Took part as part of a web development course. More details to be added.' },
      {
        name: 'Build With Sarvam 2026',
        date: '2026-11-14',
        detail: 'A 24-hour inter-college AI hackathon organised by the Vertex Club, School of Computer Science and Engineering, REVA University, on 13 and 14 November 2026. Team INNOVEXA. Selected among the Top 50.',
        project: {
          name: 'RESQFLOW',
          text: 'A React application that brings public emergency reports, NGO relief inventory, rescue-team operations and administrative incident prioritisation into one reviewable response workflow.',
          links: [
            { label: 'Live site', href: 'https://sarvam-resqflow.vercel.app/' },
            { label: 'GitHub', href: 'https://github.com/kdivyagovind-spec/Sarvam-RESQFLOW' },
          ],
        },
      },
      { name: 'Aarambh Hackathon', date: '2026-11-12', detail: 'Took part in the hackathon organised by the Orion Club, School of Computer Science and Engineering, REVA University, on 12 November 2026.' },
    ],
  },
  {
    id: 'contests', icon: 'trophy', title: 'Coding contests',
    items: [
      { name: 'GeeksforGeeks Coding Contest', date: '2026-03-05', detail: 'Part of AI RENA 2.0, REVA’s AI Fest, organised by AiFi – The AIML Club, School of Computer Science and Engineering, REVA University. 5 March 2026.' },
    ],
  },
  {
    id: 'workshops', icon: 'book', title: 'Workshops and learning',
    items: [
      { name: 'APIs', detail: 'Hands-on learning about working with APIs. Organiser and date to be added.' },
      { name: 'Vertex AI', detail: 'A workshop on Google’s Vertex AI. Organiser and date to be added.' },
    ],
  },
]

export const experienceGroups = rawGroups.map((g) => ({ ...g, items: newestFirst(g.items, (it) => it.date) }))
