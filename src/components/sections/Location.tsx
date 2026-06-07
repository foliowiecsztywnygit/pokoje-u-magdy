import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { FadeIn } from '../ui/FadeIn';

export function Location() {
  return (
    <Section background="default" id="lokalizacja" className="py-24">
      <div className="container">
        <Card className="flex flex-col lg:flex-row overflow-hidden shadow-card">
          <div className="lg:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-heading text-foreground-heading mb-6">
                Doskonała Lokalizacja
              </h2>
              <div className="prose prose-lg text-foreground-body font-body leading-relaxed max-w-none">
                <p className="mb-6">
                  Idealne położenie dla osób, które chcą mieć blisko do głównych atrakcji Zakopanego, 
                  ale jednocześnie pragną odpocząć od miejskiego zgiełku i tłumów po dniu pełnym wrażeń.
                </p>
                <p>
                  Znajdujemy się zaledwie 15 minut spacerem od słynnych Krupówek. Dworzec PKP i PKS jest 
                  w zasięgu krótkiego, 10-minutowego spaceru, co czyni naszą lokalizację niezwykle wygodną 
                  dla podróżujących bez samochodu.
                </p>
              </div>
            </FadeIn>
          </div>
          <div className="lg:w-1/2 min-h-[400px] lg:min-h-full relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1300.8190109089544!2d19.95483939282178!3d49.30220184366278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4715f28f6ed0da51%3A0xab5981c5667e4e65!2sPokoje%20u%20Magdy!5e0!3m2!1spl!2spl!4v1780832348312!5m2!1spl!2spl"
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa: Pokoje u Magdy"
            />
          </div>
        </Card>
      </div>
    </Section>
  );
}
