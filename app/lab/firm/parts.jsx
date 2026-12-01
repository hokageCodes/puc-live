import Image from 'next/image';
import { ART } from './content';

export function Art({ sizes = '100vw', position = '50% 50%', className }) {
  return <Image src={ART} alt="" fill sizes={sizes} className={className} style={{ objectFit: 'cover', objectPosition: position }} />;
}
