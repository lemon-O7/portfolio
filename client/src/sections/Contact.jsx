import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { ArrowUpRightIcon, CheckCircleIcon, MailIcon } from '../components/Icons';
import './Contact.css';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
  website: '',
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  const validate = (values) => {
    const nextErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!name) {
      nextErrors.name = 'Please enter your name.';
    } else if (name.length > 100) {
      nextErrors.name = 'Name must be 100 characters or fewer.';
    }

    if (!email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!message) {
      nextErrors.message = 'Please enter a message.';
    } else if (message.length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    } else if (message.length > 2000) {
      nextErrors.message = 'Message must be 2000 characters or fewer.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitMessage) {
      setSubmitMessage('');
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitMessage('');
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.fields && typeof data.fields === 'object') {
          setErrors(data.fields);
        }
        setSubmitError(data?.error || 'Could not send message. Please try again.');
        return;
      }

      setSubmitMessage(data?.message || 'Message received. Thank you for reaching out.');
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError(
        `Unable to reach the server. You can email directly at ${PROFILE.contact.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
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
          <div className="honeypot-field" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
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
              maxLength={254}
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
              maxLength={2000}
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
            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
            <span className="form-note">
              Messages are sent directly via <code>POST /api/contact</code>.
            </span>
          </div>

          {submitError && (
            <div className="form-error" role="alert">
              <span>{submitError}</span>
            </div>
          )}

          {submitMessage && (
            <div className="form-success" role="status">
              <CheckCircleIcon />
              <span>{submitMessage}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
