import { FadeIn } from '../ui/FadeIn';
import { Button } from '../ui/Button';
import { RotatingRozeta } from '../ui/Icons';
import { AppImage } from '../ui/AppImage';
import { Link } from 'react-router-dom';

export function About() {
  return (
    <section className="relative py-24 overflow-hidden bg-background">
      <RotatingRozeta className="w-[800px] h-[800px] -right-[400px] top-1/2 -translate-y-1/2" />
      
      <div className="container relative z-10">
        <div className="bg-background-card rounded-lg shadow-card overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center">
            <FadeIn>
              <h3 className="text-3xl md:text-5xl font-heading text-foreground-heading mb-6 leading-tight">
                WITAJ W SERCU TATR
              </h3>
              <div className="prose prose-lg text-foreground-body font-body leading-relaxed max-w-none mb-10">
                <p className="mb-4">
                  Szukasz idealnego miejsca na wypoczynek w górach? Właśnie je znalazłeś. Nasz obiekt to połączenie komfortowych noclegów w Tatrach, wyjątkowych widoków i atmosfery, do której chce się wracać.
                </p>
                <p className="mb-4">
                  Przytulne wnętrza, bliskość natury oraz liczne atrakcje sprawiają, że każdy pobyt staje się niezapomnianym doświadczeniem – niezależnie od pory roku. To idealne miejsce zarówno na rodzinne wakacje w górach, romantyczny weekend we dwoje, jak i aktywny wypoczynek z przyjaciółmi.
                </p>
                <p className="mb-4">
                  Oferujemy komfortowy nocleg w spokojnej okolicy, górskie krajobrazy i chwile relaksu, które tworzą doskonałe warunki do odpoczynku od codzienności.
                </p>
                <p>
                  Marzysz o relaksie z widokiem na Tatry? A może planujesz aktywny urlop pełen górskich atrakcji? U nas znajdziesz wszystko, czego potrzebujesz do udanego pobytu.
                </p>
              </div>
              <Link to="/o-nas">
                <Button variant="primary" size="lg">Poznaj nas</Button>
              </Link>
            </FadeIn>
          </div>
          <div className="lg:w-1/2 min-h-[400px] relative">
            <AppImage 
              src="/images/about/onas.jpg" 
              alt="Witaj w sercu Tatr" 
              fallbackSrc="/images/placeholders/portrait.svg"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
