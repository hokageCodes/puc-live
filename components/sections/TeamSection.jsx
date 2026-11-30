import TeamLineup from './TeamLineup';
import { fetchLeaders } from './teamData';

// Rendered on the server and refreshed every five minutes, so CMS edits still appear.
export default async function TeamSection() {
  return <TeamLineup initialPeople={await fetchLeaders({ next: { revalidate: 300 } })} />;
}
