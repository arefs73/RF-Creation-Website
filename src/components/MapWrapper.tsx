'use client';

import dynamic from 'next/dynamic';

const MapWithNoSSR = dynamic(
  () => import('@/components/OfficeMapSection').then((mod) => mod.OfficeMapSection),
  { ssr: false, loading: () => <div className="h-[500px] w-full bg-slate-100 animate-pulse rounded-3xl" /> }
);

export function MapWrapper() {
  return <MapWithNoSSR />;
}
