import { FOUNDER_NAME } from '../constants';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact-heading' },
];

function Header() {
  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <a className="header-brand" href="#hero" aria-label={`${FOUNDER_NAME}, home`}>
          <span className="header-mark">MH</span>
          <span className="header-name">{FOUNDER_NAME}</span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="nav-link">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;