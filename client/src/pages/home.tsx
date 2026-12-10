import Header from "@/components/header";
import Hero from "@/components/hero";
import FeaturedProducts from "@/components/featured-products";
import AboutSection from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { SEOHead } from "@/components/seo-head";
import { SITE_URL } from "@/lib/seo";

// === CLEAN HOME PAGE - SHOWCASES PRODUCTS WITH IMAGES ===

export default function Home() {
  return (
    <>
      <SEOHead
        title="NPRM Non-Penetrating Roof Mounts | UK Made | RMS"
        description="UK-made NPRM (non-penetrating roof mount) systems for telecoms, satellite and antenna installations. S355 steel, galvanised to BS EN ISO 1461."
        keywords="NPRM, non-penetrating roof mount, non-penetrating roof mounts, UK roof mount manufacturer, telecoms roof mount, antenna mount, satellite mount, RMS"
        canonicalUrl={`${SITE_URL}/`}
        ogTitle="NPRM Non-Penetrating Roof Mount Systems | RMS"
        ogDescription="UK-manufactured NPRM roof mounts for telecoms, satellite and antenna installations. S355 structural steel and fast UK delivery."
        ogUrl={`${SITE_URL}/`}
      />
      <Header />
      <Hero />
      <FeaturedProducts />
      <AboutSection />
      <ContactSection />
      <Footer />
    </>
  );
}