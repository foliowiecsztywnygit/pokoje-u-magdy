import { Helmet } from 'react-helmet-async';
import { Rooms } from '../components/sections/Rooms';

export default function RoomsPage() {
  return (
    <div className="pt-24">
      <Helmet>
        <title>Nasze Pokoje | Pokoje u Magdy Zakopane</title>
        <meta name="description" content="Poznaj nasze komfortowe pokoje w Zakopanem. Oferujemy pokoje 2, 3 osobowe oraz rodzinne. Sprawdź dostępność i zarezerwuj swój nocleg blisko Krupówek." />
      </Helmet>
      <Rooms />
    </div>
  );
}
