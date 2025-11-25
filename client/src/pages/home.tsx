import Header from "@/components/header";
import Hero from "@/components/hero";
import FeaturedProducts from "@/components/featured-products";
import AboutSection from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { SEOHead } from "@/components/seo-head";

// === CLEAN HOME PAGE - SHOWCASES PRODUCTS WITH IMAGES ===

export default function Home() {
  return (
    <>
      <SEOHead
        title="RMS | Roof Mount Systems - Industrial Non-Penetrating Roof Mounts | UK Manufacturer"
        description="UK manufacturer of industrial non-penetrating roof mounting systems. Direct from manufacturer. Galvanised to BS EN ISO 1461. Telecoms, satellite, and heavy-duty antenna applications."
        keywords="roof mount, non-penetrating mount, UK manufacturer, telecoms mounting, antenna mount, satellite mount, industrial roof mount, RMS, roof mounting systems"
        canonicalUrl="https://roofmount.co.uk/"
        ogTitle="RMS | Roof Mount Systems - Industrial Non-Penetrating Roof Mounts"
        ogDescription="UK manufacturer of industrial non-penetrating roof mounting systems. Direct from manufacturer. Fast UK delivery."
        ogUrl="https://roofmount.co.uk/"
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