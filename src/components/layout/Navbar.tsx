import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { rooms } from '@/content/data';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileRoomsOpen, setIsMobileRoomsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileRoomsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Pokoje', href: '/pokoje' },
    { name: 'Galeria', href: '/galeria' },
    { name: 'Blog', href: '/blog' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Kontakt', href: '/kontakt' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-black/40 backdrop-blur-sm py-4' : 'bg-black/40 py-6'
      )}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="text-2xl font-heading text-white tracking-wide hover:opacity-80 transition-opacity">
          POKOJE U MAGDY
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.name !== 'Pokoje') {
                return (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-white hover:text-white/80 transition-colors font-ui uppercase text-sm tracking-widest py-2"
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={link.name} className="relative group">
                  <div className="flex items-center gap-1">
                    <Link
                      to={link.href}
                      className="text-white hover:text-white/80 transition-colors font-ui uppercase text-sm tracking-widest py-2"
                    >
                      {link.name}
                    </Link>
                    <ChevronDown className="w-4 h-4 text-white/80 transition-transform duration-200 group-hover:rotate-180" />
                  </div>
                  <div className="absolute top-full left-0 mt-3 w-[280px] bg-white border border-brand-brown/30 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-lg z-50 rounded-lg overflow-hidden">
                    <Link
                      to="/pokoje"
                      className="block px-4 py-3 text-foreground-heading font-heading uppercase tracking-wide hover:bg-gray-50 transition-colors"
                    >
                      Wszystkie pokoje
                    </Link>
                    <div className="h-px bg-brand-brown/10" />
                    {rooms.map((room) => (
                      <Link
                        key={room.id}
                        to={`/pokoje#${room.id}`}
                        className="block px-4 py-2.5 text-foreground-body font-body hover:bg-gray-50 transition-colors"
                      >
                        {room.name}
                      </Link>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-card border-t border-brand-brown/20">
          <nav className="container py-6 flex flex-col gap-6">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => {
                if (link.name !== 'Pokoje') {
                  return (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-lg text-foreground-heading font-heading uppercase tracking-wide hover:text-brand-brown transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={link.name}>
                    <button
                      type="button"
                      onClick={() => setIsMobileRoomsOpen(v => !v)}
                      className="w-full flex items-center justify-between text-lg text-foreground-heading font-heading uppercase tracking-wide hover:text-brand-brown transition-colors"
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={cn("w-5 h-5 transition-transform duration-200", isMobileRoomsOpen && "rotate-180")} />
                    </button>
                    {isMobileRoomsOpen && (
                      <div className="mt-3 pl-3 border-l border-brand-brown/15 flex flex-col">
                        <Link
                          to="/pokoje"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="py-2 text-sm font-ui uppercase tracking-widest text-foreground-heading hover:text-brand-brown transition-colors"
                        >
                          Wszystkie pokoje
                        </Link>
                        {rooms.map((room) => (
                          <Link
                            key={room.id}
                            to={`/pokoje#${room.id}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="py-2 text-foreground-body font-body hover:text-brand-brown transition-colors"
                          >
                            {room.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
