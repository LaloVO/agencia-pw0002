import { useState, useEffect, useRef } from 'react';
import { Send, Phone, Instagram, Mail, MapPin, CheckCircle } from 'lucide-react';

const AmContactSection = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoInversion: 'remate',
    mensaje: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate prefilled WhatsApp message
    const waText = `Hola Alejandra, me interesa contactarte desde tu web.\n\n*Nombre:* ${formData.nombre}\n*Correo:* ${formData.email}\n*Teléfono:* ${formData.telefono}\n*Interés:* ${
      formData.tipoInversion === 'remate' ? 'Remates Bancarios' : formData.tipoInversion === 'preventa' ? 'Preventas Exclusivas' : 'Asesoría General'
    }\n*Mensaje:* ${formData.mensaje}`;
    
    const waUrl = `https://wa.me/523351175347?text=${encodeURIComponent(waText)}`;
    
    // Open in a new tab
    window.open(waUrl, '_blank');
    
    setSubmitted(true);
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      tipoInversion: 'remate',
      mensaje: '',
    });
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section 
      id="contacto" 
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden bg-transparent select-none"
    >
      {/* Background ambient decorative orb */}
      <div className="absolute bottom-[10%] left-[5%] w-[40rem] h-[40rem] rounded-full bg-primary/[0.03] blur-[150px] pointer-events-none animate-float-slow" />

      <div className={`luxury-container z-10 relative transition-all duration-[1200ms] ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-primary font-bold">
                Comencemos Hoy
              </p>
              <h2 className="text-4xl md:text-6xl font-normal leading-tight text-foreground">
                Iniciemos tu próxima inversión
              </h2>
              <p className="text-sm md:text-base text-foreground/60 leading-relaxed font-semibold">
                Ponte en contacto para solicitar el catálogo privado de remates bancarios adjudicados o agendar una llamada de asesoría estratégica sin costo.
              </p>
            </div>

            {/* Contact details list (No borders, transparent) */}
            <div className="space-y-6 pt-6">
              
              <a
                href="https://wa.me/523351175347"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group p-1 w-fit"
              >
                <div className="w-10 h-10 rounded-full border border-primary/20 bg-white/20 dark:bg-black/10 flex items-center justify-center text-primary group-hover:border-primary/60 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">WhatsApp Directo</p>
                  <p className="text-xs md:text-sm font-semibold text-foreground group-hover:text-primary transition-colors mt-0.5">+52 33 5117 5347</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/am_bienes_raicesmx/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group p-1 w-fit"
              >
                <div className="w-10 h-10 rounded-full border border-primary/20 bg-white/20 dark:bg-black/10 flex items-center justify-center text-primary group-hover:border-primary/60 transition-colors">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">Instagram</p>
                  <p className="text-xs md:text-sm font-semibold text-foreground group-hover:text-primary transition-colors mt-0.5">@am_bienes_raicesmx</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-1">
                <div className="w-10 h-10 rounded-full border border-primary/20 bg-white/20 dark:bg-black/10 flex items-center justify-center text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">Correo Electrónico</p>
                  <p className="text-xs md:text-sm font-semibold text-foreground mt-0.5">contacto@alejandramelendez.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-1">
                <div className="w-10 h-10 rounded-full border border-primary/20 bg-white/20 dark:bg-black/10 flex items-center justify-center text-primary">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-foreground/45 font-bold">Ubicación de Atención</p>
                  <p className="text-xs md:text-sm font-semibold text-foreground mt-0.5">Guadalajara y Área Metropolitana, Jal.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form (Glass container, inputs flash focus) */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-card-immersive p-8 md:p-10">
              
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary animate-pulse">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-normal text-foreground">¡Solicitud Enviada!</h3>
                  <p className="text-xs text-foreground/60 max-w-sm font-medium">
                    Hemos abierto tu chat de WhatsApp con Alejandra Meléndez para brindarte atención inmediata. Nos pondremos en contacto contigo a la brevedad.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="nombre" className="text-[10px] uppercase tracking-wider font-bold text-foreground/50">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      placeholder="Tu nombre completo"
                      className="w-full bg-white/40 dark:bg-black/25 backdrop-blur-md border border-foreground/10 rounded-2xl px-5 py-3.5 text-xs md:text-sm text-foreground placeholder-foreground/30 outline-none focus:bg-white/95 dark:focus:bg-black/95 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 shadow-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email Input */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[10px] uppercase tracking-wider font-bold text-foreground/50">
                        Correo Electrónico
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ejemplo@correo.com"
                        className="w-full bg-white/40 dark:bg-black/25 backdrop-blur-md border border-foreground/10 rounded-2xl px-5 py-3.5 text-xs md:text-sm text-foreground placeholder-foreground/30 outline-none focus:bg-white/95 dark:focus:bg-black/95 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 shadow-sm"
                      />
                    </div>

                    {/* Phone Input */}
                    <div className="space-y-2">
                      <label htmlFor="telefono" className="text-[10px] uppercase tracking-wider font-bold text-foreground/50">
                        Teléfono / WhatsApp
                      </label>
                      <input
                        type="tel"
                        id="telefono"
                        required
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        placeholder="10 dígitos"
                        className="w-full bg-white/40 dark:bg-black/25 backdrop-blur-md border border-foreground/10 rounded-2xl px-5 py-3.5 text-xs md:text-sm text-foreground placeholder-foreground/30 outline-none focus:bg-white/95 dark:focus:bg-black/95 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Type of Investment Selector */}
                  <div className="space-y-2">
                    <label htmlFor="tipoInversion" className="text-[10px] uppercase tracking-wider font-bold text-foreground/50">
                      Tipo de Interés
                    </label>
                    <select
                      id="tipoInversion"
                      value={formData.tipoInversion}
                      onChange={(e) => setFormData({ ...formData, tipoInversion: e.target.value })}
                      className="w-full bg-white/40 dark:bg-black/25 backdrop-blur-md border border-foreground/10 rounded-2xl px-5 py-3.5 text-xs md:text-sm text-foreground outline-none focus:bg-white/95 dark:focus:bg-black/95 focus:border-primary transition-all duration-300 shadow-sm cursor-pointer"
                    >
                      <option value="remate">Remates Bancarios Adjudicados</option>
                      <option value="preventa">Preventas e Inversiones Estratégicas</option>
                      <option value="general">Búsqueda General / Asesoría Regular</option>
                    </select>
                  </div>

                  {/* Message Textarea */}
                  <div className="space-y-2">
                    <label htmlFor="mensaje" className="text-[10px] uppercase tracking-wider font-bold text-foreground/50">
                      Mensaje / Requerimientos
                    </label>
                    <textarea
                      id="mensaje"
                      rows={4}
                      value={formData.mensaje}
                      onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                      placeholder="Cuéntanos sobre tu presupuesto, zonas de interés o dudas sobre remates..."
                      className="w-full bg-white/40 dark:bg-black/25 backdrop-blur-md border border-foreground/10 rounded-2xl px-5 py-3.5 text-xs md:text-sm text-foreground placeholder-foreground/30 outline-none focus:bg-white/95 dark:focus:bg-black/95 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 shadow-sm resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-primary hover:bg-primary/95 text-primary-foreground font-bold uppercase text-xs tracking-widest transition-all duration-300 shadow-elegant flex items-center justify-center gap-2 active:scale-98"
                  >
                    <span>Enviar y Abrir WhatsApp</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AmContactSection;
