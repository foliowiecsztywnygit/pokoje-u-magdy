import { FadeIn } from '../ui/FadeIn';
import { Button } from '../ui/Button';
import { RotatingRozeta } from '../ui/Icons';
import { AppImage } from '../ui/AppImage';
import { Link } from 'react-router-dom';

export function RoomsSection() {
  return (
    <section className="relative py-24 overflow-hidden bg-background">
      <RotatingRozeta className="w-[600px] h-[600px] -left-[300px] top-1/2 -translate-y-1/2" />
      
      <div className="container relative z-10">
        <div className="bg-background-card rounded-lg shadow-card overflow-hidden flex flex-col lg:flex-row-reverse">
          <div className="lg:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center">
            <FadeIn>
              <h3 className="text-3xl md:text-5xl font-heading text-foreground-heading mb-6 leading-tight">
                ODPOCZNIJ.<br/>DOKŁADNIE TAK, JAK LUBISZ.
              </h3>
              <div className="prose prose-lg text-foreground-body font-body leading-relaxed max-w-none mb-10">
                <p>
                  Solo, we dwoje czy z całą rodziną? Niezależnie z kim uciekasz w góry, mamy dla Ciebie odpowiednią przestrzeń na 1000 m n.p.m. Od kameralnych jedynek po przestronne apartamenty rodzinne. Sprawdź metraże, dobierz dodatki do pokoju i zarezerwuj swój azyl z dala od zgiełku.
                </p>
              </div>
              <Link to="/pokoje">
                <Button variant="primary" size="lg">Wybierz swój pokój</Button>
              </Link>
            </FadeIn>
          </div>
          <div className="lg:w-1/2 min-h-[400px] relative">
            <AppImage 
              src="/images/rooms/cover.jpg" 
              alt="Pokoje" 
              fallbackSrc="/images/placeholders/square.svg"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
