import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CheckCircle, FileText, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { insertQuoteRequestSchema, type InsertQuoteRequest } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface QuoteRequestFormProps {
  trigger: React.ReactNode;
  defaultProduct?: string;
  defaultQuantity?: number;
}

export default function QuoteRequestForm({ trigger, defaultProduct, defaultQuantity }: QuoteRequestFormProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertQuoteRequest>({
    resolver: zodResolver(insertQuoteRequestSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      projectPostcode: "",
      productsOfInterest: defaultProduct || "",
      quantity: defaultQuantity || 1,
      technicalRequirements: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertQuoteRequest) => {
      const res = await apiRequest("POST", "/api/quote-request", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Unable to submit your quote request. Please try again or email sales@roofmount.co.uk directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertQuoteRequest) => {
    mutation.mutate(data);
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      setTimeout(() => {
        setSubmitted(false);
        form.reset({
          name: "",
          company: "",
          email: "",
          projectPostcode: "",
          productsOfInterest: defaultProduct || "",
          quantity: defaultQuantity || 1,
          technicalRequirements: "",
        });
      }, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[520px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-navy flex items-center gap-2">
            <FileText className="h-6 w-6 text-safety-orange" />
            Request Technical Quote
          </DialogTitle>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800">Quote Request Submitted</h3>
            <p className="text-slate-600">
              Our technical team will review your requirements and respond within 24 hours with a detailed quotation including freight costs.
            </p>
            <p className="text-sm text-slate-500">
              For urgent enquiries, contact us directly at{" "}
              <a href="mailto:sales@roofmount.co.uk" className="text-navy font-semibold hover:underline">
                sales@roofmount.co.uk
              </a>
            </p>
            <Button onClick={() => handleOpenChange(false)} className="mt-4">
              Close
            </Button>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <p className="text-sm text-slate-600 pb-2 border-b border-slate-100">
                All quotes include freight calculation, technical validation, and are typically returned within 24 hours.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Smith" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company</FormLabel>
                      <FormControl>
                        <Input placeholder="Company Ltd" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@company.co.uk" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="projectPostcode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Postcode</FormLabel>
                      <FormControl>
                        <Input placeholder="SW1A 1AA" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-[1fr_100px] gap-4">
                <FormField
                  control={form.control}
                  name="productsOfInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Products of Interest</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. RMS-125, U-Bolts" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Qty</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min={1} 
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="technicalRequirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Technical Requirements (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Describe your installation requirements, antenna type, roof type, wind exposure, or any special considerations..."
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold text-lg py-6"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-5 w-5" />
                    Submit Quote Request
                  </>
                )}
              </Button>

              <p className="text-xs text-slate-500 text-center">
                By submitting, you agree to our{" "}
                <a href="/privacy" className="underline">Privacy Policy</a>.
                We will not share your data with third parties.
              </p>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
