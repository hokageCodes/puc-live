import Image from 'next/image';
import s from './FirmHero.module.css';

export default function FirmHero() {
  return (
    <div className={s.section}>
      <div className={s.hero}>
        <div className={s.photo}>
          <Image src="/assets/img/Careers1.webp" alt="Paul Usoro & Co Law Office" fill priority sizes="100vw" />
        </div>
        <h1 className={s.tab}>About Paul Usoro &amp;&nbsp;Co.</h1>
      </div>
      <div className={s.copy}>
        <p>
          Paul Usoro &amp; Co. (&quot;PUC&quot;) is a leading full-service law firm, providing top-notch legal services to both local and international clients.
        </p>
        <p>
          We hold our clients in high esteem, providing them with sound legal advice and innovative business solutions. Strategically located in Lagos, Abuja, and Uyo, PUC has developed a reputation for solving complex legal and commercial issues across borders.
        </p>
        <p>
          In furtherance of our drive to deliver first-in-class services to our clients, our team of lawyers, well versed in existing and emerging areas of law, current global trends, regulatory and operational frameworks for businesses are ready to be deployed for the attainment of our clients&rsquo; goals.
        </p>
      </div>
    </div>
  );
}
