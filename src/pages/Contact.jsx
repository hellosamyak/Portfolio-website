import { useState } from 'react';
import PageHeading from '../components/PageHeading.jsx';
import site from '../data/site.js';

const emptyForm = { name: '', email: '', message: '' };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field, value, messages) {
  if (field === 'name' && value.trim().length < 2) return messages.name;
  if (field === 'email' && !emailPattern.test(value.trim())) return messages.email;
  if (field === 'message' && value.trim().length < 15) return messages.message;
  return '';
}

export default function Contact() {
  const contact = site.contact;
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const updateField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validateField(name, value, contact.validation) }));
    setStatus('idle');
    setStatusMessage('');
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setErrors((current) => ({ ...current, [name]: validateField(name, value, contact.validation) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = Object.fromEntries(Object.entries(values).map(([field, value]) => [field, validateField(field, value, contact.validation)]));
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    if (!formEndpoint) {
      setStatus('error');
      setStatusMessage(contact.formUnavailable);
      return;
    }
    setStatus('sending');
    setStatusMessage('');
    try {
      const response = await fetch(formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      if (!response.ok) throw new Error('Formspree request failed');
      setValues(emptyForm);
      setErrors({});
      setStatus('success');
      setStatusMessage(contact.formSuccess);
    } catch {
      setStatus('error');
      setStatusMessage(contact.formError);
    }
  };

  return <main className="content-page page-shell">
    <div className="content-page-inner">
      <PageHeading path="/contact" />
      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {['name', 'email', 'message'].map((field) => <div className="form-field" key={field}>
            <label htmlFor={`contact-${field}`}>{contact.formLabels[field]}</label>
            {field === 'message' ? <textarea id={`contact-${field}`} name={field} value={values[field]} onChange={updateField} onBlur={handleBlur} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `error-${field}` : undefined} rows="5" /> : <input id={`contact-${field}`} name={field} type={field === 'email' ? 'email' : 'text'} autoComplete={field === 'name' ? 'name' : 'email'} value={values[field]} onChange={updateField} onBlur={handleBlur} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `error-${field}` : undefined} />}
            {errors[field] && <span className="field-error" id={`error-${field}`}>{errors[field]}</span>}
          </div>)}
          <button className="contact-submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? contact.formLabels.sending : contact.formLabels.submit}<span aria-hidden="true">↗</span></button>
          {statusMessage && <p className={`form-status form-status-${status}`} role={status === 'error' ? 'alert' : 'status'}>{statusMessage}</p>}
        </form>
        <aside className="contact-direct">
          <p className="eyebrow">Prefer a direct hello?</p>
          <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
          <a className="contact-email" href={`tel:${contact.phone}`}>{contact.phoneLabel}</a>
          <div className="contact-socials">
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
          <a className="contact-resume" href={site.resumeUrl} download>Download résumé <span aria-hidden="true">↓</span></a>
        </aside>
      </div>
    </div>
  </main>;
}
