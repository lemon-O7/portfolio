import { PROFILE } from '../data/profile';
import { ArrowUpRightIcon, MailIcon } from '../components/Icons';
import './Contact.css';

export function Contact() {
  return (
    <section id="contact" className="section-block" aria-labelledby="contact-heading">
      <div className="section-header">
        <h2 id="contact-heading" className="section-title">
          Contact
        </h2>
        <p className="section-lead">
          Open to software engineering, full-stack, and AI/ML internship opportunities.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3 className="contact-subheading">Direct Channels</h3>
          <p className="contact-copy">
            Feel free to reach out by email or connect on GitHub and LinkedIn.
          </p>

          <ul className="contact-channel-list">
            <li>
              <a href={`mailto:${PROFILE.contact.email}`} className="channel-link">
                <MailIcon />
                <span>{PROFILE.contact.email}</span>
              </a>
            </li>
            <li>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="channel-link"
              >
                <span>GitHub · lemon-O7</span>
                <ArrowUpRightIcon />
              </a>
            </li>
            <li>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="channel-link"
              >
                <span>LinkedIn · sarthakupad</span>
                <ArrowUpRightIcon />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
