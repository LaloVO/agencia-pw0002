import { ShieldCheck, FileCheck2 } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const AmAboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (sectionRef.current) observer.unobserve(sectionRef.current);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section 
      id="sobre-mi" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden bg-transparent select-none"
    >
      {/* Background soft ambient spot */}
      <div className="absolute top-[20%] left-[10%] w-[30rem] h-[30rem] rounded-full bg-primary/[0.02] blur-[120px] pointer-events-none" />

      <div className={`luxury-container transition-all duration-[1200ms] ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Graphic Monogram & Signature Badges (Minimalist & Formal) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div 
              className="w-64 h-64 md:w-80 md:h-80 rounded-full border border-primary/20 bg-white/25 dark:bg-black/10 backdrop-blur-md flex flex-col items-center justify-center shadow-elegant relative group cursor-default"
              style={{
                transform: `translate(${mousePos.x * 25}px, ${mousePos.y * 25}px)`,
                transition: 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)'
              }}
            >
              <span className="font-serif text-8xl font-light text-primary group-hover:scale-105 transition-transform duration-700">
                AM
              </span>
              
              {/* Floating badges around the monogram circle */}
              <div 
                className="absolute -top-3 -right-3 glass-card-immersive py-2.5 px-4 flex items-center gap-2 border border-white/40 shadow-sm rounded-full"
                style={{
                  transform: `translate(${mousePos.x * 12}px, ${mousePos.y * 12}px)`,
                  transition: 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)'
                }}
              >
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span className="text-[9px] uppercase tracking-wider font-bold text-foreground/80">Seguridad Legal</span>
              </div>
              
              <div 
                className="absolute -bottom-3 -left-3 glass-card-immersive py-2.5 px-4 flex items-center gap-2 border border-white/40 shadow-sm rounded-full"
                style={{
                  transform: `translate(${mousePos.x * -12}px, ${mousePos.y * -12}px)`,
                  transition: 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)'
                }}
              >
                <FileCheck2 className="w-4 h-4 text-primary" />
                <span className="text-[9px] uppercase tracking-wider font-bold text-foreground/80">100% Adjudicados</span>
              </div>
            </div>
          </div>

          {/* Right Column: Profile content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-primary font-bold">
                Trayectoria Profesional
              </p>
              <h2 className="text-4xl md:text-6xl font-normal leading-tight text-foreground">
                Alejandra Meléndez
              </h2>
              <h3 className="font-serif text-xl md:text-2xl text-foreground/60 italic font-light leading-normal">
                "Mi compromiso es blindar tu capital y guiarte hacia decisiones financieras inteligentes."
              </h3>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-foreground/75 leading-relaxed font-semibold">
              <p>
                Como especialista en el sector inmobiliario y financiero de alto nivel, entiendo que la adquisición de un inmueble no es solo una transacción, sino el cimiento de tu patrimonio y legado.
              </p>
              <p>
                Mi especialidad radica en la estructuración comercial y análisis jurídico de <strong>Remates Bancarios Adjudicados</strong> y preventas exclusivas. Me aseguro personalmente de realizar un filtrado legal riguroso directo en los juzgados antes de presentar cualquier oportunidad, garantizando que cada propiedad cuente con sentencia firme.
              </p>
              <p>
                A través de AM Bienes Raíces, te ofrezco un servicio de intermediación y asesoría premium, basado en la transparencia absoluta, el profesionalismo y la seguridad jurídica total.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-foreground/5">
              <div>
                <p className="text-2xl md:text-3xl font-serif text-primary">8+</p>
                <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold mt-1">Años de Experiencia</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-serif text-primary">98%</p>
                <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold mt-1">Éxito en Adjudicaciones</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-serif text-primary">120+</p>
                <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold mt-1">Inversionistas Ases.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AmAboutSection;
