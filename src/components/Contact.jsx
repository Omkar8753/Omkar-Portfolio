import { useRef, useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiLoader } from 'react-icons/fi';
import { profile } from '../data/profile.js';
import { validateContact } from '../utils/validation.js';
import Section from './Section.jsx';
import SocialLinks from './SocialLinks.jsx';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const EMPTY = { name: '', email: '', message: '' };

export default function Contact({ notify }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const submissionInProgress = useRef(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submissionInProgress.current) return;

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      notify('error', 'Please fix the highlighted fields.');
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    if (!ACCESS_KEY) {
      notify('error', 'The contact form is not configured. Add VITE_WEB3FORMS_ACCESS_KEY to your .env file.');
      return;
    }

    submissionInProgress.current = true;
    setSending(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${values.name.trim()}`,
          from_name: values.name.trim(),
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          botcheck: '',
        }),
      });
      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error('The form service returned an invalid response.');
      }
      if (!res.ok || data?.success !== true) {
        throw new Error(data?.message || 'The form service could not process your message.');
      }
      notify('success', 'Message sent. Thank you, I will reply soon.');
      setValues(EMPTY);
      setErrors({});
    } catch (error) {
      const reason = error instanceof TypeError
        ? 'A network error prevented the message from being sent.'
        : error instanceof Error
          ? error.message
          : 'An unexpected error prevented the message from being sent.';
      notify('error', `${reason} Please try again or email ${profile.contactEmail} directly.`);
    } finally {
      submissionInProgress.current = false;
      setSending(false);
    }
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={`c-${name}`}>{label}</label>
      {props.as === 'textarea' ? (
        <textarea id={`c-${name}`} name={name} rows="5" value={values[name]} onChange={onChange}
          aria-invalid={errors[name] ? 'true' : 'false'} aria-describedby={errors[name] ? `c-${name}-err` : undefined}
          required disabled={sending} placeholder={props.placeholder} />
      ) : (
        <input id={`c-${name}`} name={name} type={props.type || 'text'} value={values[name]} onChange={onChange}
          autoComplete={props.autoComplete} aria-invalid={errors[name] ? 'true' : 'false'}
          aria-describedby={errors[name] ? `c-${name}-err` : undefined} required disabled={sending} placeholder={props.placeholder} />
      )}
      {errors[name] && (
        <p className="field__error" id={`c-${name}-err`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <Section id="contact" title="Get in Touch" subtitle="Open to collaboration, freelance work, or just a hello.">
      <div className="contact">
        <div className="contact__info">
          <ul className="contact__list">
            <li>
              <FiMail aria-hidden="true" /> <a href={`mailto:${profile.contactEmail}`}>{profile.contactEmail}</a>
            </li>
            <li>
              <FiPhone aria-hidden="true" /> <a href={`tel:+91${profile.phone}`} aria-label="Call 8454841104">{profile.phone}</a>
            </li>
            <li>
              <FiMapPin aria-hidden="true" /> {profile.location}
            </li>
          </ul>
          <SocialLinks contact />
        </div>

        <form className="contact__form" onSubmit={onSubmit} noValidate aria-busy={sending}>
          <div className="contact__row">
            {field('name', 'Your name', { autoComplete: 'name', placeholder: 'Your name' })}
            {field('email', 'Your email', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
          </div>
          {field('message', 'Message', { as: 'textarea', placeholder: 'How can I help?' })}
          <button type="submit" className="btn btn--primary" disabled={sending}>
            {sending ? (
              <>
                <FiLoader className="spin" aria-hidden="true" /> Sending...
              </>
            ) : (
              <>
                Send message <FiSend aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </Section>
  );
}
