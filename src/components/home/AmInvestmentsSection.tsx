import { Award, ShieldCheck, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';

const AmInvestmentsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: TrendingUp,
      title: 'Alto Rendimiento (ROI)',
      desc: 'Accede a propiedades con descuentos desde un 40% hasta un 60% por debajo de su valor comercial real en el mercado.',
    },
    {
      icon: ShieldCheck,
      title: 'Garantía & Sentencia',
      desc: 'Operamos únicamente con remates bancarios adjudicados y con sentencia firme, minimizando riesgos y asegurando tu inversión.',
    },
    {
      icon: Award,
      title: 'Asesoría Integral',
      desc: 'Acompañamiento legal, financiero y comercial especializado durante todo el proceso, desde el análisis hasta la escrituración.',
    },
  ];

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

  return (
    <section 
      id="inversiones" 
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden bg-transparent select-none"
    >
      {/* Subtle background light orb */}
      <div className="absolute top-[30%] right-[10%] w-[35rem] h-[35rem] rounded-full bg-primary/[0.03] blur-[140px] pointer-events-none" />

      <div className={`luxury-container transition-all duration-[1200ms] ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}>
        
        {/* Header Block (Clean typographic layout, no pills/badges) */}
        <div className="max-w-3xl mb-16 md:mb-20 space-y-3">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-primary font-bold">
            Estrategias de Capital
          </p>
          <h2 className="text-4xl md:text-6xl font-normal leading-tight text-foreground">
            Oportunidades de Inversión & Remates Bancarios
          </h2>
          <p className="text-sm md:text-lg text-foreground/60 leading-relaxed font-semibold">
            Multiplica tu patrimonio a través de adquisiciones inteligentes. Seleccionamos y validamos jurídicamente las mejores carteras de remates y desarrollos en preventa para asegurar tu rentabilidad.
          </p>
        </div>

        {/* Bento Grid - Immersive transparent panels floating on background */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Main Card: Remates Bancarios Focus */}
          <div className="md:col-span-8 glass-card-immersive glass-card-immersive-hover p-8 md:p-10 flex flex-col justify-between relative group overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-primary">
                  Líder en el Mercado
                </span>
                <span className="text-foreground/30 font-bold">•</span>
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-foreground/50">
                  Adjudicados con Sentencia
                </span>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3.5xl font-normal text-foreground leading-tight">
                  Adquisición Segura de Remates Bancarios
                </h3>
                <p className="text-xs md:text-sm text-foreground/60 leading-relaxed max-w-2xl font-semibold">
                  Los remates bancarios representan la herramienta más potente para adquirir inmuebles a precios excepcionales. Nos especializamos exclusivamente en etapas avanzadas de adjudicación jurídica, lo que reduce sustancialmente los tiempos de entrega y elimina incertidumbres.
                </p>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-t border-foreground/5 pt-6">
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-2xl md:text-3xl font-serif text-primary">40-60%</p>
                  <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold mt-1">Ahorro Promedio</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-serif text-primary">100%</p>
                  <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold mt-1">Sentencia Firme</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-serif text-primary">Regulado</p>
                  <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold mt-1">Proceso Legal</p>
                </div>
              </div>

              <Link
                to="/solicita-inmueble"
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors group/btn shrink-0"
              >
                <span>Solicitar Listado</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </Link>
            </div>
          </div>

          {/* Side Card: Metodología / Garantías */}
          <div className="md:col-span-4 glass-card-immersive p-8 md:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xl font-normal text-foreground tracking-tight">
                Nuestra Metodología
              </h3>
              <p className="text-xs text-foreground/60 leading-relaxed font-semibold">
                Analizamos de forma exhaustiva los expedientes judiciales en los juzgados correspondientes antes de ofertar, garantizando que el estatus legal esté blindado al 100%.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Filtro Legal Riguroso</p>
                  <p className="text-[10px] text-foreground/45 font-semibold">Cero compras a ciegas</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Máxima Plusvalía</p>
                  <p className="text-[10px] text-foreground/45 font-semibold">Retornos a corto y mediano plazo</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Highlight features underneath the Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 lg:mt-24">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="flex flex-col space-y-3 p-4">
                <div className="w-10 h-10 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-primary mb-1">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-normal text-foreground tracking-tight">
                  {f.title}
                </h4>
                <p className="text-xs text-foreground/65 leading-relaxed font-semibold">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default AmInvestmentsSection;
