import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CreditCard, Loader2, ShieldCheck } from "lucide-react";
import { invoicePaymentRequestSchema, type InvoicePaymentRequest } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useSEO } from "@/hooks/useSEO";
const logoImage = "/rms-roof-mount-shop-logo.png";

export default function Pay() {
  const [error, setError] = useState<string | null>(null);

  useSEO({
    title: "Invoice Payment | The Roof Mount Shop",
    description: "Securely pay an approved Roof Mount Shop invoice using your invoice reference and payment details.",
    robots: "noindex, nofollow",
  });

  const form = useForm<InvoicePaymentRequest>({
    resolver: zodResolver(invoicePaymentRequestSchema),
    defaultValues: {
      invoiceReference: "",
      amountGBP: 0,
      email: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InvoicePaymentRequest) => {
      const amountInPence = Math.round(data.amountGBP * 100);
      const res = await apiRequest("POST", "/api/invoice-payment", {
        ...data,
        amountGBP: amountInPence,
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: () => {
      setError("Failed to create payment session. Please try again or contact sales@roofmountshop.co.uk.");
    },
  });

  const onSubmit = (data: InvoicePaymentRequest) => {
    setError(null);
    mutation.mutate(data);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <img src={logoImage} alt="The Roof Mount Shop" className="h-auto w-48 object-contain" />
            </div>
            <CardTitle className="font-heading text-2xl text-navy">Invoice Payment</CardTitle>
            <p className="text-sm text-slate-600">
              Use this form to pay an approved invoice from The Roof Mount Shop.
            </p>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="invoiceReference"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Invoice Reference</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. INV-2025-001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="amountGBP"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Amount (GBP)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-medium">£</span>
                          <Input 
                            type="number"
                            step="0.01"
                            min="0.01"
                            placeholder="0.00"
                            className="pl-7"
                            {...field}
                            onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your@email.co.uk" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                    {error}
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-navy hover:bg-navy/90 text-white font-semibold text-lg py-6"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2 h-5 w-5" />
                      Pay Invoice
                    </>
                  )}
                </Button>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-2">
                  <ShieldCheck className="h-4 w-4" />
                  Secure payment processed by Stripe
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </>
  );
}
