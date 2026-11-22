<div align="center">

# ✨ Inchara S S — Portfolio

### A personal portfolio showcasing my skills, projects, certifications, and creative journey.

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-Visit%20Website-ff4d8d?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-roan-one-97.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)

</div>

## 🚀 About This Project

This portfolio reflects my learning journey, creativity, and passion for technology and AI. It presents my profile, educational journey, strengths, skills, projects, hackathons, certifications, hobbies, goals, and contact information in a modern, responsive experience.

The top navigation bar appears as you scroll beyond the Home screen.

## 🌐 Live Demo

**Visit the portfolio:** https://portfolio-roan-one-97.vercel.app

## 🛠️ Technologies Used

- **React 19** — Component-based user interface
- **Vite** — Fast development and production builds
- **JavaScript (ES Modules)** — Application logic
- **CSS** — Responsive layouts, themes, spacing, and animations
- **Google Fonts** — Fraunces and Manrope variable fonts
- **Vercel** — Live deployment

## ✨ Features

- Home, About, and Educational Journey sections
- Interactive journey timeline
- Strengths and skill showcase
- Project cards with detailed project views
- Hackathons and workshop experiences
- Certifications gallery
- Hobbies and future goals
- Social links and resume download
- Responsive design and animated scrolling
- Theme-ready, modular styling

## 📸 Add Your Photo

Add your photograph to:

```text
src/assets/images/profile.jpg
```

`.jpeg`, `.png`, and `.webp` files are also detected automatically. A portrait with the head in the upper half of the image works best (recommended 4:5 ratio).

## ▶️ Run Locally

**Requirements:** Node.js 18 or newer

```bash
# Clone the repository
git clone https://github.com/incharassathish77-dotcom/Portfolio-.git
cd Portfolio-

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

## 📦 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## ✏️ Where to Edit

| Content | File |
| --- | --- |
| Name, role, intro, and welcome text | `src/data/site.js` |
| Social links | `src/data/site.js` |
| Section order and menu labels | `src/data/sections.js` |
| Colours and design tokens | `src/styles/variables.css` |
| Home layout and animation | `src/sections/Home/home.css` |
| Photo frame | `src/styles/photo.css` |
| Journey chapters | `src/data/journey.js` |
| Skills | `src/data/skills.js` |
| Projects and project details | `src/data/projects.js` |
| Hackathons and workshops | `src/data/experiences.js` |
| Certifications | `src/data/certifications.js` |
| Educational journey | `src/data/education.js` |
| Hobbies and goals | `src/data/interests.js` |

## 📁 Project Structure

```text
src/
├── components/       # Reusable UI components
├── sections/         # Page sections
├── data/             # Portfolio content and section configuration
├── hooks/            # Theme, scroll, and active-section logic
├── styles/           # Global styles and design tokens
└── assets/
    └── images/       # Profile photos and certificate images
```

## 📄 Resume

Place one PDF resume inside:

```text
src/assets/resume/
```

The **Resume** button and **Download Resume** button appear automatically when a PDF is added.

## 🗓️ Sorting Entries

Entries in `src/data/experiences.js` and `src/data/certifications.js` are sorted newest first using `date` or `iso` values in `YYYY-MM-DD` format. Entries without dates appear after dated entries.

---

<div align="center">

Made with ❤️ by **Inchara S S**

</div>
