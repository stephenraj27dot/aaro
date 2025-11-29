import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDatabase } from "@/context/DatabaseContext";
import { 
  Clock, 
  CheckCircle, 
  Truck, 
  Package, 
  User, 
  MapPin, 
  CreditCard, 
  Search,
  Wallet,
  BadgeIndianRupee,
  Calendar,
  Filter
} from "lucide-react";
import CustomerCRM from "./CustomerCRM";

const AdminPanel = () => {
  const { orders, updateOrderStatus, updatePaymentStatus } = useDatabase();
  type OrderStatus = 'all' | 'pending' | 'payment-verified' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  const [filter, setFilter] = useState<OrderStatus>('all');
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("orders");

  // Status configuration
  const statusConfig = {
    pending: { label: "Order Placed", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200", icon: Clock },
    "payment-verified": { label: "Payment Verified", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200", icon: CheckCircle },
    confirmed: { label: "Order Confirmed", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200", icon: CheckCircle },
    processing: { label: "Preparing", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200", icon: Package },
    shipped: { label: "Out for Delivery", color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-200", icon: Truck },
    delivered: { label: "Delivered", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200", icon: CheckCircle },
    cancelled: { label: "Cancelled", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200", icon: Clock }
  };

  // Filter and search orders
  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter;
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerInfo.phone.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  // Calculate statistics
  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    totalRevenue: orders.reduce((sum, order) => sum + order.totalAmount, 0),
    deliveredOrders: orders.filter(o => o.status === 'delivered').length
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b">
        <Button
          variant={activeTab === "orders" ? "default" : "ghost"}
          onClick={() => setActiveTab("orders")}
        >
          Order Management
        </Button>
        <Button
          variant={activeTab === "customers" ? "default" : "ghost"}
          onClick={() => setActiveTab("customers")}
        >
          <User className="w-4 h-4 mr-2" />
          Customer CRM
        </Button>
      </div>

      {activeTab === "orders" && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Package className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold">{stats.totalOrders}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-100 p-2 rounded-full dark:bg-yellow-900/30">
                    <Clock className="w-5 h-5 text-yellow-800 dark:text-yellow-200" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold">{stats.pendingOrders}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full dark:bg-green-900/30">
                    <BadgeIndianRupee className="w-5 h-5 text-green-800 dark:text-green-200" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Revenue</p>
                    <p className="text-2xl font-bold">₹{stats.totalRevenue}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-full dark:bg-blue-900/30">
                    <Truck className="w-5 h-5 text-blue-800 dark:text-blue-200" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Delivered</p>
                    <p className="text-2xl font-bold">{stats.deliveredOrders}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search orders by ID, customer name, or phone..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value as OrderStatus)}
                      className="pl-10 pr-4 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="all">All Orders</option>
                      <option value="pending">Pending</option>
                      <option value="payment-verified">Payment Verified</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Orders List */}
          <Card>
            <CardHeader>
              <CardTitle>Order Management</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredOrders.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No orders found matching your criteria.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((order) => {
                    const StatusIcon = statusConfig[order.status as keyof typeof statusConfig]?.icon || Clock;
                    return (
                      <Card key={order.id}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="font-semibold">Order #{order.id.substring(0, 8)}</h3>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.createdAt).toLocaleDateString()} • {order.customerInfo.name}
                              </p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              statusConfig[order.status as keyof typeof statusConfig]?.color || "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                            }`}>
                              <StatusIcon className="w-3 h-3 inline mr-1" />
                              {statusConfig[order.status as keyof typeof statusConfig]?.label || order.status}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                              <h4 className="font-medium mb-2">Customer</h4>
                              <div className="flex items-start gap-2 text-sm">
                                <User className="w-4 h-4 text-muted-foreground mt-0.5" />
                                <div>
                                  <p>{order.customerInfo.name}</p>
                                  <p className="text-muted-foreground">{order.customerInfo.phone}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-medium mb-2">Delivery</h4>
                              <div className="flex items-start gap-2 text-sm">
                                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                                <span className="line-clamp-2">{order.deliveryAddress}</span>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-medium mb-2">Payment</h4>
                              <div className="flex items-center gap-2 text-sm">
                                {order.paymentMethod === 'cod' ? (
                                  <>
                                    <Wallet className="w-4 h-4 text-muted-foreground" />
                                    <span>Cash on Delivery</span>
                                  </>
                                ) : (
                                  <>
                                    <CreditCard className="w-4 h-4 text-muted-foreground" />
                                    <span>UPI Payment</span>
                                  </>
                                )}
                              </div>
                              {order.paymentMethod === 'upi' && order.status === 'pending' && (
                                <div className="mt-2">
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => updatePaymentStatus(order.id, 'completed')}
                                  >
                                    Mark Payment Verified
                                  </Button>
                                </div>
                              )}
                              <p className="text-lg font-semibold mt-1">₹{order.totalAmount}</p>
                            </div>
                            
                            <div>
                              <h4 className="font-medium mb-2">Actions</h4>
                              <div className="space-y-2">
                                <select
                                  value={order.status}
                                  onChange={(e) => updateOrderStatus(order.id, e.target.value as Exclude<OrderStatus, 'all'>)}
                                  className="w-full text-sm p-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                  <option value="pending">Pending</option>
                                  <option value="payment-verified">Payment Verified</option>
                                  <option value="confirmed">Confirmed</option>
                                  <option value="processing">Processing</option>
                                  <option value="shipped">Shipped</option>
                                  <option value="delivered">Delivered</option>
                                  <option value="cancelled">Cancelled</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {activeTab === "customers" && (
        <CustomerCRM />
      )}
    </div>
  );
};

export default AdminPanel;