import { Section } from '../ui/Section';
import { StaggerContainer, StaggerItem } from '../ui/FadeIn';
import { AppImage } from '../ui/AppImage';

export function PromoCards() {
  const promos = [
    {
      id: 1,
      title: 'Pożegnanie Lata 2026',
      image: '/images/promos/pozegnanie-lata-2026.jpg',
    },
    {
      id: 2,
      title: 'Maj w promocji',
      image: '/images/promos/maj-w-promocji.jpg',
    },
    {
      id: 3,
      title: 'Czerwcówka w górach',
      image: '/images/promos/czerwcowka-w-gorach.jpg',
    },
    {
      id: 4,
      title: 'Sylwester 2026/2027',
      image: '/images/promos/sylwester-2026-2027.jpg',
    }
  ];

  return (
    <Section background="default" className="py-24">
      <div className="container flex flex-col items-center">
        {/* Floating Badge */}
        <div className="inline-flex items-center justify-center px-6 py-2 bg-brand-brown text-white font-ui uppercase text-sm tracking-widest rounded-pill mb-12 shadow-md z-10 -mt-32">
          Najnowsze Promocje
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {promos.map((promo) => (
            <StaggerItem key={promo.id}>
              <div className="rounded-lg overflow-hidden flex flex-col h-[400px] shadow-card app-transition hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)] cursor-pointer group">
                {/* Top 50% Image */}
                <div className="h-1/2 relative overflow-hidden">
                  <AppImage 
                    src={promo.image} 
                    alt={promo.title}
                    fallbackSrc="/images/placeholders/landscape.svg"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                </div>
                {/* Bottom 50% Yellow Block */}
                <div className="h-1/2 bg-accent-yellow flex flex-col items-center justify-center p-6 text-center">
                  <span className="font-ui uppercase text-[10px] tracking-widest text-brand-brown-dark/70 mb-2">
                    OFERTY SPECJALNE
                  </span>
                  <h3 className="font-heading text-xl md:text-2xl text-brand-brown-dark m-0 leading-tight">
                    {promo.title}
                  </h3>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Section>
  );
}
