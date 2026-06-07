import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-[96%] mx-auto bg-brand-brown rounded-t-[24px] pt-16 pb-12 mt-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
        
        {/* Column 1 */}
        <div>
          <h3 className="font-heading text-2xl text-white mb-6">NASZE ATUTY</h3>
          <ul className="space-y-4">
            {['Doskonała lokalizacja w centrum', 'Bezpłatny parking dla gości', 'Rodzinna atmosfera', 'Nowoczesne wyposażenie'].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/90 font-body">
                {/* Small mountain/triangle icon instead of dots */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-accent-yellow shrink-0 mt-1.5">
                  <path d="M12 2L22 20H2L12 2Z" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col items-center text-center">
          <Link to="/" className="text-3xl font-heading text-white tracking-widest mb-6 hover:text-accent-yellow transition-colors">
            POKOJE U MAGDY
          </Link>
          <div className="font-ui text-white/80 space-y-2 text-sm uppercase tracking-wide">
            <p>ul. Przykładowa 12</p>
            <p>34-500 Zakopane</p>
            <a href="tel:+48123456789" className="block mt-4 hover:text-accent-yellow transition-colors">+48 123 456 789</a>
            <a href="mailto:kontakt@pokojeumagdy.pl" className="block hover:text-accent-yellow transition-colors">kontakt@pokojeumagdy.pl</a>
          </div>
        </div>

        {/* Column 3 */}
        <div className="md:text-right">
          <h3 className="font-heading text-2xl text-white mb-6">NA SKRÓTY</h3>
          <ul className="space-y-3 font-ui uppercase text-sm tracking-widest">
            <li><Link to="/pokoje" className="text-white/80 hover:text-accent-yellow transition-colors">Pokoje</Link></li>
            <li><Link to="/galeria" className="text-white/80 hover:text-accent-yellow transition-colors">Galeria</Link></li>
            <li><Link to="/blog" className="text-white/80 hover:text-accent-yellow transition-colors">Blog</Link></li>
            <li><Link to="/kontakt" className="text-white/80 hover:text-accent-yellow transition-colors">Kontakt</Link></li>
          </ul>
          
          <div className="mt-8 flex gap-4 md:justify-end">
            {/* Social Icons Placeholder */}
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-accent-yellow hover:text-brand-brown hover:border-accent-yellow transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C14.07 8.62 13.56 9.32 13.56 10.04V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-accent-yellow hover:text-brand-brown hover:border-accent-yellow transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.88z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center font-ui text-white/50 text-xs tracking-widest uppercase">
        <p>&copy; {new Date().getFullYear()} POKOJE U MAGDY. WSZELKIE PRAWA ZASTRZEŻONE.</p>
      </div>
    </footer>
  );
}
