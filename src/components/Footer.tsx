import { Link, useLocation } from 'react-router-dom';
import { Instagram, Phone, Mail, ArrowUp } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const Footer = () => {
  const { site } = useSiteUser();
  const location = useLocation();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-transparent pt-24 pb-16 px-6 md:px-12 relative overflow-hidden select-none">
      {/* Decorative Blur Spot */}
      <div className="absolute bottom-0 right-[25%] w-[30rem] h-[30rem] rounded-full bg-primary/[0.04] blur-[130px] pointer-events-none" />

      <div className="luxury-container z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          
          {/* Logo & Slogan */}
          <div className="md:col-span-5 space-y-6">
            <Link
              to="/"
              onClick={() => {
                if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 w-fit"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full border border-primary/45 bg-white/20 dark:bg-black/10">
                <span className="font-serif text-2xl font-normal text-primary tracking-tighter">AM</span>
              </div>
              <div className="flex flex-col border-l border-foreground/15 pl-3">
                <span className="font-serif text-sm tracking-[0.2em] font-semibold text-foreground leading-none">
                  ALEJANDRA MELÉNDEZ
                </span>
                <span className="text-[8px] tracking-[0.28em] text-foreground/50 font-bold uppercase leading-none mt-1.5">
                  BIENES RAÍCES
                </span>
              </div>
            </Link>
            <p className="text-xs md:text-sm text-foreground/60 leading-relaxed max-w-sm font-medium">
              Especialistas en remates bancarios adjudicados, preventas exclusivas y asesoría patrimonial integral para tomar decisiones financieras inteligentes y seguras.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold text-foreground/40">Navegación</h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <a
                  href="/#inicio"
                  onClick={(e) => handleLinkClick(e, 'inicio')}
                  className="text-foreground/70 hover:text-primary transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="/#inversiones"
                  onClick={(e) => handleLinkClick(e, 'inversiones')}
                  className="text-foreground/70 hover:text-primary transition-colors"
                >
                  Inversiones & Remates
                </a>
              </li>
              <li>
                <a
                  href="/#propiedades"
                  onClick={(e) => handleLinkClick(e, 'propiedades')}
                  className="text-foreground/70 hover:text-primary transition-colors"
                >
                  Propiedades Destacadas
                </a>
              </li>
              <li>
                <a
                  href="/#sobre-mi"
                  onClick={(e) => handleLinkClick(e, 'sobre-mi')}
                  className="text-foreground/70 hover:text-primary transition-colors"
                >
                  Sobre Mí
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold text-foreground/40">Contacto & Redes</h4>
            <div className="space-y-3.5 text-xs font-semibold">
              <a
                href="https://wa.me/523351175347"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-foreground/70 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>+52 33 5117 5347</span>
              </a>
              <a
                href="https://www.instagram.com/am_bienes_raicesmx/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-foreground/70 hover:text-primary transition-colors"
              >
                <Instagram className="w-4 h-4 text-primary" />
                <span>@am_bienes_raicesmx</span>
              </a>
              <div className="flex items-center gap-2.5 text-foreground/70">
                <Mail className="w-4 h-4 text-primary" />
                <span>contacto@alejandramelendez.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar (Zero lines, clean spaces) */}
        <div className="pt-10 flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-foreground/5 text-[9px] uppercase tracking-[0.15em] text-foreground/50 font-bold">
          <div className="flex flex-col sm:flex-row sm:gap-6 items-center gap-2">
            <span>© {new Date().getFullYear()} AM Bienes Raíces</span>
            <span className="hidden sm:inline text-foreground/20">|</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Aviso de Privacidad</span>
          </div>

          <button
            onClick={handleScrollTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-foreground/10 hover:border-foreground/20 hover:text-primary transition-all text-[9px] font-bold"
            aria-label="Volver arriba"
          >
            <span>Volver Arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
