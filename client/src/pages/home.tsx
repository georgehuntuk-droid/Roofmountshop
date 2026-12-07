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
        title="NPRM Roof Mounts UK | Non-Penetrating Systems | RMS"
        description="UK manufacturer of NPRM non-penetrating roof mounts for telecoms, satellite and antenna equipment. Explore roof mounting systems, wind-loading guidance and installation support."
        keywords="NPRM, non-penetrating roof mount, roof mounting systems UK, telecoms roof mount, satellite mount, antenna mount, UK manufacturer, RMS"
        canonicalUrl="https://www.roofmountshop.co.uk/"
        ogTitle="NPRM Roof Mounts UK | Non-Penetrating Systems | RMS"
        ogDescription="UK-manufactured NPRM non-penetrating roof mounting systems for telecoms, satellite and antenna equipment."
        ogUrl="https://www.roofmountshop.co.uk/"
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