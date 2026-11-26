# Inchara S S – Portfolio (React + Vite)

Sections, in page order: Home, About, Education, Technical Skills ("What I Work With"), Projects,
Hackathons & Experience, Certifications, My Journey, Life Beyond Learning, Resume and Contact.
The top bar is hidden on the Home screen and appears once you scroll.

## Run on localhost

Requires Node.js 18+ (https://nodejs.org).

```bash
cd inchara-portfolio
npm install
npm run dev
```

Open http://localhost:5173 (it opens automatically).

## Add your photo

Save your photograph as `src/assets/images/profile.jpg`
(`.jpeg`, `.png` or `.webp` also work). It is detected automatically.
A portrait with your head in the upper half works best (4:5 ratio).

## Where to edit things

| What                              | File                              |
| --------------------------------- | --------------------------------- |
| Name, role, intro, welcome lines  | `src/data/site.js`                |
| Social links                      | `src/data/site.js`                |
| Section order and menu labels     | `src/data/sections.js`            |
| Colours, fonts, spacing tokens    | `src/styles/variables.css`        |
| Home layout and animation         | `src/sections/Home/home.css`      |
| Photo frame                       | `src/styles/photo.css`            |
| Journey chapters                  | `src/data/journey.js`             |
| Skills (nine cards)               | `src/data/skills.js`              |
| Projects (7, with details view)   | `src/data/projects.js`            |
| Hackathons and workshops          | `src/data/experiences.js`         |
| Certificates (images in assets)   | `src/data/certifications.js`      |
| Educational journey               | `src/data/education.js`           |
| Hobbies, goals                    | `src/data/interests.js`           |

## Structure

```
src/
  components/   reusable UI (Navbar, MenuPanel, PhotoFrame, SocialLinks, ...)
  sections/     one folder per page section (Home done)
  data/         content and section config
  hooks/        theme, scroll progress, active section
  styles/       external CSS, one file per component + tokens
  assets/images/  put profile.jpg here
```

## Resume

Put your resume PDF in `src/assets/resume/` (any file name, only one PDF) and replace `preview.jpg` there
with a picture of its first page (used where the browser cannot show PDFs inline).
A "Resume" button then appears in the top bar and a "Download Resume" button in Contact.
Until a PDF is added, both buttons stay hidden.

## Dates and sorting

Hackathons (`src/data/experiences.js`) and certificates (`src/data/certifications.js`) are sorted
newest first from the `date` / `iso` field (YYYY-MM-DD). Entries without a date are listed after the dated ones.

## Logo

The header logo is the `IS` monogram in `src/components/Logo.jsx` (colours follow the theme). The browser-tab icon is `public/favicon.svg`.
