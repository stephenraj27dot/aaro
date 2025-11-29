import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useDatabase } from "@/context/DatabaseContext";
import { Clock, CheckCircle, Truck, Package, User, MapPin, CreditCard, Search } from "lucide-react";
import LoyaltyRewards from "./LoyaltyRewards";
import OrderTracking from "./OrderTracking";

const UserDashboard = () => {
  const { user, logout, updateProfile } = useAuth();
  const { orders } = useDatabase();
  const [activeTab, setActiveTab] = useState("orders");

  const handleProfilePicUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      updateProfile({ profilePic: result });
    };
    reader.readAsDataURL(file);
  };

  // Filter orders for current user
  const userOrders = user 
    ? orders.filter(order => order.customerInfo.phone === user.phone)
    : [];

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

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please log in to view your dashboard</h2>
          <p className="text-muted-foreground mb-6">You need to be logged in to see your order history and account details.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Account</h1>
        <Button variant="outline" onClick={logout}>
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                {user.profilePic ? (
                  <img src={user.profilePic} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                ) : (
                  <User className="w-6 h-6" />
                )}
                {user.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">{user.email}</p>
              <p className="text-muted-foreground text-sm mb-6">{user.phone}</p>
              
              <nav className="space-y-2">
                <Button 
                  variant={activeTab === "orders" ? "default" : "ghost"} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab("orders")}
                >
                  My Orders
                </Button>
                <Button 
                  variant={activeTab === "tracking" ? "default" : "ghost"} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab("tracking")}
                >
                  <Search className="w-4 h-4 mr-2" />
                  Track Order
                </Button>
                <Button 
                  variant={activeTab === "addresses" ? "default" : "ghost"} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab("addresses")}
                >
                  Addresses
                </Button>
                <Button 
                  variant={activeTab === "rewards" ? "default" : "ghost"} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab("rewards")}
                >
                  Loyalty Rewards
                </Button>
                <Button 
                  variant={activeTab === "account" ? "default" : "ghost"} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab("account")}
                >
                  Account Settings
                </Button>
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {activeTab === "orders" && (
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
              </CardHeader>
              <CardContent>
                {userOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">You haven't placed any orders yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userOrders.map((order) => {
                      const StatusIcon = statusConfig[order.status].icon;
                      return (
                        <Card key={order.id}>
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="font-semibold">Order #{order.id.substring(0, 8)}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {new Date(order.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs ${statusConfig[order.status].color}`}>
                                <StatusIcon className="w-3 h-3 inline mr-1" />
                                {statusConfig[order.status].label}
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <h4 className="font-medium mb-2">Items</h4>
                                <ul className="text-sm space-y-1">
                                  {order.items.map((item, idx) => (
                                    <li key={idx}>{item.quantity} × Microgreens</li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div>
                                <h4 className="font-medium mb-2">Delivery</h4>
                                <div className="flex items-start gap-2 text-sm">
                                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                                  <span>{order.deliveryAddress}</span>
                                </div>
                              </div>
                              
                              <div>
                                <h4 className="font-medium mb-2">Payment</h4>
                                <div className="flex items-center gap-2 text-sm">
                                  {order.paymentMethod === 'cod' ? (
                                    <>
                                      <CreditCard className="w-4 h-4 text-muted-foreground" />
                                      <span>Cash on Delivery</span>
                                    </>
                                  ) : (
                                    <>
                                      <CreditCard className="w-4 h-4 text-muted-foreground" />
                                      <span>UPI Payment</span>
                                    </>
                                  )}
                                </div>
                                <p className="text-lg font-semibold mt-1">₹{order.totalAmount}</p>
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
          )}
          
          {activeTab === "tracking" && (
            <Card>
              <CardHeader>
                <CardTitle>Order Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <OrderTracking />
              </CardContent>
            </Card>
          )}
          
          {activeTab === "addresses" && (
            <Card>
              <CardHeader>
                <CardTitle>Addresses</CardTitle>
              </CardHeader>
              <CardContent>
                {user.addresses.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">You haven't added any addresses yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {user.addresses.map((address) => (
                      <Card key={address.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between">
                            <div>
                              <p>{address.street}</p>
                              <p>{address.city} - {address.pincode}</p>
                              {address.isDefault && (
                                <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded mt-2 inline-block">
                                  Default Address
                                </span>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">Edit</Button>
                              <Button variant="outline" size="sm">Remove</Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
                <Button className="mt-4">Add New Address</Button>
              </CardContent>
            </Card>
          )}
          
          {activeTab === "rewards" && (
            <Card>
              <CardHeader>
                <CardTitle>Loyalty Rewards</CardTitle>
              </CardHeader>
              <CardContent>
                <LoyaltyRewards />
              </CardContent>
            </Card>
          )}
          
          {activeTab === "account" && (
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Profile Photo</label>
                    <div className="flex items-center gap-4">
                      {user.profilePic ? (
                        <img src={user.profilePic} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                      ) : (
                        <User className="w-10 h-10" />
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePicUpdate}
                        className="text-sm"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Choose an image to update your profile photo.</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name</label>
                    <p className="p-2 bg-muted rounded">{user.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email Address</label>
                    <p className="p-2 bg-muted rounded">{user.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number</label>
                    <p className="p-2 bg-muted rounded">{user.phone}</p>
                  </div>
                  <Button variant="outline" onClick={() => updateProfile({ profilePic: "" })}>Remove Profile Photo</Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
