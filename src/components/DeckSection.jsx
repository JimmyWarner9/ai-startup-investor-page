import { DECK_URL } from '../constants';

function DeckSection() {
  return (
    <section className="deck-section" aria-labelledby="deck-heading">
      <div className="container">
        <h2 id="deck-heading" className="section-title">Pitch Deck</h2>
        <div className="deck-cta contact-links">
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