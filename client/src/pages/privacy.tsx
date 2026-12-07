import Header from "@/components/header";
import Footer from "@/components/footer";
import { useSEO } from "@/hooks/useSEO";

export default function Privacy() {
  useSEO({
    title: "Privacy Policy | RMS Roof Mount Systems",
    description: "Privacy policy for RMS Roof Mount Systems - how we collect, use, and protect your personal information.",
    canonicalUrl: "https://www.roofmountshop.co.uk/privacy"
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
            <h1 className="font-heading text-3xl font-bold text-navy mb-8">Privacy Policy</h1>
            
            <div className="prose prose-slate max-w-none" data-testid="privacy-content">
              <p className="text-slate-600 mb-6">
                Last updated: December 2026
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">1. Who We Are</h2>
              <p className="text-slate-700 mb-4">
                The Roof Mount Shop is a UK-based business manufacturing industrial roof mounting systems. 
                We are committed to protecting your privacy and handling your personal data responsibly.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">2. Information We Collect</h2>
              <p className="text-slate-700 mb-4">
                When you place an order or make an enquiry, we may collect:
              </p>
              <ul className="list-disc pl-6 text-slate-700 mb-4">
                <li>Name and contact details (email, phone number)</li>
                <li>Delivery address</li>
                <li>Company name (for trade customers)</li>
                <li>Payment information (processed securely by Stripe)</li>
                <li>Order history and correspondence</li>
              </ul>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">3. How We Use Your Information</h2>
              <p className="text-slate-700 mb-4">
                We use your personal information to:
              </p>
              <ul className="list-disc pl-6 text-slate-700 mb-4">
                <li>Process and fulfil your orders</li>
                <li>Communicate about your order status and delivery</li>
                <li>Respond to enquiries and provide technical support</li>
                <li>Improve our products and services</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">4. Payment Security</h2>
              <p className="text-slate-700 mb-4">
                All payments are processed securely through Stripe. We do not store your full credit card details 
                on our servers. Stripe is PCI-DSS compliant and uses industry-standard encryption.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">5. Data Retention</h2>
              <p className="text-slate-700 mb-4">
                We retain your personal data for as long as necessary to fulfil orders, provide support, 
                and comply with legal requirements (typically 6 years for financial records).
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">6. Your Rights</h2>
              <p className="text-slate-700 mb-4">
                Under UK GDPR, you have the right to:
              </p>
              <ul className="list-disc pl-6 text-slate-700 mb-4">
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data (where legally permissible)</li>
                <li>Object to processing of your data</li>
                <li>Data portability</li>
              </ul>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">7. Cookies</h2>
              <p className="text-slate-700 mb-4">
                Our website uses essential cookies to enable core functionality such as security and session management. 
                These cookies do not track you for advertising purposes.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">8. Website Analytics</h2>
              <p className="text-slate-700 mb-4">
                We use Vercel Web Analytics to understand aggregated site usage. It may process page paths,
                referrers, broad location, and device or browser details. Vercel states that its analytics
                does not use third-party cookies or cross-site tracking identifiers; a hash-based visitor
                identifier is discarded after 24 hours. We remove query strings from tracked URLs and do not
                record page views on order confirmation pages. See Vercel&apos;s{" "}
                <a
                  href="https://vercel.com/docs/analytics/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline"
                >
                  privacy and compliance information
                </a>.
              </p>

              <h2 className="font-heading text-xl font-semibold text-navy mt-8 mb-4">9. Contact</h2>
              <p className="text-slate-700 mb-4">
                For any privacy-related enquiries, please contact us at:
              </p>
              <ul className="list-none text-slate-700 mb-4">
                <li><strong>Email:</strong> sales@roofmountshop.co.uk</li>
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