import { PROFILE } from '../data/profile';
import { ArrowUpRightIcon } from './Icons';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-left">
          <p className="footer-name">{PROFILE.name}</p>
          <p className="footer-edu">
            {PROFILE.education.degree} · {PROFILE.education.institution}
          </p>
        </div>

        <ul className="footer-links">
          <li>
            <a href={`mailto:${PROFILE.contact.email}`}>
              {PROFILE.contact.email}
            </a>
          </li>
          <li>
            <a href={PROFILE.contact.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRightIcon />
            </a>
          </li>
          <li>
            <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRightIcon />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
