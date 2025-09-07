import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Star, Shield, Truck, Phone, Mail, ShoppingCart, Settings } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import roofMountImagePath from "@assets/image_1749130157937.png";
import professionalMountImage from "@assets/generated_images/Professional_roof_mount_kit_0d7f0623.png";
import compactMountImage from "@assets/generated_images/Compact_mini_mount_kit_46fbfe38.png";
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
  const [installationOption, setInstallationOption] = useState<'self' | 'guided' | 'professional'>('self');
  const [, setLocation] = useLocation();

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

  const professionalKit125m = products.find(p => p.slug === 'professional-125m-roof-mount-kit');
  const professionalKit25m = products.find(p => p.slug === 'professional-25m-roof-mount-kit');
  const compactKit = products.find(p => p.slug === 'compact-mini-mount-kit');
  
  console.log('Product filtering results:', {
    professionalKit125m: professionalKit125m ? professionalKit125m.name : 'NOT FOUND',
    professionalKit25m: professionalKit25m ? professionalKit25m.name : 'NOT FOUND',
    compactKit: compactKit ? compactKit.name : 'NOT FOUND'
  });
  
  const selectedProfessionalKit = roofMountSize === '1.25m' ? professionalKit125m : professionalKit25m;

  const addToCart = async (productId: number, quantity: number = 1) => {
    try {
      await apiRequest('/api/cart', 'POST', { productId, quantity });
      // The cart query will automatically refetch due to query invalidation
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      alert('Failed to add item to cart. Please try again.');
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
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-slate-900">RoofMount</h1>
            </div>
            <div className="flex items-center space-x-4">
              {cartItems.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setLocation('/checkout')}
                  className="relative"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cart ({getTotalItems()})
                  <span className="ml-2 text-sm font-medium">
                    £{getTotalPrice().toFixed(2)}
                  </span>
                </Button>
              )}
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
          ) : products.length === 0 ? (
            <div className="text-center text-slate-600">
              <p className="mb-4">Unable to load products from database.</p>
              <div className="space-y-4">
                <div className="p-4 bg-white border rounded shadow">
                  <h3 className="text-xl font-bold mb-2">Professional 1.25M Roof Mount Kit</h3>
                  <p className="text-2xl font-bold text-slate-600 mb-2">£1,085 + VAT</p>
                  <Button className="w-full bg-slate-600 hover:bg-slate-700">
                    Contact for Availability
                  </Button>
                </div>
                <div className="p-4 bg-white border rounded shadow">
                  <h3 className="text-xl font-bold mb-2">Professional 2.5M Roof Mount Kit</h3>
                  <p className="text-2xl font-bold text-slate-600 mb-2">£1,430 + VAT</p>
                  <Button className="w-full bg-slate-600 hover:bg-slate-700">
                    Contact for Availability
                  </Button>
                </div>
                <div className="p-4 bg-white border rounded shadow">
                  <h3 className="text-xl font-bold mb-2">Compact Mini Mount Kit</h3>
                  <p className="text-2xl font-bold text-slate-600 mb-2">£590 + VAT</p>
                  <Button className="w-full bg-slate-600 hover:bg-slate-700">
                    Contact for Availability
                  </Button>
                </div>
              </div>
            </div>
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
                    <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-slate-50 to-white p-4 mb-4">
                      <img 
                        src={professionalMountImage} 
                        alt="Professional Roof Mount Kits - 1.25m and 2.5m options"
                        className="w-full h-64 object-contain rounded-lg transition-transform hover:scale-105"
                      />
                      <div className="absolute top-2 right-2 bg-slate-600 text-white px-2 py-1 rounded text-xs font-bold">
                        PROFESSIONAL
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      Professional Roof Mount Kit
                    </h3>
                    
                    {/* Enhanced Options Section */}
                    <div className="space-y-4 mb-6">
                      {/* Size Selection Dropdown */}
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">🔧 Kit Size:</label>
                        <Select value={roofMountSize} onValueChange={(value: '1.25m' | '2.5m') => setRoofMountSize(value)}>
                          <SelectTrigger className="w-full border-2 border-slate-200 hover:border-slate-400">
                            <SelectValue placeholder="Select kit size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1.25m">📏 1.25M Kit - £1,085 + VAT (Compact Installation)</SelectItem>
                            <SelectItem value="2.5m">📏 2.5M Kit - £1,430 + VAT (Extended Coverage)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {/* Quantity Selection */}
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">📦 Quantity:</label>
                        <Select value={professionalQuantity.toString()} onValueChange={(value) => setProfessionalQuantity(parseInt(value))}>
                          <SelectTrigger className="w-full border-2 border-slate-200 hover:border-slate-400">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1,2,3,4,5,10].map(num => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} {num === 1 ? 'Kit' : 'Kits'} {num >= 5 ? '(Bulk Order)' : ''}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {/* Installation Support Option */}
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">🛠️ Installation Support:</label>
                        <Select value={installationOption} onValueChange={(value: 'self' | 'guided' | 'professional') => setInstallationOption(value)}>
                          <SelectTrigger className="w-full border-2 border-slate-200 hover:border-slate-400">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="self">🔨 Self Installation (Instructions Included)</SelectItem>
                            <SelectItem value="guided">📞 Guided Support (+£50)</SelectItem>
                            <SelectItem value="professional">👷 Professional Install (Quote Required)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 rounded-lg p-4 mb-4">
                      <div className="text-3xl font-bold text-slate-600 mb-2">
                        £{((roofMountSize === '1.25m' ? 1085 : 1430) * professionalQuantity + (installationOption === 'guided' ? 50 : 0)).toLocaleString()}
                        <span className="text-sm text-slate-500 ml-2">+ VAT</span>
                      </div>
                      {professionalQuantity > 1 && (
                        <div className="text-sm text-slate-500">
                          £{(roofMountSize === '1.25m' ? 1085 : 1430).toLocaleString()} per kit × {professionalQuantity} kits
                          {installationOption === 'guided' && ' + £50 guided support'}
                        </div>
                      )}
                      {installationOption === 'guided' && professionalQuantity === 1 && (
                        <div className="text-sm text-slate-500">Includes £50 guided support</div>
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
                        e.stopPropagation();
                        addToCart(selectedProfessionalKit.id, professionalQuantity);
                      }}
                      className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-lg py-3 shadow-lg hover:shadow-xl transition-all"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add {professionalQuantity} {professionalQuantity === 1 ? 'Kit' : 'Kits'} to Cart - £{((roofMountSize === '1.25m' ? 1085 : 1430) * professionalQuantity + (installationOption === 'guided' ? 50 : 0)).toLocaleString()} + VAT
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
                    <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-blue-50 to-white p-4 mb-4">
                      <img 
                        src={compactMountImage} 
                        alt="Compact Mini Mount Kit"
                        className="w-full h-64 object-contain rounded-lg transition-transform hover:scale-105"
                      />
                      <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold">
                        COMPACT
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      {compactKit.name}
                    </h3>
                    {/* Compact Kit Options */}
                    <div className="space-y-4 mb-6">
                      {/* Quantity Selection for Compact Kit */}
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">📦 Quantity:</label>
                        <Select value={compactQuantity.toString()} onValueChange={(value) => setCompactQuantity(parseInt(value))}>
                          <SelectTrigger className="w-full border-2 border-slate-200 hover:border-slate-400">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1,2,3,4,5,10].map(num => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} {num === 1 ? 'Kit' : 'Kits'} {num >= 5 ? '(Bulk Order)' : ''}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4 mb-4">
                      <div className="text-3xl font-bold text-slate-600 mb-2">
                        £{(590 * compactQuantity).toLocaleString()}
                        <span className="text-sm text-slate-500 ml-2">+ VAT</span>
                      </div>
                      {compactQuantity > 1 && (
                        <div className="text-sm text-slate-500">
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
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg py-3 shadow-lg hover:shadow-xl transition-all"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add {compactQuantity} {compactQuantity === 1 ? 'Kit' : 'Kits'} to Cart - £{(590 * compactQuantity).toLocaleString()} + VAT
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
    </div>
  );
}