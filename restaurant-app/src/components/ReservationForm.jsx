import { useState, useRef, useEffect } from 'react';

const emptyForm = { name: '', date: '', time: '', guests: 1 };

// Demonstrates: useState, useRef, Form Validation, Conditional Rendering
export default function ReservationForm({ onSubmit, editing, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (editing) {
      setForm(editing);
      nameInputRef.current?.focus();
    }
  }, [editing]);

  const validate = (values) => {
    const errs = {};
    if (!values.name.trim()) errs.name = 'Name is required.';
    if (!values.date) errs.date = 'Please choose a date.';
    else if (new Date(values.date) < new Date(new Date().toDateString())) {
      errs.date = 'Date cannot be in the past.';
    }
    if (!values.time) errs.time = 'Please choose a time.';
    if (!values.guests || values.guests < 1 || values.guests > 20) {
      errs.guests = 'Guests must be between 1 and 20.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'guests' ? Number(value) : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      onSubmit(form);
      setForm(emptyForm);
    }
  };

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <h3>{editing ? 'Edit Reservation' : 'Book a Table'}</h3>

      <label>
        Name
        <input
          ref={nameInputRef}
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </label>

      <label>
        Date
        <input type="date" name="date" value={form.date} onChange={handleChange} />
        {errors.date && <span className="error-text">{errors.date}</span>}
      </label>

      <label>
        Time
        <input type="time" name="time" value={form.time} onChange={handleChange} />
        {errors.time && <span className="error-text">{errors.time}</span>}
      </label>

      <label>
        Guests
        <input type="number" name="guests" min="1" max="20" value={form.guests} onChange={handleChange} />
        {errors.guests && <span className="error-text">{errors.guests}</span>}
      </label>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editing ? 'Save Changes' : 'Reserve Table'}
        </button>
        {editing && (
          <button type="button" className="btn-secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
