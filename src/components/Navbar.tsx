import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { site } = useSiteUser();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.substring(2);
      
      if (location.pathname !== '/') {
        navigate('/' + href.substring(1));
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setIsMobileMenuOpen(false);
        }
      }
    }
  };

  const navLinks = [
    { href: '/#inicio', label: 'Inicio' },
    { href: '/#inversiones', label: 'Inversiones' },
    { href: '/#propiedades', label: 'Propiedades' },
    { href: '/#sobre-mi', label: 'Sobre Mí' },
    { href: '/#contacto', label: 'Contacto' },
  ];

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'top-4 px-4 md:px-8'
            : 'top-0 px-6 py-6 md:px-12'
        }`}
      >
        <div
          className={`w-full max-w-7xl mx-auto flex justify-between items-center transition-all duration-500 ${
            isScrolled
              ? 'glass-card-immersive py-3 px-6 md:px-8 rounded-full shadow-elegant border border-white/20 dark:border-white/5'
              : 'bg-transparent py-2'
          }`}
        >
          {/* Logo / Brand Identity */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-3 group transition-transform duration-300 active:scale-[0.98]"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/30 group-hover:border-primary/80 transition-colors bg-white/20 dark:bg-black/10">
              <span className="font-serif text-xl font-normal text-primary tracking-tighter group-hover:scale-105 transition-transform duration-500">
                AM
              </span>
            </div>
            <div className="flex flex-col border-l border-foreground/15 pl-3">
              <span className="font-serif text-xs md:text-sm tracking-[0.2em] font-semibold text-foreground leading-none">
                ALEJANDRA MELÉNDEZ
              </span>
              <span className="text-[7.5px] tracking-[0.28em] text-foreground/50 font-bold uppercase leading-none mt-1">
                BIENES RAÍCES
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex gap-7 text-[11px] uppercase tracking-[0.2em] font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-foreground/75 hover:text-primary transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-primary hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/mapa"
                className="text-foreground/75 hover:text-primary transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                Mapa
              </Link>
            </div>
            
            <Link
              to="/solicita-inmueble"
              className="ml-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs uppercase tracking-[0.15em] font-bold transition-all duration-300 shadow-sm flex items-center gap-1.5 active:scale-95"
            >
              <span>Búsqueda Inteligente</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden flex items-center justify-center p-2 rounded-full border border-foreground/10 hover:border-foreground/20 bg-white/20 dark:bg-black/10 text-foreground transition-all"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer (Slide-out Glass Panel) */}
      <div
        className={`fixed inset-0 z-50 pointer-events-none ${
          isMobileMenuOpen ? 'pointer-events-auto' : ''
        }`}
      >
        {/* Backdrop overlay */}
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ease-in-out ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />

        {/* Drawer slide-out panel */}
        <div
          className={`absolute right-0 top-0 h-full w-[80%] max-w-[360px] bg-white/80 dark:bg-black/85 backdrop-blur-2xl p-8 flex flex-col justify-between shadow-elegant border-l border-white/20 dark:border-white/5 transition-transform duration-500 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg font-normal text-primary tracking-tight">AM</span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/40">Menú</span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 rounded-full border border-foreground/10 text-foreground hover:bg-foreground/5 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 text-sm uppercase tracking-[0.2em] font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-foreground/75 hover:text-primary transition-colors py-1.5 border-b border-foreground/5"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/mapa"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground/75 hover:text-primary transition-colors py-1.5 border-b border-foreground/5"
              >
                Mapa Interactivo
              </Link>
            </nav>
          </div>

          <div className="space-y-6">
            <Link
              to="/solicita-inmueble"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-4 rounded-full bg-primary hover:bg-primary/95 text-primary-foreground text-center font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Búsqueda Inteligente</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <p className="text-[9px] uppercase tracking-widest text-center text-foreground/45">
              © {new Date().getFullYear()} AM Bienes Raíces
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
