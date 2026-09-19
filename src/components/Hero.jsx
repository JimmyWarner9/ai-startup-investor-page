import { FOUNDER_NAME, FOUNDER_BIO } from '../constants';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <h1 id="hero-heading" className="hero-name">{FOUNDER_NAME}</h1>
        <p className="hero-bio">{FOUNDER_BIO}</p>
      </div>
    </section>
  );
}

export default Hero;