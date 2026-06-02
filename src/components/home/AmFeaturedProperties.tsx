import { useProperties } from '@/hooks/useProperties';
import PropertyCard from '@/components/PropertyCard';
import { CBFProperty } from '@/lib/cbf';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';

const mockProperties: CBFProperty[] = [
  {
    id: 'z-santa-anita',
    nombre: 'Casa Inteligente - Zoí Santa Anita',
    descripcion: 'Proyecto de casa inteligente (cerradura y luces) con acabados de lujo, mármol en pisos y granito en cocina. Ubicada en condominio con casa club, alberca, gimnasio e instalaciones deportivas.',
    precio: 4100000,
    area: 122,
    habitaciones: 3,
    banios: 2.5,
    estacionamientos: 2,
    colonia: 'Santa Anita',
    direccion: 'A espaldas de Plaza Galerías',
    id_tipo_accion: 1, // Venta
    imagenes_propiedades: [
      { image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: 'ph-providencia',
    nombre: 'Penthouse Exclusivo Providencia',
    descripcion: 'Exclusiva oportunidad de inversión en una de las zonas de mayor plusvalía. Amplias terrazas, acabados en parota y mármol, vigilancia triple filtro.',
    precio: 6850000,
    area: 185,
    habitaciones: 3,
    banios: 3,
    estacionamientos: 2,
    colonia: 'Providencia',
    direccion: 'Zona Financiera',
    id_tipo_accion: 1,
    imagenes_propiedades: [
      { image_url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: 'res-valle-real',
    nombre: 'Residencia Premium Valle Real',
    descripcion: 'Excepcional residencia contemporánea. Cuenta con amplios jardines integrados, salón de juegos y acabados AAA.',
    precio: 14500000,
    area: 420,
    habitaciones: 4,
    banios: 4.5,
    estacionamientos: 3,
    colonia: 'Valle Real',
    direccion: 'Coto Las Flores',
    id_tipo_accion: 1,
    imagenes_propiedades: [
      { image_url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop' }
    ]
  }
];

const AmFeaturedProperties = () => {
  const { properties, isLoading } = useProperties({ limit: 6 });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const displayProperties: CBFProperty[] = properties.length > 0 
    ? properties 
    : mockProperties;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (sectionRef.current) observer.unobserve(sectionRef.current);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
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
      id="propiedades" 
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden bg-transparent select-none"
    >
      {/* Background Soft Aura Light */}
      <div className="absolute top-[40%] left-[20%] w-[38rem] h-[38rem] rounded-full bg-primary/[0.03] blur-[150px] pointer-events-none" />

      <div className={`luxury-container transition-all duration-[1200ms] ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}>
        
        {/* Header Block (Unified Layout, zero division, no pills) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 md:mb-20">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-primary font-bold">
              Portafolio Selecto
            </p>
            <h2 className="text-4xl md:text-6xl font-normal leading-tight text-foreground">
              Propiedades Destacadas
            </h2>
            <p className="text-sm md:text-base text-foreground/60 leading-relaxed font-semibold">
              Explora una cuidada selección de residencias y oportunidades de inversión inmobiliaria de alta gama listas para escriturar.
            </p>
          </div>

          <Link
            to="/mapa"
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors group shrink-0"
          >
            <span>Ver Todas en Mapa</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Loading Skeletons */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-card-immersive p-5 space-y-6 animate-pulse">
                <div className="aspect-[16/10] bg-foreground/5 rounded-2xl" />
                <div className="space-y-3">
                  <div className="h-6 bg-foreground/10 rounded w-3/4" />
                  <div className="h-4 bg-foreground/5 rounded w-1/2" />
                </div>
                <div className="pt-4 border-t border-foreground/5 flex justify-between">
                  <div className="h-4 bg-foreground/10 rounded w-1/4" />
                  <div className="h-4 bg-foreground/5 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Staggered/Asymmetric Grid Layout (100% Immersive Layout, cards float) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {displayProperties.slice(0, 3).map((property, idx) => (
              <div
                key={property.id}
                className={`transition-all duration-1000 ${
                  idx === 1 ? 'lg:translate-y-6' : idx === 2 ? 'lg:-translate-y-2' : ''
                }`}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default AmFeaturedProperties;
