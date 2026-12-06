import s from './ContactHero.module.css';

// A full green slab: the message, the line beneath it, and the button that opens the enquiry form.
export default function ContactHero({ onContact }) {
  return (
    <section className={s.section}>
      <h1>For further enquiries, send us a message</h1>
      <div className={s.side}>
        <p>We are always available to assist you with any questions. Reach out and we will get back to you shortly.</p>
        <button type="button" onClick={onContact}>Contact Us <span aria-hidden="true">→</span></button>
      </div>
    </section>
  );
}
