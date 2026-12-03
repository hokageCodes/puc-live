// The firm's role descriptions, word for word. Order of the bullets is as on the live page.
export const FRESH = {
  name: 'Fresh Counsel',
  items: [
    'Minimum of Second Class Upper (2.1) degree from the University and Nigerian Law School',
    '0 to 2 years post-call-to-bar experience',
    'Excellent oral and written communication skills',
    'Basic knowledge of Nigerian laws',
    'Self-confidence and good IT skills',
  ],
};
export const EXPERIENCED = {
  name: 'Experienced Counsel',
  items: [
    'Minimum of Second Class Upper (2.1) degree from University and Nigerian Law School',
    '3 - 5 years practice experience in a reputable law firm',
    'Excellent oral and written communication',
    'Leadership and negotiation skills',
    'Deep knowledge of Nigerian laws',
  ],
};
export const INTERN_NAME = 'Internship Program';

export function Internship({ mail }) {
  return (
    <>
      <p>
        We encourage law students and law graduates to participate in our internship program.
        Interns work in various practice areas, gaining practical experience to complement their theoretical knowledge.
      </p>
      <p>
        Interested individuals should send their application letter and CV to{' '}
        <a href="mailto:careers@paulusoro.com" className={mail}>careers@paulusoro.com</a>.
      </p>
    </>
  );
}
