import expertiseData from '../../data/expertise';
import { practiceId } from '../../data/practiceId';
import ExpertiseHero from '../../components/expertise/ExpertiseHero';
import PracticeList from '../../components/expertise/PracticeList';

// Only the first paragraph of each area is sent to the browser.
const areas = Object.entries(expertiseData).map(([key, value], i) => ({
  id: practiceId(key),
  n: String(i + 1).padStart(2, '0'),
  title: value.title,
  image: value.image,
  text: Array.isArray(value.description) ? value.description[0] : value.description,
}));

export default function OurExpertise() {
  return (
    <>
      <ExpertiseHero />
      <PracticeList areas={areas} />
    </>
  );
}
