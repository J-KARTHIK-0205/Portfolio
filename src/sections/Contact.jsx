import { useState } from 'react';
import { Send } from 'lucide-react';
import Section from '../components/Section.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import { contactForm, links } from '../data/portfolio.js';

const EMPTY = { name: '', email: '', subject: '', message: '' };

function validate({ name, email, subject, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Enter a valid email address, like name@example.com.';
  if (subject.trim().length < 3) errors.subject = 'Enter a subject (at least 3 characters).';
  if (message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.';
  return errors;
}

function Field({ label, name, type = 'text', multiline, value, error, onChange }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Tag
        id={name}
        name={name}
        type={multiline ? undefined : type}
        rows={multiline ? 5 : undefined}
        autoComplete={name === 'name' || name === 'email' ? name : 'off'}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && <p className="error" id={`${name}-error`}>{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] });
    if (status.text) setStatus({ type: '', text: '' });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.elements[first].focus();
      return;
    }

    // 1) A real form service is configured: send and report the actual result.
    if (contactForm.endpoint) {
      setSending(true);
      try {
        const res = await fetch(contactForm.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(String(res.status));
        setValues(EMPTY);
        setStatus({ type: 'ok', text: 'Message sent. Thank you for getting in touch.' });
      } catch {
        setStatus({ type: 'bad', text: "The message couldn't be sent. Check your connection and try again, or email me directly." });
      } finally {
        setSending(false);
      }
      return;
    }

    // 2) No service: hand off to the visitor's email app. Nothing is sent from this page.
        if (links.email) {
      const subject = encodeURIComponent(values.subject);
      const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} (${values.email})`);
      const url = links.email.endsWith('@gmail.com')
        ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(links.email)}&su=${subject}&body=${body}`
        : `mailto:${links.email}?subject=${subject}&body=${body}`;
      window.open(url, '_blank', 'noopener');
      setStatus({ type: 'ok', text: 'A draft should open in a new tab. Press send there to deliver it.' });
      return;
    }

    setStatus({ type: 'bad', text: 'Your message was not sent: this form has no email address set up yet.' });
  };

  return (
    <Section id="contact" title="Contact me" lead="Have an internship, project or question in mind? Write to me.">
      <div className="contact-grid">
        <div className="contact-side">
          <p className="contact-big">I am open to internships and placement opportunities in AI, software and full-stack development.</p>
          <SocialLinks withText />
        </div>
        <form className="card form" onSubmit={onSubmit} noValidate>
          <div className="form-row">
            <Field label="Name" name="name" value={values.name} error={errors.name} onChange={onChange} />
            <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={onChange} />
          </div>
          <Field label="Subject" name="subject" value={values.subject} error={errors.subject} onChange={onChange} />
          <Field label="Message" name="message" multiline value={values.message} error={errors.message} onChange={onChange} />
          <button type="submit" className="btn btn-primary" disabled={sending}>
            <Send size={18} /> {sending ? 'Sending message' : 'Send Message'}
          </button>
          {!contactForm.endpoint && <p className="muted small">This button opens your email app with the message filled in.</p>}
          <p className={`form-status ${status.type}`} role="status">{status.text}</p>
        </form>
      </div>
    </Section>
  );
}
