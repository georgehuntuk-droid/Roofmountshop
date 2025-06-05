import Header from "@/components/header";
import Hero from "@/components/hero";
import CategoryOverview from "@/components/category-overview";
import FeaturedProducts from "@/components/featured-products";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import CartSidebar from "@/components/cart-sidebar";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <CategoryOverview />
      <FeaturedProducts />
      <ContactSection />
      <Footer />
      <CartSidebar />
    </>
  );
}
