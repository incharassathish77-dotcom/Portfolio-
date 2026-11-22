import schoolImg from '../assets/images/journey/school.jpg'
import pucImg from '../assets/images/journey/puc.jpg'
import revaImg from '../assets/images/journey/reva.jpg'

// Educational journey, in order: School → Pre-University → University.
// Details match the worksheet and the existing journey timeline.
export const education = [
  {
    id: 'school',
    stage: 'School',
    period: '2022–23',
    name: 'Sri Adichunchanagiri High School',
    place: 'Chikkamagaluru',
    level: 'Class 10',
    facts: ['94.4% in Class 10', 'Favourite subject: Mathematics', 'Throwball'],
    image: schoolImg,
  },
  {
    id: 'puc',
    stage: 'Pre-University College',
    period: '2023–25',
    name: 'Sri Sai Angels PU College',
    place: 'Sirgapura, Malalur Post, Chikkamagaluru, Karnataka – 577133',
    level: 'PCMC stream',
    facts: ['94.5% in 2nd PUC', 'Favourites: Mathematics and Computer Science', 'First steps in C++'],
    image: pucImg,
  },
  {
    id: 'university',
    stage: 'University',
    period: '2025 – present',
    name: 'REVA University',
    place: 'Bengaluru',
    level: 'B.Tech CSE (AI & ML)',
    facts: ['2nd year, 3rd semester', 'CGPA: 9.71', 'Specialisation: AI and Machine Learning', 'Java as my primary language'],
    image: revaImg,
  },
]
