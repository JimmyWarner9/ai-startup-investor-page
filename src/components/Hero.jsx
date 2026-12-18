import { FOUNDER_BIO } from '../constants';

function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-heading">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> Available for selected projects</p>
          <h1 id="hero-heading">
            I build useful AI
            <em>for real businesses.</em>
          </h1>
          <p className="hero-bio">{FOUNDER_BIO}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">View my work <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="#contact-heading">Let's talk <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-frame">
            <img src="/logo.png" alt="Portrait of Muhammad Hakimi" width="720" height="900" />
          </div>
          <p className="portrait-caption"><span>Based in Malaysia</span><span>AI · Automation · Data</span></p>
        </div>
      </div>
    </section>
  );
}

export default Hero;