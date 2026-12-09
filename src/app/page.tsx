import { Hero } from '@/components/Hero';
import Script from 'next/script';

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'RF Craft',
    image: 'https://rfcraft.example.com/logo.png', // Fallback URL
    '@id': 'https://rfcraft.example.com',
    url: 'https://rfcraft.example.com',
    telephone: '+31614167492',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Burgersdijkstraat 20',
      addressLocality: "'s-Gravenhage",
      postalCode: '2522WE',
      addressCountry: 'NL'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 52.0620, // Approx for The Hague
      longitude: 4.3180
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday'
      ],
      opens: '09:00',
      closes: '18:00'
    }
  };

  return (
    <>
      <Script
        id="schema-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
    </>
  );
}
