import Header from "@/components/header";
import Hero from "@/components/hero";
import FeaturedProducts from "@/components/featured-products";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

// === CLEAN HOME PAGE - SHOWCASES PRODUCTS WITH IMAGES ===

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <FeaturedProducts />
      <ContactSection />
      <Footer />
    </>
  );
}