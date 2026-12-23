import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { ArrowUpRightIcon, CheckCircleIcon, MailIcon } from '../components/Icons';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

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

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              placeholder="Recruiter or team name"
              required
            />
            {errors.name && (
              <p id="contact-name-error" className="field-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              placeholder="you@company.com"
              required
            />
            {errors.email && (
              <p id="contact-email-error" className="field-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="Role details, internship timeline, or project question..."
              required
            />
            {errors.message && (
              <p id="contact-message-error" className="field-error" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit">
              Send Message
            </button>
            <span className="form-note">
              Frontend validation active (API integration in Milestone 2).
            </span>
          </div>

          {submitted && (
            <div className="form-success" role="status">
              <CheckCircleIcon />
              <span>
                Message validated locally. In Milestone 2, this will submit directly to{' '}
                <code>POST /api/contact</code>.
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
