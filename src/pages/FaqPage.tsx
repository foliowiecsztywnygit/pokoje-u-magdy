import { Helmet } from 'react-helmet-async';
import { Faq } from '../components/sections/Faq';

export default function FaqPage() {
  return (
    <div className="pt-24">
      <Helmet>
        <title>FAQ | Pokoje u Magdy Zakopane</title>
        <meta name="description" content="FAQ: parking, zameldowanie, Wi‑Fi, płatności i praktyczne informacje o pobycie. Sprawdź odpowiedzi przed rezerwacją noclegu w Zakopanem." />
      </Helmet>
      <Faq />
    </div>
  );
}

