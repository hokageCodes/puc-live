/* eslint-disable react/prop-types */
"use client"
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { apiConfig } from '../utils/api';
import s from './ContactModal.module.css';

const questions = [
  { id: 1, label: "What's your name?", field: 'name' },
  { id: 2, label: "What’s your legal concern, {name}?", field: 'concern' },
  { id: 3, label: "Can we follow-up with an email?", field: 'email' },
];

const MAX = { name: 120, concern: 3000, email: 254 };

const ContactModal = ({ closeModal }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: '', concern: '', email: '' });
  const [loading, setLoading] = useState(false);
  const panel = useRef(null);
  const field = useRef(null);
  const opener = useRef(null);

  // Remember what opened the form so focus can go back to it.
  useEffect(() => {
    opener.current = document.activeElement;
    return () => opener.current?.focus?.();
  }, []);

  // Escape closes; Tab stays inside the form.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key !== 'Tab' || !panel.current) return;
      const items = [...panel.current.querySelectorAll('button, input, textarea, a[href]')].filter((el) => !el.disabled);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeModal]);

  // Each question takes the keyboard when it appears.
  useEffect(() => { field.current?.focus(); }, [step]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Native form validation runs before this, so each step is non-empty.
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < questions.length - 1) {
      setStep(step + 1);
      return;
    }

    setLoading(true);
    try {
      const base = apiConfig.baseUrl.replace(/\/$/, '');
      const res = await fetch(`${base}/api/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error(`Enquiry failed: ${res.status}`);

      toast.success('Your message has been submitted successfully!');
      closeModal();
    } catch (error) {
      console.error('Error submitting form data:', error);
      toast.error('There was an error submitting your form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const q = questions[step];
  const label = q.label.replace('{name}', formData.name || '');
  const isLast = step === questions.length - 1;

  return (
    <div
      className={s.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-question"
      onMouseDown={(e) => { if (e.target === e.currentTarget) closeModal(); }}
    >
      <div ref={panel} className={s.panel}>
        <div className={s.top}>
          <div className={s.steps} aria-hidden="true">
            {questions.map((item, i) => <i key={item.id} data-done={i <= step} />)}
          </div>
          <button type="button" className={s.close} onClick={closeModal} aria-label="Close">
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <form key={step} onSubmit={handleSubmit} className={s.form}>
          <label id="contact-question" htmlFor="contact-field" className={s.label}>{label}</label>
          {q.field === 'concern' ? (
            <textarea
              id="contact-field"
              ref={field}
              required
              rows={5}
              maxLength={MAX.concern}
              name={q.field}
              value={formData[q.field]}
              onChange={handleChange}
              className={s.input}
            />
          ) : (
            <input
              id="contact-field"
              ref={field}
              type={q.field === 'email' ? 'email' : 'text'}
              required
              pattern={q.field === 'email' ? undefined : '.*\\S.*'}
              maxLength={MAX[q.field]}
              name={q.field}
              value={formData[q.field]}
              onChange={handleChange}
              autoComplete={q.field === 'email' ? 'email' : 'name'}
              className={s.input}
            />
          )}
          <div className={s.actions}>
            {step > 0 && (
              <button type="button" className={s.back} onClick={() => setStep(step - 1)} disabled={loading}>
                <span aria-hidden="true">←</span> Back
              </button>
            )}
            <button type="submit" className={s.next} disabled={loading}>
              {loading ? 'Submitting...' : isLast ? 'Submit' : 'Next'} {!loading && <span aria-hidden="true">→</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;
