import { useState } from "react";
import { FileText, Mail } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/seo-head";

interface QuoteDetails {
  name: string;
  company: string;
  email: string;
  phone: string;
  products: string;
  quantity: string;
  requirements: string;
  siteAddress: string;
  deliveryAddress: string;
  postcode: string;
}

function getInitialQuoteDetails(): Pick<QuoteDetails, "products" | "quantity"> {
  const params = new URLSearchParams(window.location.search);
  const quantity = Number(params.get("quantity"));

  return {
    products: params.get("product")?.trim() ?? "",
    quantity: Number.isSafeInteger(quantity) && quantity > 0 ? String(quantity) : "1",
  };
}

function buildQuoteEmail(details: QuoteDetails): string {
  const subject = `Technical Quote Request — ${details.products}`;
  const body = [
    "Hi RMS Team,",
    "",
    "I'd like to request a technical quote.",
    "",
    `Name: ${details.name}`,
    `Company: ${details.company}`,
    `Email: ${details.email}`,
    `Phone: ${details.phone || "Not provided"}`,
    "",
    `Product(s) or equipment of interest: ${details.products}`,
    `Quantity: ${details.quantity}`,
    `Technical requirements: ${details.requirements || "Not specified"}`,
    "",
    `Project / installation site address: ${details.siteAddress}`,
    `Delivery address: ${details.deliveryAddress || "Same as project site"}`,
    `Postcode: ${details.postcode}`,
    "",
    "Please include delivery costs and lead times in the quotation.",
    "",
    "Kind regards,",
    details.name,
  ].join("\n");

  return `mailto:sales@roofmountshop.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const textareaClassName =
  "flex min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export default function RequestQuote() {
  const initialDetails = getInitialQuoteDetails();
  const [emailLink, setEmailLink] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const details: QuoteDetails = {
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      products: String(formData.get("products") ?? "").trim(),
      quantity: String(formData.get("quantity") ?? "1"),
      requirements: String(formData.get("requirements") ?? "").trim(),
      siteAddress: String(formData.get("siteAddress") ?? "").trim(),
      deliveryAddress: String(formData.get("deliveryAddress") ?? "").trim(),
      postcode: String(formData.get("postcode") ?? "").trim(),
    };

    setEmailLink(buildQuoteEmail(details));
  }

  return (
    <>
      <SEOHead
        title="Request a Technical Quote | The Roof Mount Shop"
        description="Request a quote for NPRM non-penetrating roof mount systems from The Roof Mount Shop."
        canonicalUrl="https://www.roofmountshop.co.uk/request-quote"
        robots="noindex, nofollow"
      />
      <Header />
      <main className="min-h-screen bg-slate-50 px-4 py-12">
        <Card className="mx-auto w-full max-w-3xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading text-2xl text-navy">
              <FileText className="h-6 w-6 text-safety-orange" />
              Request a Technical Quote
            </CardTitle>
            <p className="text-slate-600">
              Share your contact details, equipment requirements and project location so our team can prepare your quote.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} onChange={() => setEmailLink("")} className="space-y-6">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-name">
                  Full name *
                  <Input id="quote-name" name="name" autoComplete="name" required maxLength={120} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-company">
                  Company *
                  <Input id="quote-company" name="company" autoComplete="organization" required maxLength={160} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-email">
                  Email address *
                  <Input id="quote-email" name="email" type="email" autoComplete="email" required maxLength={254} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-phone">
                  Phone number <span className="font-normal text-slate-500">(optional)</span>
                  <Input id="quote-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-[1fr_180px]">
                <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-products">
                  Product(s) or equipment of interest *
                  <Input
                    id="quote-products"
                    name="products"
                    defaultValue={initialDetails.products}
                    required
                    maxLength={300}
                    placeholder="e.g. RMS-125 roof mount and antenna equipment"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-quantity">
                  Quantity *
                  <Input
                    id="quote-quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    max="9999"
                    step="1"
                    defaultValue={initialDetails.quantity}
                    required
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-requirements">
                Technical requirements <span className="font-normal text-slate-500">(optional)</span>
                <textarea
                  id="quote-requirements"
                  name="requirements"
                  className={textareaClassName}
                  maxLength={500}
                  placeholder="Describe equipment, mounting needs, roof type, wind-loading questions or other requirements."
                />
              </label>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-site-address">
                  Project / installation site address *
                  <textarea
                    id="quote-site-address"
                    name="siteAddress"
                    className={textareaClassName}
                    autoComplete="street-address"
                    maxLength={250}
                    required
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="quote-delivery-address">
                  Delivery address <span className="font-normal text-slate-500">(if different)</span>
                  <textarea
                    id="quote-delivery-address"
                    name="deliveryAddress"
                    className={textareaClassName}
                    maxLength={250}
                  />
                </label>
              </div>

              <label className="grid max-w-sm gap-2 text-sm font-medium text-slate-700" htmlFor="quote-postcode">
                Project / delivery postcode *
                <Input
                  id="quote-postcode"
                  name="postcode"
                  autoComplete="postal-code"
                  required
                  maxLength={20}
                />
              </label>

              <div className="space-y-3">
                <Button type="submit" className="w-full sm:w-auto">
                  Prepare quote email
                </Button>
                <p className="text-sm text-slate-600">
                  Your details are not sent automatically. The next step opens a prefilled email; review it and press Send.
                </p>
              </div>

              {emailLink && (
                <div role="status" className="rounded-lg border border-green-200 bg-green-50 p-4">
                  <p className="mb-3 font-medium text-green-900">
                    Your quote details are ready. Open your email app to send them to our sales team.
                  </p>
                  <Button asChild>
                    <a href={emailLink}>
                      <Mail className="mr-2 h-4 w-4" />
                      Open email to send quote
                    </a>
                  </Button>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </>
  );
}
