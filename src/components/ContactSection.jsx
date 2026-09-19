import { CONTACT_EMAIL, CALENDLY_URL } from '../constants';

function ContactSection() {
  return (
    <section className="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading" className="section-title">Contact</h2>
        <div className="contact-links">
          <a href={`mailto:${CONTACT_EMAIL}`} className="contact-link">
            {CONTACT_EMAIL}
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