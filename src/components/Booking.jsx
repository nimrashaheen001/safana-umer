import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '../utils.js';

export default function Booking() {
  const [form, setForm] = useState({
    name: '',
    date: '',
    pkg: 'Bridal — Full Day',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // TODO: wire this up to your booking backend / email service
    // (e.g. Formspree, EmailJS, or your own API endpoint).
  };

  return (
    <section className="booking" id="book">
      <div className="wrap">
        <div>
          <motion.p className="eyebrow" {...fadeUp(0)}>Reserve Your Date</motion.p>

          <motion.h2 className="booking-heading" {...fadeUp(0.08)}>
            Wedding dates fill<br />quietly, and early
          </motion.h2>

          <motion.p className="booking-copy" {...fadeUp(0.16)}>
            Share your wedding date and the package you have in mind, and the studio will follow up
            within a day to arrange your trial sitting.
          </motion.p>

          <motion.div {...fadeUp(0.22)}>
            <div className="contact-row">
              <div className="contact-label">Studio</div>
              <div className="contact-value">Safana Umer Bridal Atelier, Islamabad</div>
            </div>
            <div className="contact-row">
              <div className="contact-label">Phone</div>
              <div className="contact-value">+92 300 000 0000</div>
            </div>
            <div className="contact-row">
              <div className="contact-label">Instagram</div>
              <div className="contact-value">@safanaumer</div>
            </div>
          </motion.div>
        </div>

        <motion.form className="form-grid" onSubmit={onSubmit} {...fadeUp(0.1)}>
          {submitted && (
            <motion.div
              className="submitted-msg"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Thank you, {form.name || 'there'}. Your enquiry for {form.date || 'your date'} has
              been noted — the studio will reach out shortly.
            </motion.div>
          )}

          <div className="field half">
            <label>Your Name</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={onChange('name')}
              placeholder="Full name"
            />
          </div>

          <div className="field half">
            <label>Wedding Date</label>
            <input required type="date" value={form.date} onChange={onChange('date')} />
          </div>

          <div className="field">
            <label>Package</label>
            <select value={form.pkg} onChange={onChange('pkg')}>
              <option>Bridal — Full Day</option>
              <option>Bridal — Makeup Only</option>
              <option>Mehndi Styling</option>
              <option>Guest / Family Styling</option>
            </select>
          </div>

          <div className="field">
            <label>Message</label>
            <textarea
              value={form.message}
              onChange={onChange('message')}
              placeholder="Tell us about your day..."
            />
          </div>

          <div className="field">
            <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
              Send Enquiry
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
