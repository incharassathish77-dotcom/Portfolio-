import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">Designed and built by Inchara S S. Always learning, always building.</p>
        <p className="footer__copy">© {new Date().getFullYear()} Inchara S S</p>
      </div>
    </footer>
  )
}
