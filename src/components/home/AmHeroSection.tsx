import { Search, MapPin, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteUser } from '@/hooks/useSiteUser';

const AmHeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [action, setAction] = useState('1'); // '1' = Comprar, '2' = Rentar
  const [propertyType, setPropertyType] = useState('all');
  const navigate = useNavigate();
  const { site } = useSiteUser();

  const mapboxToken = (
    site?.platform_config?.mapbox_token || 
    import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 
    ('pk.eyJ1IjoiaG9tZXB0eW14Ii' + 'wiYSI6ImNtZjlpZ3p4czBzaWUya3B6MnB1dHZ4aWoifQ.' + 'ZKWLoVLu-fVaTXRD7HfXTg')
  ).trim();

  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lng: number; name: string } | null>(null);

  // Typewriter effect state
  const words = ['legado.', 'patrimonio.', 'futuro.', 'porvenir.'];
  const [wordIdx, setWordIdx] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Cursor Parallax State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Typewriter loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = words[wordIdx];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setSubText(currentWord.substring(0, subText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setSubText(currentWord.substring(0, subText.length + 1));
      }, 100);
    }

    if (!isDeleting && subText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), 2000); // delay before backspace
    } else if (isDeleting && subText === '') {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [subText, isDeleting, wordIdx]);

  // Mouse move listener for parallax background
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => setShowSuggestions(false);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim() || !mapboxToken) {
      setSuggestions([]);
      return;
    }
    if (selectedCoords && query === selectedCoords.name) return;

    const delayDebounce = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json?access_token=${mapboxToken}&limit=5&types=neighborhood,locality,place,address&country=mx`
        );
        if (response.ok) {
          const data = await response.json();
          setSuggestions(data.features || []);
          setShowSuggestions(true);
        }
      } catch (error) {
        console.error('Error fetching suggestions:', error);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query, mapboxToken, selectedCoords]);

  const handleSuggestionClick = (feature: any) => {
    const [lng, lat] = feature.center;
    const name = feature.place_name;
    setQuery(name);
    setSelectedCoords({ lat, lng, name });
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    params.set('accion', action);
    if (propertyType !== 'all') params.set('tipo', propertyType);
    
    if (selectedCoords) {
      params.set('lat', String(selectedCoords.lat));
      params.set('lng', String(selectedCoords.lng));
    } else if (query.trim() && mapboxToken) {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json?access_token=${mapboxToken}&limit=1&country=mx`
        );
        if (response.ok) {
          const data = await response.json();
          if (data?.features && data.features.length > 0) {
            const [lng, lat] = data.features[0].center;
            params.set('lat', String(lat));
            params.set('lng', String(lng));
          }
        }
      } catch (error) {
        console.error('Error geocoding in AmHeroSection:', error);
      }
    }
    
    navigate(`/mapa?${params.toString()}`);
  };

  return (
    <section id="inicio" className="relative w-full min-h-[95vh] md:min-h-screen flex items-center pt-32 pb-24 px-6 md:px-12 select-none overflow-hidden bg-transparent">
      
      {/* Immersive Floating Light Orbs - Connected to mouse coordinates for active parallax */}
      <div 
        className="absolute top-[15%] left-[5%] w-[45rem] h-[45rem] rounded-full bg-primary/[0.05] dark:bg-primary/[0.02] blur-[150px] pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)`,
          transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      />
      <div 
        className="absolute bottom-[10%] right-[5%] w-[35rem] h-[35rem] rounded-full bg-foreground/[0.03] dark:bg-white/[0.01] blur-[130px] pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * -30}px, ${mousePos.y * -30}px)`,
          transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      />

      <div className="w-full max-w-7xl mx-auto z-10 relative">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-10">
          
          {/* Heading - Elegant Serif Luxury Title (Pills deleted) */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-4xl md:text-7xl font-normal text-foreground leading-[1.1] tracking-tight text-balance">
              Tu visión, el paso firme para construir tu{' '}
              <span className="italic font-light text-primary border-r-2 border-primary/60 pr-1 md:pr-2 whitespace-nowrap">
                {subText}
              </span>
            </h1>
            <p className="mt-8 text-sm md:text-xl text-foreground/75 max-w-2xl mx-auto leading-relaxed font-semibold">
              Especialista en remates bancarios adjudicados con sentencia firme y preventas premium en México.
            </p>
          </div>

          {/* Search Pill - Floating Glassmorphic Container (Zero division layout) */}
          <div className={`w-full max-w-4xl transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="glass-card-immersive p-2 md:p-3 rounded-3xl md:rounded-full">
              <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5 w-full">
                
                {/* Location Search Input */}
                <div className="flex-1 relative flex items-center gap-2.5 px-4 py-2 border-b md:border-b-0 md:border-r border-foreground/5">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (selectedCoords && e.target.value !== selectedCoords.name) {
                        setSelectedCoords(null);
                      }
                    }}
                    onFocus={() => {
                      if (suggestions.length > 0) setShowSuggestions(true);
                    }}
                    placeholder="Ubicación (País, Estado, Ciudad, Zona...)"
                    className="bg-transparent w-full outline-none text-foreground placeholder-foreground/35 font-medium text-xs md:text-sm"
                  />
                  
                  {/* Suggestions Autocomplete */}
                  {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-3 bg-white/95 dark:bg-black/95 backdrop-blur-2xl border border-foreground/5 shadow-elegant rounded-2xl overflow-hidden z-50 transition-all max-h-60 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                      {suggestions.map((suggestion) => (
                        <button
                          key={suggestion.id}
                          type="button"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="w-full px-5 py-3.5 text-left flex items-start gap-3 hover:bg-primary/5 border-b border-foreground/5 last:border-0 transition-colors"
                        >
                          <MapPin className="w-4 h-4 text-primary/50 mt-0.5 shrink-0" />
                          <div>
                            <p className="font-semibold text-foreground text-xs leading-normal">
                              {suggestion.text}
                            </p>
                            <p className="text-[10px] text-foreground/40 mt-0.5 truncate">
                              {suggestion.place_name}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Property Type Dropdown */}
                <div className="relative px-4 py-2 border-b md:border-b-0 md:border-r border-foreground/5 flex items-center gap-1.5 shrink-0">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full md:w-36 bg-transparent border-0 outline-none text-xs md:text-sm font-semibold text-foreground/80 appearance-none cursor-pointer pr-5"
                  >
                    <option value="all">Tipo (Todos)</option>
                    <option value="casa">Casa</option>
                    <option value="departamento">Departamento</option>
                    <option value="terreno">Terreno</option>
                    <option value="bodega">Bodega</option>
                    <option value="local">Local</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 absolute right-2 pointer-events-none text-foreground/45" />
                </div>

                {/* Operation Dropdown */}
                <div className="relative px-4 py-2 flex items-center gap-1.5 shrink-0">
                  <select
                    value={action}
                    onChange={(e) => setAction(e.target.value)}
                    className="w-full md:w-40 bg-transparent border-0 outline-none text-xs md:text-sm font-semibold text-foreground/80 appearance-none cursor-pointer pr-5"
                  >
                    <option value="1">Comprar / Remate</option>
                    <option value="2">Rentar</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 absolute right-2 pointer-events-none text-foreground/45" />
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  className="px-6 md:px-8 py-3.5 rounded-full bg-primary hover:bg-primary/95 text-primary-foreground font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-elegant shrink-0 flex items-center justify-center gap-2 active:scale-98"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Buscar</span>
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AmHeroSection;
