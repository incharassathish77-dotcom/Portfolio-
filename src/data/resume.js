import resumePreview from '../assets/resume/preview.jpg'

// Auto-detects your resume: drop one PDF into src/assets/resume/ (any file name).
// If no PDF is there, the Resume buttons stay hidden, so there is never a dead link.
const found = import.meta.glob('../assets/resume/*.pdf', { eager: true, query: '?url', import: 'default' })

export const resumeUrl = Object.values(found)[0] || null
export const resumeFileName = 'Inchara_S_S_Resume.pdf' // name the visitor's download is saved as

// A picture of page 1, rendered from the PDF. Shown where the browser cannot display PDFs inline.
// If you replace the resume PDF, replace preview.jpg with a fresh picture of its first page.
export { resumePreview }
