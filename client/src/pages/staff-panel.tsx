import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Eye, Package, Truck, CheckCircle, XCircle, Clock, AlertCircle, LogOut } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  customerCompany?: string;
  shippingAddress: string;
  billingAddress?: string;
  subtotalAmount: string;
  vatRate: string;
  vatAmount: string;
  totalAmount: string;
  status: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  productName: string;
  productSku: string;
  unitPrice: string;
  quantity: number;
  totalPrice: string;
  productVariant?: string;
  product: {
    id: number;
    name: string;
    imageUrl: string;
  };
}

interface OrderWithItems extends Order {
  items: OrderItem[];
}

interface QuoteRequest {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  category: string;
  details: string;
  createdAt: string;
}

interface Customer {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  company?: string;
  defaultShippingAddress?: string;
  defaultBillingAddress?: string;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  orderCount?: number;
  totalSpent?: string;
}

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-500", icon: Clock },
  confirmed: { label: "Confirmed", color: "bg-blue-500", icon: CheckCircle },
  processing: { label: "Processing", color: "bg-orange-500", icon: Package },
  shipped: { label: "Shipped", color: "bg-green-500", icon: Truck },
  delivered: { label: "Delivered", color: "bg-green-600", icon: CheckCircle },
  cancelled: { label: "Cancelled", color: "bg-red-500", icon: XCircle },
};

