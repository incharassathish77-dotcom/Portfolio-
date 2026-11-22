import schoolImg from '../assets/images/journey/school.jpg'
import pucImg from '../assets/images/journey/puc.jpg'
import revaImg from '../assets/images/journey/reva.jpg'

// My Journey milestones, in order. Source: worksheet + certificates.
// `image` shows a photo; `art` picks an illustration (see sections/Journey/JourneyArt.jsx).
export const milestones = [
  {
    id: 'school',
    stage: 'School',
    short: 'School',
    period: '2022–23',
    title: 'Where the foundation took shape',
    place: 'Sri Adichunchanagiri High School, Chikkamagaluru',
    story:
      'Class 10 was about building strong basics. Mathematics was my favourite subject, and throwball was my activity outside the classroom. I finished with 94.4%.',
    highlights: ['94.4% in Class 10', 'Favourite subject: Mathematics', 'Throwball'],
    image: schoolImg,
  },
  {
    id: 'puc',
    stage: 'Pre-University',
    short: 'PUC',
    period: '2023–25',
    title: 'Science, Mathematics and Computer Science',
    place: 'Sri Sai Angels PU College, Sirgapura, Chikkamagaluru',
    story:
      'I studied Physics, Chemistry, Mathematics and Computer Science (PCMC). Mathematics and Computer Science with C++ were my favourites. I completed 2nd PUC with 94.5%.',
    highlights: ['PCMC stream', '94.5% in 2nd PUC', 'Computer Science with C++'],
    image: pucImg,
  },
  {
    id: 'programming',
    stage: 'Pre-University',
    short: 'First code',
    period: '2023–25',
    title: 'Discovering programming',
    place: 'C++ in my PUC years',
    story:
      'My PUC years are when I began building my coding foundation. Learning C++ was my first step into turning logic into programs, and it set the direction for everything after.',
    highlights: ['C++', 'Problem-solving', 'Coding foundation'],
    art: 'code',
  },
  {
    id: 'engineering',
    stage: 'Engineering',
    short: 'REVA',
    period: '2025',
    title: 'Starting engineering at REVA University',
    place: 'REVA University, Bengaluru',
    story:
      'In 2025 I joined B.Tech Computer Science and Engineering with a specialisation in Artificial Intelligence and Machine Learning. I am now in my second year, third semester.',
    highlights: ['B.Tech CSE (AI & ML)', '2nd year', 'Java as my primary language'],
    image: revaImg,
  },
  {
    id: 'exploring',
    stage: 'Engineering',
    short: 'Exploring',
    period: '2025–26',
    title: 'Exploring technology',
    place: 'Beyond the classroom',
    story:
      'I started exploring AI fundamentals, machine learning, agentic AI concepts and APIs. I learned through workshops on APIs and Vertex AI, and completed Ignite India 5.0 with the Wadhwani Foundation and three IBM Python certificates.',
    highlights: ['AI and machine learning', 'APIs and Vertex AI', 'Ignite India 5.0', 'IBM Python certificates'],
    art: 'network',
  },
  {
    id: 'developer',
    stage: 'Engineering',
    short: 'Building',
    period: '2026',
    title: 'Growing as a developer',
    place: 'Web, projects and problem-solving',
    story:
      'Learning turned into building. I work with HTML, CSS, JavaScript and React, use Git and GitHub, and have three projects underway. I practise DSA on LeetCode, joined an internal Smart India Hackathon 2026 round with a college team, and took part in the GeeksforGeeks Coding Contest.',
    highlights: ['React and web development', 'Three projects', 'LeetCode and DSA', 'Hackathon and contest'],
    art: 'layers',
  },
  {
    id: 'next',
    stage: 'What is next',
    short: 'Next',
    period: 'Now and ahead',
    title: 'Current interests and future ambitions',
    place: 'Still learning, still building',
    story:
      'I am sharpening Java and DSA, improving my full-stack skills and exploring AI and emerging technologies. I am aiming to work as a Software Engineer, Full Stack Developer or AI/ML Engineer, explore cloud computing, join startups and hackathons, and find ways to connect technology with farming.',
    highlights: ['Software Engineer', 'Full Stack Developer', 'AI/ML Engineer', 'Technology and farming'],
    art: 'sprout',
  },
]
