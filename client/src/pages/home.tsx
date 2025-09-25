import Header from "@/components/header";
import Hero from "@/components/hero";
import FeaturedProducts from "@/components/featured-products";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { SEOHead } from "@/components/seo-head";

// === CLEAN HOME PAGE - SHOWCASES PRODUCTS WITH IMAGES ===

export default function Home() {
  return (
    <>
      <SEOHead
        title="The Roof Mount Shop - Professional Roof Mounting Systems | UK's Leading Supplier"
        description="UK's leading supplier of professional roof mounting systems. Shop Professional Roof Mount Kits (1.25m & 2.5m) and Compact Mini Mount Kits. Fast delivery, competitive prices, expert support."
        keywords="roof mount, roof mounting systems, professional roof mount kit, mini mount kit, roofmount, UK roof mounting, industrial mounting solutions, commercial roof mounts"
        canonicalUrl="https://roofmount.co.uk/"
        ogTitle="The Roof Mount Shop - Professional Roof Mounting Systems"
        ogDescription="UK's leading supplier of professional roof mounting systems. Fast delivery, competitive prices, expert support."
        ogUrl="https://roofmount.co.uk/"
      />
      <Header />
      <Hero />
      <FeaturedProducts />
      <ContactSection />
      <Footer />
    </>
  );
}