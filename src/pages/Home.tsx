import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { RoomsSection } from '../components/sections/RoomsSection';
import { PromoCards } from '../components/sections/PromoCards';
import { Location } from '../components/sections/Location';
import { ContactForm } from '../components/sections/ContactForm';
import { Faq } from '../components/sections/Faq';
import { GoralskiDivider } from '../components/ui/Icons';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Pokoje u Magdy – Noclegi w Zakopanem blisko Krupówek</title>
        <meta 
          name="description" 
          content="Komfortowe pokoje w Zakopanem. Świetna lokalizacja blisko Krupówek i dworca, parking na posesji oraz rodzinna atmosfera. Zapytaj o wolny termin." 
        />
        <link rel="canonical" href="https://pokojeumagdy.pl/" />
        {/* JSON-LD for Local Business */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "LodgingBusiness",
              "name": "Pokoje u Magdy",
              "description": "Komfortowe pokoje w Zakopanem blisko Krupówek",
              "image": "https://pokojeumagdy.pl/images/hero/hero.png",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "ul. Kamieniec 4A",
                "addressLocality": "Zakopane",
                "postalCode": "34-500",
                "addressCountry": "PL"
              },
              "telephone": "+48 508 923 096",
              "priceRange": "$$"
            }
          `}
        </script>
      </Helmet>

      <Hero />
      <About />
      <GoralskiDivider />
      <RoomsSection />
      <GoralskiDivider />
      <PromoCards />
      <GoralskiDivider />
      <Location />
      <GoralskiDivider />
      <ContactForm />
      <Faq />
    </>
  );
}
