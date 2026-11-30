/* eslint-disable react/prop-types */
"use client"
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { apiConfig } from '../utils/api';

const questions = [
  { id: 1, label: "What's your name?", field: 'name' },
  { id: 2, label: "What’s your legal concern, {name}?", field: 'concern' },
  { id: 3, label: "Can we follow-up with an email?", field: 'email' },
];

const ContactModal = ({ closeModal }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: '', concern: '', email: '' });
  const [loading, setLoading] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeModal]);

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

  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      closeModal();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center pl-4 pr-4 -mt-24"
      onClick={handleBackdropClick}
    >
      <AnimatePresence>
        <motion.div
          ref={modalRef}
          className="relative bg-white p-8 rounded-md shadow-lg w-full max-w-md"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
        >
          <button
            className="absolute top-4 right-4 text-gray-600"
            onClick={closeModal}
          >
            ✕
          </button>

          {step < questions.length ? (
            <motion.form
              key={step}
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <label className="block text-xl font-bold mb-4 text-[#01553d]">
                {questions[step].label.replace('{name}', formData.name || '')}
              </label>
              <input
                type={questions[step].field === 'email' ? 'email' : 'text'}
                required
                pattern={questions[step].field === 'email' ? undefined : '.*\\S.*'}
                maxLength={{ name: 120, concern: 3000, email: 254 }[questions[step].field]}
                name={questions[step].field}
                value={formData[questions[step].field]}
                onChange={handleChange}
                className="w-full p-2 border rounded mb-4 text-[#01553d] text-xl"
              />
              <button
                type="submit"
                className={`bg-[#01553d] text-white text-xl px-8 py-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={loading}
              >
                {loading ? 'Submitting...' : step < questions.length - 1 ? 'Next' : 'Submit'}
              </button>
            </motion.form>
          ) : (
            <div className="text-center">
              <p className="text-lg mb-4">
                Thank you, {formData.name}. We will be in touch soon.
              </p>
              <button
                onClick={closeModal}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Close
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ContactModal;
