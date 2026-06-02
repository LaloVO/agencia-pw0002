import { Link } from 'react-router-dom';
import { Bed, Bath, Square, ArrowUpRight } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';

interface PropertyCardProps {
  property: CBFProperty;
  variant?: 'default' | 'compact';
}

const PropertyCard = ({ property, variant = 'default' }: PropertyCardProps) => {
  const image = property.imagenes_propiedades?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(' • ') || '';

  if (variant === 'compact') {
    return (
      <Link
        to={`/properties/${property.id}`}
        className="group block glass-card-immersive glass-card-immersive-hover p-4 select-none overflow-hidden"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-4">
          <img src={image} alt={property.nombre} className="w-full h-full object-cover image-zoom" />
          <div className="absolute top-3 left-3 z-10">
            <span className="px-3 py-1 bg-primary/90 backdrop-blur-md text-primary-foreground text-[9px] uppercase tracking-widest font-bold rounded-full border border-white/20">
              {badge}
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors truncate">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs text-foreground/50 truncate font-semibold">{location}</p>
          
          <div className="flex justify-between items-center pt-2 border-t border-foreground/5">
            <span className="text-foreground/90 font-semibold text-sm md:text-base">
              {formatPrice(property.precio)}
            </span>
            <div className="flex gap-3 text-[10px] text-foreground/50 font-bold">
              {property.habitaciones != null && (
                <span className="flex items-center gap-1">
                  <Bed className="w-3.5 h-3.5 text-primary" />
                  {property.habitaciones}
                </span>
              )}
              {property.banios != null && (
                <span className="flex items-center gap-1">
                  <Bath className="w-3.5 h-3.5 text-primary" />
                  {property.banios}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Default variant - large asymmetrically styled card
  return (
    <Link
      to={`/properties/${property.id}`}
      className="group cursor-pointer block select-none"
    >
      <div className="glass-card-immersive glass-card-immersive-hover p-5 h-full flex flex-col justify-between">
        
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-6">
          <img src={image} alt={property.nombre} className="w-full h-full object-cover image-zoom" />
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3.5 py-1 bg-primary/95 backdrop-blur-md text-primary-foreground text-[10px] uppercase tracking-widest font-bold rounded-full border border-white/20">
              {badge}
            </span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-1">
              <h3 className="font-serif text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors leading-snug">
                {property.nombre}
              </h3>
              <p className="font-sans text-xs text-foreground/50 font-semibold">
                {location}
              </p>
            </div>
            
            <div className="text-right shrink-0">
              <span className="font-sans font-bold text-lg md:text-xl text-foreground">
                {formatPrice(property.precio)}
              </span>
              {property.area != null && (
                <p className="text-[10px] text-foreground/45 font-bold uppercase tracking-wider mt-0.5">
                  {property.area} m² const
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-foreground/5">
            <div className="flex gap-4 text-xs text-foreground/50 font-semibold">
              {property.habitaciones != null && (
                <span className="flex items-center gap-1.5">
                  <Bed className="w-4 h-4 text-primary" />
                  <span>{property.habitaciones} Recs</span>
                </span>
              )}
              {property.banios != null && (
                <span className="flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-primary" />
                  <span>{property.banios} Baños</span>
                </span>
              )}
            </div>
            
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-primary group-hover:translate-x-0.5 transition-transform">
              <span>Detalles</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

        </div>

      </div>
    </Link>
  );
};

export default PropertyCard;
