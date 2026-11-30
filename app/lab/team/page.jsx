import Switcher from './Switcher';
import { getLeaders } from './data';

export default async function TeamLab() {
  return <Switcher people={await getLeaders()} />;
}
