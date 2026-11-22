// Single source of truth for section order, ids, navigation labels.
// Build order requested: Home → Contact (12 sections).
export const sections = [
  { id: 'home', label: 'Home', blurb: 'Where it all starts' },
  { id: 'about', label: 'About Me', blurb: 'Who I am and what drives me' },
  { id: 'education', label: 'Educational Journey', blurb: 'School, pre-university and university' },
  { id: 'journey', label: 'My Journey', blurb: 'From school notebooks to building with AI' },
  { id: 'strengths', label: 'My Strengths', blurb: 'What I bring to a team' },
  { id: 'skills', label: 'Technical Skills', blurb: 'Languages, tools and concepts' },
  { id: 'projects', label: 'Projects', blurb: 'Things I have built' },
  { id: 'hackathons', label: 'Hackathons & Experiences', blurb: 'Learning by doing' },
  { id: 'certifications', label: 'Certifications', blurb: 'Courses completed' },
  { id: 'hobbies', label: 'Hobbies & Interests', blurb: 'Life beyond the screen' },
  { id: 'goals', label: 'Future Goals', blurb: 'Where I am heading' },
  { id: 'contact', label: 'Contact', blurb: "Let's connect" },
]

// Quick links shown in the top bar (the full list lives in the menu panel).
export const topBarLinks = ['about', 'journey', 'skills', 'projects', 'contact']
