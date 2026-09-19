import { FOUNDER_NAME } from '../constants';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#video-heading' },
  { label: 'Contact', href: '#contact-heading' },
];

function Header() {
  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <div className="header-brand">
          <img src="/logo.png" alt="" className="header-logo" width="56" height="56" aria-hidden="true" />
          <span className="header-name">{FOUNDER_NAME}</span>
        </div>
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