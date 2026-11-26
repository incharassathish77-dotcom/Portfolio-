// Single source of truth for section order, ids and navigation labels.
// Order on the page: Home, About, Education, Skills, Projects, Experience, Certifications,
// Resume, Journey, Life Beyond Learning, Contact.
export const sections = [
  { id: 'home', label: 'Home', blurb: 'Where it all starts' },
  { id: 'about', label: 'About Me', blurb: 'Who I am and what drives me' },
  { id: 'education', label: 'Educational Journey', blurb: 'School, pre-university and university' },
  { id: 'skills', label: 'Technical Skills', blurb: 'What I work with' },
  { id: 'projects', label: 'Projects', blurb: 'Things I have built' },
  { id: 'hackathons', label: 'Hackathons & Experience', blurb: 'Learning by doing' },
  { id: 'certifications', label: 'Certifications', blurb: 'Courses completed' },
  { id: 'resume', label: 'Resume', blurb: 'View and download my resume' },
  { id: 'journey', label: 'My Journey', blurb: 'From school notebooks to building with AI' },
  { id: 'hobbies', label: 'Life Beyond Learning', blurb: 'Hobbies and interests' },
  { id: 'contact', label: 'Contact', blurb: "Let's connect" },
]

// Top navigation bar, in this exact order.
export const topBarLinks = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Experience' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]
