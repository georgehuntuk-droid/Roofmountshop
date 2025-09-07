import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Star, Shield, Truck, Phone, Mail, ShoppingCart, Settings, X, Plus, Minus } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useSEO } from "@/hooks/useSEO";
import { OrganizationStructuredData, WebsiteStructuredData } from "@/components/structured-data";
import roofMountImagePath from "@assets/image_1749130157937.png";
import roofMountProductImage from "@assets/b3c2a5dedee54ca3fe5ef3c40db1d431_1756979971739.png";
import miniMountProductImage from "@assets/d65808fd5fbb8c057970a1be9b129d2c_1756980011446.png";
import ContactSection from "@/components/contact-section";

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: string;
  sku: string;
  loadCapacity: string | null;
  material: string | null;
  size: string | null;
  inStock: boolean;
  featured: boolean;
  imageUrl: string;
}

interface CartItemWithProduct {
  id: number;
  sessionId: string;
  productId: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    price: string;
  };
}

export default function SalesLanding() {
  const [selectedKit, setSelectedKit] = useState<'professional' | 'compact'>('professional');
  const [roofMountSize, setRoofMountSize] = useState<'1.25m' | '2.5m'>('2.5m');
  const [professionalQuantity, setProfessionalQuantity] = useState(1);
  const [compactQuantity, setCompactQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState<number | null>(null);
  const [showCartSidebar, setShowCartSidebar] = useState(false);
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // SEO optimization for home page
  useSEO({
    title: "The Roof Mount Shop - Professional Roof Mounting Systems | UK's Leading Supplier",
    description: "Premium roof mounting systems in the UK. Professional Roof Mount Kits (1.25m & 2.5m) from £1,085, Compact Mini Mount Kits from £590. Fast delivery, expert support, competitive prices + VAT.",
    keywords: "roof mount kit UK, professional roof mounting, mini mount kit, roofmount systems, industrial mounting solutions, UK roof equipment, commercial mounting",
    ogTitle: "Professional Roof Mounting Systems | The Roof Mount Shop UK",
    ogDescription: "UK's leading supplier of professional roof mounting systems. Shop Professional & Compact kits with fast delivery and expert support.",
    ogUrl: "https://roofmount.co.uk/",
    canonicalUrl: "https://roofmount.co.uk/"
  });

  const { data: products = [], isLoading, error } = useQuery<Product[]>({
    queryKey: ['/api/products'],
    retry: 3,
    retryDelay: 1000,
    staleTime: 0,
    refetchOnMount: true
  });
  
  const { data: cartItems = [] } = useQuery<CartItemWithProduct[]>({
    queryKey: ['/api/cart'],
  });

  // Debug logging for production issues
  if (error) {
    console.error('Products API error:', error);
  }
  if (products.length > 0) {
    console.log('Products loaded successfully:', products.length);
    console.log('All products:', products.map(p => ({ id: p.id, name: p.name, slug: p.slug })));
  }

  // Hardcoded fallback products to ensure site always works
  const fallbackProducts = [
    {
      id: 18,
      name: "Professional 1.25M Roof Mount Kit",
      slug: "professional-125m-roof-mount-kit",
      description: "Professional grade mounting system for 1.25m installations. Complete with all hardware and weatherproof sealing.",
      price: "1085",
      sku: "PROF-125M",
      loadCapacity: "Heavy Duty Load Capacity",
      material: "Premium Aluminum Construction", 
      size: "1.25M Professional Kit",
      inStock: true,
      featured: true,
      imageUrl: ""
    },
    {
      id: 19,
      name: "Professional 2.5M Roof Mount Kit", 
      slug: "professional-25m-roof-mount-kit",
      description: "Professional grade mounting system for 2.5m installations. Complete with all hardware and weatherproof sealing.",
      price: "1430",
      sku: "PROF-25M",
      loadCapacity: "Heavy Duty Load Capacity",
      material: "Premium Aluminum Construction",
      size: "2.5M Professional Kit", 
      inStock: true,
      featured: true,
      imageUrl: ""
    },
    {
      id: 20,
      name: "Compact Mini Mount Kit",
      slug: "compact-mini-mount-kit", 
      description: "Space-efficient mounting solution perfect for smaller installations. Includes adjustable hardware and weatherproof sealing.",
      price: "590",
      sku: "MINI-COMPACT",
      loadCapacity: "Compact Load Capacity",
      material: "Lightweight Aluminum",
      size: "Compact Mini Kit",
      inStock: true,
      featured: true,
      imageUrl: ""
    }
  ];

  // Use API products if available, otherwise use fallback
  const activeProducts = products.length > 0 ? products : fallbackProducts;
  
  const professionalKit125m = activeProducts.find(p => p.slug === 'professional-125m-roof-mount-kit');
  const professionalKit25m = activeProducts.find(p => p.slug === 'professional-25m-roof-mount-kit');
  const compactKit = activeProducts.find(p => p.slug === 'compact-mini-mount-kit');
  
  console.log('Product filtering results:', {
    professionalKit125m: professionalKit125m ? professionalKit125m.name : 'NOT FOUND',
    professionalKit25m: professionalKit25m ? professionalKit25m.name : 'NOT FOUND',
    compactKit: compactKit ? compactKit.name : 'NOT FOUND'
  });
  
  const selectedProfessionalKit = roofMountSize === '1.25m' ? professionalKit125m : professionalKit25m;

  const addToCart = async (productId: number, quantity: number = 1) => {
    console.log('🔵 [DEBUG] addToCart function called:', { productId, quantity });
    setAddingToCart(productId);
    try {
      console.log(`🔵 [DEBUG] Making API request to add to cart: productId=${productId}, quantity=${quantity}`);
      const response = await apiRequest('/api/cart', 'POST', { productId, quantity });
      console.log('🔵 [DEBUG] Add to cart response:', response);
      
      // Invalidate and refetch cart data
      console.log('🔵 [DEBUG] Invalidating cart queries');
      await queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      console.log('🔵 [DEBUG] Cart queries invalidated, should refetch now');
      
      // Show success feedback  
      toast({
        title: "Added to Cart!",
        description: `${quantity} ${quantity === 1 ? 'kit' : 'kits'} added successfully`,
        variant: "default",
      });
      
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : 'Failed to add item to cart. Please try again.',
        variant: "destructive",
      });
    } finally {
      setAddingToCart(null);
    }
  };

  const updateCartQuantity = async (itemId: number, newQuantity: number) => {
    try {
      await apiRequest(`/api/cart/${itemId}`, 'PATCH', { quantity: newQuantity });
      await queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: "Cart Updated",
        description: "Quantity updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update quantity",
        variant: "destructive",
      });
    }
  };

  const removeFromCart = async (itemId: number) => {
    try {
      await apiRequest(`/api/cart/${itemId}`, 'DELETE');
      await queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: "Removed from Cart",
        description: "Item removed successfully",
      });
    } catch (error) {
      toast({
        title: "Error", 
        description: "Failed to remove item",
        variant: "destructive",
      });
    }
  };
  
  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };
  
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (parseFloat(item.product.price) * item.quantity), 0);
  };

  const handleGetQuote = (product: Product) => {
    // Scroll to contact form or open quote modal
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-slate-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Products</h2>
          <p className="text-gray-600 mb-4">Unable to load product data from the server.</p>
          <p className="text-sm text-gray-500">Error: {error instanceof Error ? error.message : 'Unknown error'}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Structured Data for SEO */}
      <OrganizationStructuredData 
        name="The Roof Mount Shop"
        url="https://roofmount.co.uk"
        description="UK's leading supplier of professional roof mounting systems with fast delivery and expert support"
        email="sales@roofmount.co.uk"
      />
      <WebsiteStructuredData />
      
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-slate-900">RoofMount</h1>
            </div>
            <div className="flex items-center space-x-4">
              {/* Cart Button - Always Visible */}
              <Button 
                variant="ghost" 
                onClick={() => setShowCartSidebar(true)}
                className="text-slate-600 hover:text-slate-900 relative"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Cart
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-slate-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLocation('/staff/login')}
                className="text-slate-600"
              >
                <Settings className="w-4 h-4 mr-1" />
                Staff
              </Button>
            </div>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: `url(${roofMountImagePath})` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Professional Roof Mount Solutions
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-slate-300 max-w-3xl mx-auto">
              Choose the perfect mounting system for your installation needs. 
              Professional-grade quality, weatherproof construction, complete installation kits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Shield className="w-5 h-5 mr-2" />
                Professional Grade
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Star className="w-5 h-5 mr-2" />
                Complete Kits
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Truck className="w-5 h-5 mr-2" />
                Fast Delivery
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Product Selection */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Choose Your Mount System
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Two professional mounting solutions designed for different installation requirements
            </p>
          </div>

          {isLoading ? (
            <div className="text-center text-slate-600">Loading products...</div>
          ) : !selectedProfessionalKit && !compactKit ? (
            // Fallback: Show all products as simple cards if filtering fails
            <div className="space-y-8">
              <div className="text-center text-slate-600 mb-4">
                <p className="text-sm">Showing all available products:</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
                      <div className="text-2xl font-bold text-slate-600 mb-4">
                        £{product.price} + VAT
                      </div>
                      <p className="text-slate-600 mb-4 text-sm">{product.description}</p>
                      <div className="space-y-2">
                        <Button 
                          onClick={() => addToCart(product.id)}
                          className="w-full bg-slate-600 hover:bg-slate-700"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart - £{product.price} + VAT
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleGetQuote(product)}
                          className="w-full border-slate-600 text-slate-600 hover:bg-slate-50"
                        >
                          Get Custom Quote
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Professional Roof Mount Kit with Size Selection */}
            {selectedProfessionalKit && (
              <Card className={`cursor-pointer transition-all duration-300 ${
                selectedKit === 'professional' 
                  ? 'ring-4 ring-slate-600 shadow-2xl scale-105' 
                  : 'hover:shadow-xl hover:scale-102'
              }`}
              onClick={() => setSelectedKit('professional')}>
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <img 
                      src={roofMountProductImage} 
                      alt="Professional Roof Mount Kits - 1.25m and 2.5m options"
                      className="w-full h-64 object-contain rounded-lg mb-4 bg-white"
                    />
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      Professional Roof Mount Kit
                    </h3>
                    
                    {/* Size Selection Dropdown */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">Kit Size:</label>
                      <Select value={roofMountSize} onValueChange={(value: '1.25m' | '2.5m') => setRoofMountSize(value)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select kit size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1.25m">1.25M Kit - £1,085 + VAT</SelectItem>
                          <SelectItem value="2.5m">2.5M Kit - £1,430 + VAT</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* Quantity Selection */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">Quantity:</label>
                      <Select value={professionalQuantity.toString()} onValueChange={(value) => setProfessionalQuantity(parseInt(value))}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1,2,3,4,5,10].map(num => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? 'Kit' : 'Kits'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="text-3xl font-bold text-slate-600 mb-4">
                      £{((roofMountSize === '1.25m' ? 1085 : 1430) * professionalQuantity).toLocaleString()}
                      <span className="text-sm text-slate-500 ml-2">+ VAT</span>
                      {professionalQuantity > 1 && (
                        <div className="text-sm text-slate-500 mt-1">
                          £{(roofMountSize === '1.25m' ? 1085 : 1430).toLocaleString()} per kit × {professionalQuantity} kits
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>{selectedProfessionalKit.loadCapacity}</span>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>{selectedProfessionalKit.material}</span>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>{selectedProfessionalKit.size}</span>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>Complete Installation Hardware</span>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>Weatherproof Sealing Included</span>
                    </div>
                  </div>

                  <p className="text-slate-600 mb-6">
                    {selectedProfessionalKit.description}
                  </p>

                  <div className="space-y-3">
                    <Button 
                      onClick={(e) => {
                        console.log('🟢 [DEBUG] Professional Kit button clicked:', { e, productId: selectedProfessionalKit.id, quantity: professionalQuantity });
                        e.stopPropagation();
                        addToCart(selectedProfessionalKit.id, professionalQuantity);
                      }}
                      disabled={addingToCart === selectedProfessionalKit.id}
                      className="w-full bg-slate-600 hover:bg-slate-700 text-lg py-3"
                    >
                      {addingToCart === selectedProfessionalKit.id ? (
                        <>
                          <div className="w-5 h-5 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Adding...
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-5 h-5 mr-2" />
                          Add {professionalQuantity} {professionalQuantity === 1 ? 'Kit' : 'Kits'} to Cart - £{((roofMountSize === '1.25m' ? 1085 : 1430) * professionalQuantity).toLocaleString()} + VAT
                        </>
                      )}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleGetQuote(selectedProfessionalKit);
                      }}
                      className="w-full border-slate-600 text-slate-600 hover:bg-slate-50"
                    >
                      Get Custom Quote
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Compact Mini Kit */}
            {compactKit && (
              <Card className={`cursor-pointer transition-all duration-300 ${
                selectedKit === 'compact' 
                  ? 'ring-4 ring-slate-600 shadow-2xl scale-105' 
                  : 'hover:shadow-xl hover:scale-102'
              }`}
              onClick={() => setSelectedKit('compact')}>
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <img 
                      src={miniMountProductImage} 
                      alt="Compact Mini Mount Kit"
                      className="w-full h-64 object-contain rounded-lg mb-4 bg-white"
                    />
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      {compactKit.name}
                    </h3>
                    {/* Quantity Selection for Compact Kit */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">Quantity:</label>
                      <Select value={compactQuantity.toString()} onValueChange={(value) => setCompactQuantity(parseInt(value))}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1,2,3,4,5,10].map(num => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? 'Kit' : 'Kits'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="text-3xl font-bold text-slate-600 mb-4">
                      £{(590 * compactQuantity).toLocaleString()}
                      <span className="text-sm text-slate-500 ml-2">+ VAT</span>
                      {compactQuantity > 1 && (
                        <div className="text-sm text-slate-500 mt-1">
                          £590 per kit × {compactQuantity} kits
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>{compactKit.loadCapacity}</span>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>{compactKit.material}</span>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>Space-Efficient Design</span>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>Adjustable Mounting Hardware</span>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span>Weatherproof Sealing</span>
                    </div>
                  </div>

                  <p className="text-slate-600 mb-6">
                    {compactKit.description}
                  </p>

                  <div className="space-y-3">
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(compactKit.id, compactQuantity);
                      }}
                      disabled={addingToCart === compactKit.id}
                      className="w-full bg-slate-600 hover:bg-slate-700 text-lg py-3"
                    >
                      {addingToCart === compactKit.id ? (
                        <>
                          <div className="w-5 h-5 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Adding...
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-5 h-5 mr-2" />
                          Add {compactQuantity} {compactQuantity === 1 ? 'Kit' : 'Kits'} to Cart - £{(590 * compactQuantity).toLocaleString()} + VAT
                        </>
                      )}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleGetQuote(compactKit);
                      }}
                      className="w-full border-slate-600 text-slate-600 hover:bg-slate-50"
                    >
                      Get Custom Quote
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Why Choose Our Mount Systems?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Professional Grade</h3>
              <p className="text-slate-600">
                Engineered for commercial and industrial applications with superior build quality and materials.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Complete Kits</h3>
              <p className="text-slate-600">
                Everything you need for installation included - no hidden costs or additional hardware required.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Fast Delivery</h3>
              <p className="text-slate-600">
                Quick dispatch and reliable delivery to get your project moving without delays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Cart Sidebar */}
      {showCartSidebar && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowCartSidebar(false)}
          />
          
          {/* Sidebar */}
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Your Cart</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCartSidebar(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Cart Contents */}
              <div className="flex-1 overflow-y-auto p-6">
                {cartItems.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingCart className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                    <p className="text-slate-500 text-lg">Your cart is empty</p>
                    <p className="text-slate-400 text-sm mt-2">Add some products to get started</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900">{item.product.name}</h3>
                          <p className="text-slate-600">£{item.product.price} + VAT</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-8 h-8 p-0"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 p-0"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {cartItems.length > 0 && (
                <div className="border-t p-6 space-y-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total:</span>
                    <span>£{getTotalPrice().toFixed(2)} + VAT</span>
                  </div>
                  <div className="space-y-2">
                    <Button
                      onClick={() => {
                        setShowCartSidebar(false);
                        setLocation('/checkout');
                      }}
                      className="w-full bg-slate-600 hover:bg-slate-700"
                    >
                      Proceed to Checkout
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowCartSidebar(false)}
                      className="w-full"
                    >
                      Continue Shopping
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}