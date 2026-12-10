import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function NotFound() {
  useSEO({
    title: "Page Not Found | The Roof Mount Shop",
    description: "We couldn't find that page. Browse NPRM non-penetrating roof mounts or return to the homepage.",
    robots: "noindex, nofollow",
  });

  return (
    <>
      <Header />
      <main className="min-h-[60vh] w-full flex items-center justify-center bg-gray-50 px-4 py-16">
        <Card className="w-full max-w-lg">
          <CardContent className="p-8 text-center">
            <AlertCircle className="mx-auto mb-4 h-10 w-10 text-safety-orange" />
            <h1 className="mb-3 text-2xl font-bold text-navy">We couldn't find that page</h1>
            <p className="mb-6 text-slate-600">
              The link may be outdated, or the page may have moved. Explore our NPRM roof mounts or return home.
            </p>
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </>
  );
}
