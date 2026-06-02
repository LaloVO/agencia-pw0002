import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchProperty, formatPrice } from '@/lib/cbf';
import { useSiteUser } from '@/hooks/useSiteUser';

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user, site } = useSiteUser();

  const { data: property, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });

  const whatsappNumber = user?.telefono_usuario?.replace(/\D/g, '') || '523351175347';
  const whatsappMsg = property
    ? encodeURIComponent(`Hola Alejandra, me interesa la propiedad: ${property.nombre} (ID: ${property.id})`)
    : encodeURIComponent('Hola Alejandra, me interesa contactarte para recibir asesoría inmobiliaria.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen bg-transparent px-6 md:px-12 luxury-container">
          <div className="space-y-6 animate-pulse">
            <div className="h-6 bg-foreground/10 rounded w-1/4" />
            <div className="aspect-[21/9] bg-foreground/5 rounded-3xl" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-10 bg-foreground/10 rounded w-3/4" />
                <div className="h-4 bg-foreground/5 rounded w-1/2" />
                <div className="h-32 bg-foreground/5 rounded-2xl" />
              </div>
              <div className="lg:col-span-1">
                <div className="h-64 bg-foreground/5 rounded-2xl" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen bg-transparent flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="font-serif text-2xl text-foreground/50">Propiedad no encontrada</p>
            <Link to="/mapa" className="inline-block px-6 py-2.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-wider font-bold transition-all">
              Ver todas las propiedades
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = property.imagenes_propiedades || [];
  const mainImage = images[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(', ');
  const siteName = site?.site_name ?? 'AM Bienes Raíces';

  return (
    <>
      <Helmet>
        <title>{property.nombre} | {siteName}</title>
        <meta name="description" content={property.descripcion || property.nombre} />
      </Helmet>

      <Navbar />

      <main className="pt-24 min-h-screen bg-transparent relative">
        
        {/* Back Link */}
        <div className="px-6 md:px-12 py-6 luxury-container">
          <Link
            to="/mapa"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-foreground/50 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-primary" />
            <span>Volver a propiedades</span>
          </Link>
        </div>

        {/* Asymmetric Elegant Gallery */}
        <div className="px-6 md:px-12 luxury-container mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-3xl overflow-hidden shadow-elegant">
            <div className="aspect-[4/3] md:aspect-auto md:col-span-2 overflow-hidden">
              <img src={mainImage} alt={property.nombre} className="w-full h-full object-cover hover:scale-101 transition-transform duration-700" />
            </div>
            
            <div className="hidden md:flex flex-col gap-4">
              {images.slice(1, 3).map((img, i) => (
                <div key={i} className="aspect-[4/3] flex-1 overflow-hidden">
                  <img src={img.image_url} alt={`${property.nombre} ${i + 2}`} className="w-full h-full object-cover hover:scale-103 transition-transform duration-700" />
                </div>
              ))}
              {images.length < 2 && (
                <div className="aspect-[4/3] flex-1 bg-primary/5 flex items-center justify-center">
                  <span className="font-serif text-sm italic text-primary">AM Bienes Raíces</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="px-6 md:px-12 luxury-container pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left side: Information (Col-span 8) */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Badges and tags */}
              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1 bg-primary text-primary-foreground text-[10px] uppercase tracking-widest font-bold rounded-full">
                  {badge}
                </span>
                {property.tipo && (
                  <span className="px-3.5 py-1 bg-foreground/5 text-foreground/60 text-[10px] uppercase tracking-widest font-bold rounded-full">
                    {property.tipo}
                  </span>
                )}
              </div>

              {/* Title and location */}
              <div className="space-y-3">
                <h1 className="font-serif text-3xl md:text-5.5xl text-foreground font-normal leading-tight">
                  {property.nombre}
                </h1>
                {location && (
                  <p className="flex items-center gap-2 text-foreground/50 font-sans text-xs md:text-sm font-semibold">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{location}</span>
                  </p>
                )}
              </div>

              {/* Stats Box (Using glassmorphism, no hard frames) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-foreground/5">
                {property.habitaciones != null && (
                  <div className="glass-card-immersive p-4 text-center space-y-1">
                    <Bed className="w-4 h-4 mx-auto text-primary" />
                    <p className="font-serif text-xl font-normal text-foreground">{property.habitaciones}</p>
                    <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">Recámaras</p>
                  </div>
                )}
                {property.banios != null && (
                  <div className="glass-card-immersive p-4 text-center space-y-1">
                    <Bath className="w-4 h-4 mx-auto text-primary" />
                    <p className="font-serif text-xl font-normal text-foreground">{property.banios}</p>
                    <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">Baños</p>
                  </div>
                )}
                {property.area != null && (
                  <div className="glass-card-immersive p-4 text-center space-y-1">
                    <Square className="w-4 h-4 mx-auto text-primary" />
                    <p className="font-serif text-xl font-normal text-foreground">{property.area} m²</p>
                    <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">Construcción</p>
                  </div>
                )}
                {property.estacionamientos != null && (
                  <div className="glass-card-immersive p-4 text-center space-y-1">
                    <Car className="w-4 h-4 mx-auto text-primary" />
                    <p className="font-serif text-xl font-normal text-foreground">{property.estacionamientos}</p>
                    <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">Estacionamientos</p>
                  </div>
                )}
              </div>

              {/* Description */}
              {property.descripcion && (
                <div className="space-y-4 pt-6 border-t border-foreground/5">
                  <h2 className="font-serif text-2xl text-foreground">Descripción de la Propiedad</h2>
                  <p className="text-xs md:text-sm text-foreground/75 leading-relaxed whitespace-pre-line font-medium">
                    {property.descripcion}
                  </p>
                </div>
              )}
            </div>

            {/* Right side: Sticky Action Box (Col-span 4) */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 glass-card-immersive p-6 md:p-8 space-y-6">
                
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">Precio del Inmueble</span>
                  <p className="font-sans font-bold text-3xl md:text-3.5xl text-foreground mt-1">
                    {formatPrice(property.precio)}
                  </p>
                </div>

                {/* Agent Detail */}
                <div className="flex items-center gap-3.5 pt-4 border-t border-foreground/5">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center font-serif text-xl text-primary bg-primary/5 shrink-0">
                    AM
                  </div>
                  <div>
                    <p className="font-sans font-bold text-xs uppercase tracking-wider text-foreground">Alejandra Meléndez</p>
                    <p className="text-[10px] text-foreground/45 font-semibold mt-0.5">Asesor Inmobiliario Premium</p>
                  </div>
                </div>

                {/* Primary CTA (WhatsApp) */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full py-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-elegant active:scale-98"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Contactar WhatsApp</span>
                </a>

                {/* Smart Search Promo */}
                <div className="pt-6 border-t border-foreground/5 space-y-4">
                  <h4 className="font-serif text-lg text-foreground tracking-tight">¿Requieres un perfil diferente?</h4>
                  <p className="text-[11px] text-foreground/50 leading-relaxed font-semibold">
                    Si esta propiedad no coincide al 100% con tus necesidades, completa nuestra búsqueda inteligente para perfilar tu propiedad ideal.
                  </p>
                  <Link
                    to="/solicita-inmueble"
                    className="flex items-center justify-center gap-2 w-full py-3.5 border border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full font-bold text-[10px] uppercase tracking-widest transition-all duration-300 active:scale-98"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span>Búsqueda Inteligente</span>
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>

      </main>

      <Footer />
    </>
  );
};

export default PropertyDetail;
