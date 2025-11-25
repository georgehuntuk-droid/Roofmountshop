import Header from "@/components/header";
import Footer from "@/components/footer";
import { useSEO } from "@/hooks/useSEO";

export default function Terms() {
  useSEO({
    title: "Terms & Conditions | TRMS Manufacturing",
    description: "Terms and conditions for purchasing industrial roof mounting systems from The Roof Mount Shop.",
    canonicalUrl: "https://roofmount.co.uk/terms"
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
            <h1 className="font-heading text-3xl font-bold text-navy mb-8">Terms & Conditions</h1>
            
            <div className="prose prose-slate max-w-none" data-testid="terms-content">
              <p className="text-slate-600 mb-6">
                Last updated: November 2025
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">1. About Us</h2>
              <p className="text-slate-700 mb-4">
                The Roof Mount Shop (trading as TRMS Manufacturing) designs and manufactures non-penetrating roof 
                mounting systems for the telecoms, satellite, and ISP sectors. We operate as a sole trader 
                manufacturing entity based in the United Kingdom.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">2. Orders & Payment</h2>
              <p className="text-slate-700 mb-4">
                All orders are subject to acceptance and availability. Prices are in GBP and exclude VAT unless stated otherwise. 
                Payment is required at the time of order via our secure checkout powered by Stripe.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">3. Delivery</h2>
              <p className="text-slate-700 mb-4">
                Shipping costs are calculated at checkout based on delivery postcode. Due to the heavy and oversized nature of 
                our products, most orders are delivered via pallet courier and require a valid delivery address suitable for 
                pallet delivery.
              </p>
              <p className="text-slate-700 mb-4">
                <strong>Important:</strong> Pallet delivery requires valid postcode. Remote areas (Scottish Highlands, Islands, 
                Northern Ireland) may incur additional delivery charges.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">4. Returns & Refunds</h2>
              <p className="text-slate-700 mb-4">
                Due to the heavy and industrial nature of these goods, returns are subject to a restocking fee. 
                Please contact our support team at sales@roofmount.co.uk before returning any palletised goods.
              </p>
              <p className="text-slate-700 mb-4">
                Products must be returned in their original condition and packaging. Return shipping costs are the 
                responsibility of the customer unless the product is faulty or incorrect.
              </p>
              <p className="text-slate-700 mb-4">
                Faulty or damaged products should be reported within 48 hours of delivery with photographic evidence.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">5. Product Information</h2>
              <p className="text-slate-700 mb-4">
                While we make every effort to ensure product specifications and images are accurate, we reserve the right 
                to make minor modifications to improve product design or manufacturing processes. Ballast/concrete blocks 
                are not included with any mounting systems and must be sourced separately.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">6. Liability</h2>
              <p className="text-slate-700 mb-4">
                Our mounting systems are designed for professional installation by qualified contractors. We accept no 
                liability for incorrect installation, misuse, or failure to follow assembly instructions and local 
                building regulations.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">7. Contact</h2>
              <p className="text-slate-700 mb-4">
                For any queries regarding these terms, please contact us at:
              </p>
              <ul className="list-none text-slate-700 mb-4">
                <li><strong>Email:</strong> sales@roofmount.co.uk</li>
                <li><strong>Phone:</strong> 0161 234 5678</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}