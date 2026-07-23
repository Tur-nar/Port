const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="brand-mark" href="#home" aria-label="Back to home">
          <span>TT</span>
          <span className="brand-pulse" aria-hidden="true" />
        </a>
        <p>Designed and engineered by Timmy Turner.</p>
        <a href="#home" className="back-to-top">
          Back to top <i className="bx bx-up-arrow-alt" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
