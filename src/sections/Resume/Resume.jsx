import { useMemo } from 'react'
import { resumeUrl, resumePreview } from '../../data/resume'
import SectionHeader from '../../components/SectionHeader'
import ResumeButton from '../../components/ResumeButton'
import './resume.css'

export default function Resume() {
  // Browsers that can show PDFs inline get the real PDF; others (most phones) get a picture of page 1.
  const canEmbed = useMemo(
    () => !!resumeUrl && !resumeUrl.startsWith('data:') && navigator.pdfViewerEnabled !== false,
    [],
  )
  if (!resumeUrl) return null

  const image = (
    <a className="rframe__link" href={resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Open the resume PDF in a new tab">
      <img src={resumePreview} alt="Preview of Inchara S S's resume, page 1" loading="lazy" />
    </a>
  )

  return (
    <section id="resume" className="section resume" aria-labelledby="resume-title">
      <div className="container resume__inner">
        <SectionHeader id="resume-title" title="My resume" />

        <div className="rframe">
          {canEmbed ? (
            <object className="rframe__pdf" data={`${resumeUrl}#toolbar=0&navpanes=0&view=FitH`} type="application/pdf" aria-label="Resume PDF preview">
              {image}
            </object>
          ) : image}
        </div>

        <div className="resume__action">
          <ResumeButton variant="solid" label="Download Resume" />
        </div>
      </div>
    </section>
  )
}
