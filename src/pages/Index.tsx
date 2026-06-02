import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AmHeroSection from '@/components/home/AmHeroSection';
import AmInvestmentsSection from '@/components/home/AmInvestmentsSection';
import AmFeaturedProperties from '@/components/home/AmFeaturedProperties';
import AmAboutSection from '@/components/home/AmAboutSection';
import AmContactSection from '@/components/home/AmContactSection';
import { useSiteUser } from '@/hooks/useSiteUser';

const Index = () => {
  const { site } = useSiteUser();
  const siteName = site?.site_name ?? 'AM Bienes Raíces';

  return (
    <>
      <Helmet>
        <title>{siteName} | Inversiones Inmobiliarias y Remates Bancarios Adjudicados</title>
        <meta
          name="description"
          content={`Sitio oficial de ${siteName} de Alejandra Meléndez. Encuentra las mejores oportunidades en remates bancarios adjudicados con sentencia firme y preventas exclusivas.`}
        />
        <link rel="canonical" href={window.location.origin} />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-transparent">
        {/* All sections float on a single, continuous, unified background gradient defined in index.css */}
        <AmHeroSection />
        <AmInvestmentsSection />
        <AmFeaturedProperties />
        <AmAboutSection />
        <AmContactSection />
      </main>

      <Footer />
    </>
  );
};

export default Index;
