import { CONTACT_EMAIL, CALENDLY_URL } from '../constants';

function ContactSection() {
  return (
    <section className="contact-section" aria-labelledby="contact-heading">
      <div className="container contact-panel">
        <div>
          <p className="section-kicker">Start a conversation</p>
          <h2 id="contact-heading">Have a project in mind?</h2>
        </div>
        <div className="contact-actions">
          <a href={`mailto:${CONTACT_EMAIL}`} className="button button-light">
            Send an email <span aria-hidden="true">↗</span>
          </a>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link contact-link--cta"
            aria-label="Schedule a meeting on Calendly (opens in new tab)"
          >
            Schedule a Meeting
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;