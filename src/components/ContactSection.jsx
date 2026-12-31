import { LINKEDIN_URL, GITHUB_URL } from '../constants';

function ContactSection() {
  return (
    <section className="contact-section" aria-labelledby="contact-heading">
      <div className="container contact-panel">
        <div>
          <p className="section-kicker">Start a conversation</p>
          <h2 id="contact-heading">Have a project in mind?</h2>
        </div>
        <div className="contact-actions">
          <a href={LINKEDIN_URL} className="button button-light">
            Connect on LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link contact-link--cta"
            aria-label="Browse projects on GitHub (opens in new tab)"
          >
            Browse GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;