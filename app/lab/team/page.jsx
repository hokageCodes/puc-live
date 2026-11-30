import Switcher from './Switcher';
import { fetchLeaders } from '../../../components/sections/teamData';

export default async function TeamLab() {
  return <Switcher people={await fetchLeaders({ next: { revalidate: 300 } })} />;
}
