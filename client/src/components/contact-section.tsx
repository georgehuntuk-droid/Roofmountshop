import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, Clock } from "lucide-react";
import type { InsertQuoteRequest } from "@shared/schema";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    category: "",
    details: "",
  });

  const quoteRequestMutation = useMutation({
    mutationFn: async (data: InsertQuoteRequest) => {
      const response = await apiRequest('POST', '/api/quote-requests', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Quote request sent!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        category: "",
        details: "",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send quote request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    quoteRequestMutation.mutate(formData as InsertQuoteRequest);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-16 bg-slate-800 text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Get Professional Quote</h2>
            <p className="text-slate-300 mb-8">
              Need custom mounting solutions or bulk pricing? Our technical team is ready to help with your specific requirements.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="text-primary mr-4 text-xl flex-shrink-0" />
                <div>
                  <div className="font-semibold">Phone Support</div>
                  <div className="text-slate-300">+44 (0) 123 456 7890</div>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="text-primary mr-4 text-xl flex-shrink-0" />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-slate-300">sales@roofmountshop.co.uk</div>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="text-primary mr-4 text-xl flex-shrink-0" />
                <div>
                  <div className="font-semibold">Business Hours</div>
                  <div className="text-slate-300">Mon-Fri: 8:00 AM - 6:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <Card className="bg-white text-slate-800">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6">Request Quote</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    type="text"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    required
                  />
                  <Input
                    type="text"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    required
                  />
                </div>
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
                <Input
                  type="text"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => handleInputChange("company", e.target.value)}
                />
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => handleInputChange("category", value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Product Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roof-mounts">Roof Mounts</SelectItem>
                    <SelectItem value="corner-mounts">Corner Mounts</SelectItem>
                    <SelectItem value="mini-mounts">Mini Mounts</SelectItem>
                    <SelectItem value="custom">Custom Solution</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea
                  placeholder="Project Details & Requirements"
                  rows={4}
                  value={formData.details}
                  onChange={(e) => handleInputChange("details", e.target.value)}
                  required
                />
                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={quoteRequestMutation.isPending}
                >
                  {quoteRequestMutation.isPending ? "Sending..." : "Request Quote"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
