import { DECK_URL } from '../constants';

function DeckSection() {
  return (
    <section className="deck-section" aria-labelledby="deck-heading">
      <div className="container deck-layout">
        <p className="section-kicker">More detail</p>
        <h2 id="deck-heading">See the larger picture.</h2>
        <p>Explore my professional profile and the work behind the ideas.</p>
        <div className="deck-cta">
          <a
            href={DECK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link contact-link--cta"
            aria-label="View pitch deck (opens in new tab)"
          >
            View Deck
          </a>
        </div>
      </div>
    </section>
  );
}

export default DeckSection;