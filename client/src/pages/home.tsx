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
        title="The Roof Mount Shop | NPRM Non-Penetrating Roof Mounts UK"
        description="The Roof Mount Shop manufactures NPRM non-penetrating roof mounts in the UK for telecoms, satellite and antenna systems. Explore products and technical support."
        keywords="NPRM, non-penetrating roof mount, roof mounting systems UK, telecoms roof mount, satellite mount, antenna mount, UK manufacturer, RMS"
        canonicalUrl="https://www.roofmountshop.co.uk/"
        ogTitle="The Roof Mount Shop | NPRM Non-Penetrating Roof Mounts UK"
        ogDescription="The Roof Mount Shop manufactures NPRM non-penetrating roof mounts in the UK for telecoms, satellite and antenna systems."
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