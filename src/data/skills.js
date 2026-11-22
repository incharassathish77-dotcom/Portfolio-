// No percentages on purpose. Grouped as in the worksheet.
export const skillGroups = [
  { id: 'languages', icon: 'code', title: 'Programming languages', note: 'Java is my primary language', size: 'wide',
    items: [{ name: 'Java', primary: true }, { name: 'Python' }, { name: 'C' }, { name: 'C++' }, { name: 'SQL' }] },
  { id: 'web', icon: 'globe', title: 'Web development', size: 'wide',
    items: [{ name: 'HTML5' }, { name: 'CSS3' }, { name: 'JavaScript' }, { name: 'React' }, { name: 'Responsive web design' }] },
  { id: 'core', icon: 'layers', title: 'Core computer science', size: 'third',
    items: [{ name: 'Object-Oriented Programming' }, { name: 'Data Structures and Algorithms' }, { name: 'Problem-solving' }] },
  { id: 'ai', icon: 'spark', title: 'AI and technologies', size: 'third',
    items: [{ name: 'AI fundamentals' }, { name: 'Machine learning (learning)' }, { name: 'Agentic AI concepts' }, { name: 'APIs' }] },
  { id: 'db', icon: 'db', title: 'Databases', size: 'third',
    items: [{ name: 'MySQL' }, { name: 'SQLite' }, { name: 'Supabase' }, { name: 'DBMS' }, { name: 'SQL queries' }] },
  { id: 'tools', icon: 'wrench', title: 'Developer tools', size: 'full',
    items: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'Git Bash' }, { name: 'VS Code' }, { name: 'Figma' }, { name: 'Google AI Studio' }, { name: 'Vercel' }] },
]