export default function StaffPanel() {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<OrderWithItems | null>(null);
  const [statusUpdateNotes, setStatusUpdateNotes] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearchTerm, setCustomerSearchTerm] = useState("");
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  // Check authentication
  const { data: authCheck, isLoading: authLoading } = useQuery({
    queryKey: ['/api/staff/auth/check'],
    queryFn: async () => {
      const response = await apiRequest('/api/staff/auth/check');
      return response as { isAuthenticated: boolean };
    },
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && authCheck && !authCheck.isAuthenticated) {
      setLocation('/staff/login');
    }
  }, [authCheck, authLoading, setLocation]);

  const { data: orders = [], isLoading, refetch } = useQuery({
    queryKey: ['/api/orders', selectedStatus === "all" ? "" : selectedStatus],
    queryFn: async () => {
      const response = await apiRequest(`/api/orders${selectedStatus === "all" ? "" : `?status=${selectedStatus}`}`);
      return response as Order[];
    },
  });

  const { data: quoteRequests = [], isLoading: quotesLoading, refetch: refetchQuotes } = useQuery({
    queryKey: ['/api/staff/quote-requests'],
    queryFn: async () => {
      const response = await apiRequest('/api/staff/quote-requests');
      return response as QuoteRequest[];
    },
  });

  const { data: customers = [], isLoading: customersLoading, refetch: refetchCustomers } = useQuery({
    queryKey: ['/api/staff/customers'],
    queryFn: async () => {
      const response = await apiRequest('/api/staff/customers');
      return response as Customer[];
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ orderId, status, notes }: { orderId: number; status: string; notes?: string }) => {
      return apiRequest(`/api/orders/${orderId}/status`, 'PATCH', { status, notes });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
      setStatusUpdateNotes("");
      if (selectedOrder) {
        // Refresh the selected order details
        getOrderDetails(selectedOrder.id);
      }
    },
  });

  const updateCustomerMutation = useMutation({
    mutationFn: async ({ customerId, updates }: { customerId: number; updates: any }) => {
      return apiRequest(`/api/staff/customers/${customerId}`, 'PUT', updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/staff/customers'] });
      refetchCustomers();
    },
  });

  const getOrderDetails = async (orderId: number) => {
    try {
      const orderDetails = await apiRequest(`/api/orders/${orderId}`) as OrderWithItems;
      setSelectedOrder(orderDetails);
    } catch (error) {
      console.error("Failed to fetch order details:", error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: string) => {
    return `£${parseFloat(amount).toFixed(2)}`;
  };

  const getStatusBadge = (status: string) => {
    const config = statusConfig[status as keyof typeof statusConfig] || { label: status, color: "bg-gray-500", icon: AlertCircle };
    const Icon = config.icon;
    
    return (
      <Badge className={`${config.color} text-white`}>
        <Icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const handleLogout = async () => {
    try {
      await apiRequest('/api/staff/auth/logout', 'POST');
      setLocation('/staff/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-slate-600"></div>
      </div>
    );
  }

  // Don't render if not authenticated (will redirect)
  if (!authCheck?.isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Staff Panel</h1>
            <p className="text-slate-600">Manage orders and customer requests for RoofMount</p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleLogout}
            className="text-slate-600 hover:text-slate-900"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="quotes">Quote Requests</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-6">
            {/* Filter Controls */}
            <Card>
              <CardHeader>
                <CardTitle>Order Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div>
                    <Label htmlFor="status-filter">Filter by Status</Label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="All statuses" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Orders</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="processing">Processing</SelectItem>
                        <SelectItem value="shipped">Shipped</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <Button onClick={() => refetch()} variant="outline">
                      Refresh
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Orders List */}
            <div className="grid gap-4">
              {!orders || orders.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-slate-500">No orders found for the selected filters.</p>
                  </CardContent>
                </Card>
              ) : (
                orders.map((order: Order) => (
                  <Card key={order.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold text-lg">{order.orderNumber}</h3>
                            {getStatusBadge(order.status)}
                          </div>
                          <div className="text-sm text-slate-600 space-y-1">
                            <p><strong>Customer:</strong> {order.customerName}</p>
                            <p><strong>Email:</strong> {order.customerEmail}</p>
                            {order.customerCompany && (
                              <p><strong>Company:</strong> {order.customerCompany}</p>
                            )}
                            <p><strong>Total:</strong> {formatCurrency(order.totalAmount)}</p>
                            <p><strong>Created:</strong> {formatDate(order.createdAt)}</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Sheet>
                            <SheetTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => getOrderDetails(order.id)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View Details
                              </Button>
                            </SheetTrigger>
                            <SheetContent className="w-[600px] sm:w-[700px]">
                              <SheetHeader>
                                <SheetTitle>Order Details - {order.orderNumber}</SheetTitle>
                                <SheetDescription>
                                  Manage order status and view complete order information
                                </SheetDescription>
                              </SheetHeader>
                              
                              {selectedOrder && (
                                <div className="mt-6 space-y-6">
                                  {/* Customer Information */}
                                  <div>
                                    <h4 className="font-semibold mb-3">Customer Information</h4>
                                    <div className="space-y-2 text-sm">
                                      <p><strong>Name:</strong> {selectedOrder.customerName}</p>
                                      <p><strong>Email:</strong> {selectedOrder.customerEmail}</p>
                                      {selectedOrder.customerPhone && (
                                        <p><strong>Phone:</strong> {selectedOrder.customerPhone}</p>
                                      )}
                                      {selectedOrder.customerCompany && (
                                        <p><strong>Company:</strong> {selectedOrder.customerCompany}</p>
                                      )}
                                    </div>
                                  </div>

                                  {/* Addresses */}
                                  <div>
                                    <h4 className="font-semibold mb-3">Shipping Address</h4>
                                    <p className="text-sm whitespace-pre-line">{selectedOrder.shippingAddress}</p>
                                  </div>

                                  {/* Order Items */}
                                  <div>
                                    <h4 className="font-semibold mb-3">Order Items</h4>
                                    <div className="space-y-3">
                                      {selectedOrder.items?.map((item) => (
                                        <div key={item.id} className="flex justify-between items-center p-3 border rounded">
                                          <div>
                                            <p className="font-medium">{item.productName}</p>
                                            <p className="text-sm text-slate-600">SKU: {item.productSku}</p>
                                            <p className="text-sm text-slate-600">Qty: {item.quantity}</p>
                                          </div>
                                          <div className="text-right">
                                            <p className="font-medium">{formatCurrency(item.totalPrice)}</p>
                                            <p className="text-sm text-slate-600">{formatCurrency(item.unitPrice)} each</p>
                                          </div>
                                        </div>
                                      ))}
                                      <div className="border-t pt-3 space-y-2">
                                        <div className="flex justify-between items-center">
                                          <span>Subtotal:</span>
                                          <span>{formatCurrency(selectedOrder.subtotalAmount)}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm text-slate-600">
                                          <span>VAT ({selectedOrder.vatRate}%):</span>
                                          <span>{formatCurrency(selectedOrder.vatAmount)}</span>
                                        </div>
                                        <div className="flex justify-between items-center font-semibold text-lg border-t pt-2">
                                          <span>Total (inc. VAT):</span>
                                          <span>{formatCurrency(selectedOrder.totalAmount)}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Status Update */}
                                  <div>
                                    <h4 className="font-semibold mb-3">Update Status</h4>
                                    <div className="space-y-3">
                                      <div>
                                        <Label htmlFor="new-status">New Status</Label>
                                        <Select onValueChange={(value) => {
                                          updateStatusMutation.mutate({
                                            orderId: selectedOrder.id,
                                            status: value,
                                            notes: statusUpdateNotes || undefined
                                          });
                                        }}>
                                          <SelectTrigger>
                                            <SelectValue placeholder={`Current: ${selectedOrder.status}`} />
                                          </SelectTrigger>
                                          <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="confirmed">Confirmed</SelectItem>
                                            <SelectItem value="processing">Processing</SelectItem>
                                            <SelectItem value="shipped">Shipped</SelectItem>
                                            <SelectItem value="delivered">Delivered</SelectItem>
                                            <SelectItem value="cancelled">Cancelled</SelectItem>
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      
                                      <div>
                                        <Label htmlFor="status-notes">Notes (optional)</Label>
                                        <Textarea
                                          id="status-notes"
                                          placeholder="Add notes about the status update..."
                                          value={statusUpdateNotes}
                                          onChange={(e) => setStatusUpdateNotes(e.target.value)}
                                        />
                                      </div>

                                      {selectedOrder.notes && (
                                        <div>
                                          <Label>Previous Notes</Label>
                                          <p className="text-sm p-3 bg-slate-100 rounded">{selectedOrder.notes}</p>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </SheetContent>
                          </Sheet>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            {/* Customer Management Header */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <Label htmlFor="customer-search">Search Customers</Label>
                    <Input
                      id="customer-search"
                      placeholder="Search by name, email, or company..."
                      value={customerSearchTerm}
                      onChange={(e) => setCustomerSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex items-end">
                    <Button onClick={() => refetchCustomers()} variant="outline">
                      Refresh
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customers List */}
            <div className="grid gap-4">
              {customersLoading ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-600 mx-auto mb-2"></div>
                    <p className="text-slate-500">Loading customers...</p>
                  </CardContent>
                </Card>
              ) : !customers || customers.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-slate-500">No customers found.</p>
                  </CardContent>
                </Card>
              ) : (
                customers
                  .filter((customer: Customer) => {
                    if (!customerSearchTerm) return true;
                    const searchLower = customerSearchTerm.toLowerCase();
                    return (
                      customer.firstName.toLowerCase().includes(searchLower) ||
                      customer.lastName.toLowerCase().includes(searchLower) ||
                      customer.email.toLowerCase().includes(searchLower) ||
                      (customer.company && customer.company.toLowerCase().includes(searchLower))
                    );
                  })
                  .map((customer: Customer) => (
                    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-3">
                              <h3 className="font-semibold text-lg">
                                {customer.firstName} {customer.lastName}
                              </h3>
                              <Badge 
                                variant={customer.isActive ? "default" : "destructive"}
                              >
                                {customer.isActive ? "Active" : "Inactive"}
                              </Badge>
                              {customer.emailVerified && (
                                <Badge variant="outline" className="text-green-600 border-green-600">
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm text-slate-600 space-y-1">
                              <p><strong>Email:</strong> {customer.email}</p>
                              {customer.phone && (
                                <p><strong>Phone:</strong> {customer.phone}</p>
                              )}
                              {customer.company && (
                                <p><strong>Company:</strong> {customer.company}</p>
                              )}
                              <p><strong>Member since:</strong> {formatDate(customer.createdAt)}</p>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Sheet>
                              <SheetTrigger asChild>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => setSelectedCustomer(customer)}
                                >
                                  <Eye className="w-4 h-4 mr-1" />
                                  View Details
                                </Button>
                              </SheetTrigger>
                              {selectedCustomer && (
                                <SheetContent className="w-[600px] sm:w-[700px] overflow-y-auto">
                                  <SheetHeader>
                                    <SheetTitle>Customer Details</SheetTitle>
                                    <SheetDescription>
                                      Manage customer information and view order history
                                    </SheetDescription>
                                  </SheetHeader>
                                  
                                  <div className="space-y-6 mt-6">
                                    {/* Customer Information */}
                                    <div>
                                      <h4 className="font-medium mb-3">Personal Information</h4>
                                      <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                          <span className="font-medium">Name:</span> {selectedCustomer.firstName} {selectedCustomer.lastName}
                                        </div>
                                        <div>
                                          <span className="font-medium">Email:</span> {selectedCustomer.email}
                                        </div>
                                        <div>
                                          <span className="font-medium">Phone:</span> {selectedCustomer.phone || 'Not provided'}
                                        </div>
                                        <div>
                                          <span className="font-medium">Company:</span> {selectedCustomer.company || 'Not provided'}
                                        </div>
                                        <div>
                                          <span className="font-medium">Status:</span> 
                                          <Badge className="ml-2" variant={selectedCustomer.isActive ? "default" : "destructive"}>
                                            {selectedCustomer.isActive ? "Active" : "Inactive"}
                                          </Badge>
                                        </div>
                                        <div>
                                          <span className="font-medium">Email Verified:</span> 
                                          <Badge className="ml-2" variant={selectedCustomer.emailVerified ? "default" : "outline"}>
                                            {selectedCustomer.emailVerified ? "Yes" : "No"}
                                          </Badge>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Addresses */}
                                    {(selectedCustomer.defaultShippingAddress || selectedCustomer.defaultBillingAddress) && (
                                      <div>
                                        <h4 className="font-medium mb-3">Addresses</h4>
                                        <div className="space-y-3 text-sm">
                                          {selectedCustomer.defaultShippingAddress && (
                                            <div>
                                              <span className="font-medium">Shipping:</span>
                                              <p className="text-slate-600 mt-1">{selectedCustomer.defaultShippingAddress}</p>
                                            </div>
                                          )}
                                          {selectedCustomer.defaultBillingAddress && (
                                            <div>
                                              <span className="font-medium">Billing:</span>
                                              <p className="text-slate-600 mt-1">{selectedCustomer.defaultBillingAddress}</p>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    )}

                                    {/* Customer Actions */}
                                    <div>
                                      <h4 className="font-medium mb-3">Actions</h4>
                                      <div className="flex gap-2">
                                        <Button 
                                          variant={selectedCustomer.isActive ? "destructive" : "default"}
                                          size="sm"
                                          onClick={() => {
                                            updateCustomerMutation.mutate({
                                              customerId: selectedCustomer.id,
                                              updates: { isActive: !selectedCustomer.isActive }
                                            });
                                            setSelectedCustomer({
                                              ...selectedCustomer,
                                              isActive: !selectedCustomer.isActive
                                            });
                                          }}
                                          disabled={updateCustomerMutation.isPending}
                                        >
                                          {updateCustomerMutation.isPending ? "Updating..." : 
                                           selectedCustomer.isActive ? "Deactivate" : "Activate"} Account
                                        </Button>
                                      </div>
                                    </div>

                                    {/* Order History */}
                                    <div>
                                      <h4 className="font-medium mb-3">Order History</h4>
                                      <p className="text-sm text-slate-500">
                                        Customer order history will be displayed here once implemented.
                                      </p>
                                    </div>
                                  </div>
                                </SheetContent>
                              )}
                            </Sheet>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="quotes" className="space-y-6">
            {/* Quote Requests List */}
            <div className="grid gap-4">
              {quotesLoading ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-600 mx-auto mb-2"></div>
                    <p className="text-slate-500">Loading quote requests...</p>
                  </CardContent>
                </Card>
              ) : !quoteRequests || quoteRequests.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-slate-500">No quote requests found.</p>
                  </CardContent>
                </Card>
              ) : (
                quoteRequests.map((quote: QuoteRequest) => (
                  <Card key={quote.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold text-lg">Quote Request #{quote.id}</h3>
                            <Badge variant="outline" className="text-blue-600 border-blue-600">
                              {quote.category}
                            </Badge>
                          </div>
                          <div className="text-sm text-slate-600 space-y-1">
                            <p><strong>Customer:</strong> {quote.firstName} {quote.lastName}</p>
                            <p><strong>Email:</strong> {quote.email}</p>
                            {quote.company && (
                              <p><strong>Company:</strong> {quote.company}</p>
                            )}
                            <p><strong>Created:</strong> {formatDate(quote.createdAt)}</p>
                          </div>
                          <div className="mt-3">
                            <p className="text-sm font-medium text-slate-700 mb-1">Project Details:</p>
                            <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded">{quote.details}</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-2 ml-4">
                          <Button 
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              // Copy email to clipboard
                              navigator.clipboard.writeText(quote.email);
                            }}
                          >
                            Copy Email
                          </Button>
                          <Button 
                            size="sm"
                            onClick={() => {
                              // Open email client
                              const subject = `Quote Request #${quote.id} - ${quote.category}`;
                              const body = `Dear ${quote.firstName},\n\nThank you for your quote request regarding ${quote.category}.\n\nYour requirements:\n${quote.details}\n\nWe'll prepare a detailed quote for you shortly.\n\nBest regards,\nRoofMount Team`;
                              window.location.href = `mailto:${quote.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                            }}
                          >
                            Reply
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-slate-900">{orders?.length || 0}</div>
                    <div className="text-slate-600">Total Orders</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {orders?.filter((o: Order) => o.status === 'confirmed' || o.status === 'processing' || o.status === 'shipped').length || 0}
                    </div>
                    <div className="text-slate-600">Active Orders</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      £{orders?.reduce((sum: number, order: Order) => sum + parseFloat(order.totalAmount), 0).toFixed(2) || '0.00'}
                    </div>
                    <div className="text-slate-600">Total Revenue</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}