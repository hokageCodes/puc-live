import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getImageUrl } from '../../../lib/getImageUrl';
import PeopleDetailOptions from '../../../components/people/PeopleDetailOptions';

async function getStaffDetail(id) {
  const baseUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app').replace(/\/$/, '');

  try {
    const res = await fetch(`${baseUrl}/api/public/staff/${encodeURIComponent(id)}`, { cache: 'no-store' });
    if (res.status === 404 || res.status === 400) return { kind: 'not-found' };
    if (!res.ok) return { kind: 'unavailable' };

    const staff = await res.json();
    if (!staff || typeof staff !== 'object' || !staff.firstName) return { kind: 'not-found' };
    return { kind: 'ok', staff };
  } catch {
    return { kind: 'unavailable' };
  }
}

export default async function StaffDetailPage({ params }) {
  const { id } = await params;
  const result = await getStaffDetail(id);

  if (result.kind === 'not-found') notFound();
  if (result.kind === 'unavailable') {
    return (
      <div className="min-h-[65vh] bg-[#f7f7f4] px-5 pb-20 pt-40 text-center text-[#153e32]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#66776e]">People at PUC</p>
        <h1 className="mt-4 font-serif text-4xl">Profile temporarily unavailable</h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-[#46574f]">
          We couldn’t load this profile right now. Please try again in a moment.
        </p>
        <Link href="/people" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-[#07533d] px-6 font-medium text-white hover:bg-[#063f30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07533d]">
          Back to our people
        </Link>
      </div>
    );
  }

  const { staff } = result;
  const practiceAreas = Array.isArray(staff.practiceAreas)
    ? staff.practiceAreas
        .map((area) => (typeof area === 'object' && area !== null ? area.name : area))
        .filter((area) => typeof area === 'string' && area.trim())
    : [];

  return (
    <PeopleDetailOptions
      staff={staff}
      imageUrl={staff.profilePhoto ? getImageUrl(staff.profilePhoto) : ''}
      practiceAreas={practiceAreas}
    />
  );
}
