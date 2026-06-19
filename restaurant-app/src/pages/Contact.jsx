import { useState } from 'react';

// Demonstrates: useState, Form Validation, Conditional Rendering
export default function Contact() {
  const [form, setForm] = useState({ email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const errs = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
      setForm({ email: '', message: '' });
    }
  };

  return (
    <div className="page">
      <h1>Contact Us</h1>
      <p>123 Via Roma, Chennai · Open Tue–Sun, 12pm–11pm</p>

      {sent && <p className="success-text">Thanks! We'll get back to you within a day.</p>}

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </label>
        <label>
          Message
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="How can we help?"
          />
          {errors.message && <span className="error-text">{errors.message}</span>}
        </label>
        <button type="submit" className="btn-primary">Send Message</button>
      </form>
    </div>
  );
}
