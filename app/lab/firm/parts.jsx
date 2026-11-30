import Image from 'next/image';
import { LIBRARY } from './content';

export function Library({ sizes = '100vw' }) {
  return <Image src={LIBRARY} alt="Law reports in the firm's library" fill sizes={sizes} style={{ objectFit: 'cover', objectPosition: '50% 70%' }} />;
}
