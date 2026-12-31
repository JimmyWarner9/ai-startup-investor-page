import { LINKEDIN_URL } from '../constants';

function DeckSection() {
  return (
    <section className="deck-section" aria-labelledby="deck-heading">
      <div className="container deck-layout">
        <p className="section-kicker">More detail</p>
        <h2 id="deck-heading">See the larger picture.</h2>
        <p>Explore my professional profile and the work behind the ideas.</p>
        <div className="deck-cta">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link contact-link--cta"
            aria-label="View LinkedIn profile (opens in new tab)"
          >
            View LinkedIn profile
          </a>
        </div>
      </div>
    </section>
  );
}

export default DeckSection;