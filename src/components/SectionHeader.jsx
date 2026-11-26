import '../styles/section.css'

// Shared heading block for every section: kicker, title, optional lead.
export default function SectionHeader({ id, kicker, title, lead }) {
  return (
    <header className="shead">
      {kicker && <p className="shead__kicker">{kicker}</p>}
      <h2 id={id} className="shead__title">{title}</h2>
      {lead && <p className="shead__lead">{lead}</p>}
    </header>
  )
}
