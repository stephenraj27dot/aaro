import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDatabase } from "@/context/DatabaseContext";
import { Search, Truck, Package, CheckCircle, Clock, XCircle } from "lucide-react";

const OrderTracking = () => {
  const { orders, getOrderById } = useDatabase();
  const [trackingId, setTrackingId] = useState("");
  type OrderItem = { quantity: number; price: number; };
  type Order = {
    id: string;
    createdAt: string | Date;
    status: string;
    items: OrderItem[];
    totalAmount: number;
  } | null;

  const [trackedOrder, setTrackedOrder] = useState<Order>(null);
  const [error, setError] = useState("");

  const handleTrackOrder = () => {
    if (!trackingId.trim()) {
      setError("Please enter a tracking ID");
      return;
    }

    const order = getOrderById(trackingId);
    if (order) {
      setTrackedOrder(order);
      setError("");
    } else {
      setError("Order not found. Please check the tracking ID.");
      setTrackedOrder(null);
    }
  };

  const getStatusInfo = (status: string) => {
    const statusConfig: Record<string, { label: string; icon: JSX.Element; color: string }> = {
      pending: { 
        label: "Order Placed", 
        icon: <Clock className="w-5 h-5" />, 
        color: "text-yellow-600 dark:text-yellow-400" 
      },
      "payment-verified": { 
        label: "Payment Verified", 
        icon: <CheckCircle className="w-5 h-5" />, 
        color: "text-blue-600 dark:text-blue-400" 
      },
      confirmed: { 
        label: "Order Confirmed", 
        icon: <CheckCircle className="w-5 h-5" />, 
        color: "text-blue-600 dark:text-blue-400" 
      },
      processing: { 
        label: "Preparing", 
        icon: <Package className="w-5 h-5" />, 
        color: "text-purple-600 dark:text-purple-400" 
      },
      shipped: { 
        label: "Out for Delivery", 
        icon: <Truck className="w-5 h-5" />, 
        color: "text-indigo-600 dark:text-indigo-400" 
      },
      delivered: { 
        label: "Delivered", 
        icon: <CheckCircle className="w-5 h-5" />, 
        color: "text-green-600 dark:text-green-400" 
      },
      cancelled: { 
        label: "Cancelled", 
        icon: <XCircle className="w-5 h-5" />, 
        color: "text-red-600 dark:text-red-400" 
      }
    };

    return statusConfig[status] || statusConfig.pending;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Track Your Order
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter your order ID (e.g., ORDER-1234567890)"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTrackOrder()}
            />
            <Button onClick={handleTrackOrder}>Track</Button>
          </div>
          {error && <p className="text-red-500 text-sm mt-2 dark:text-red-400">{error}</p>}
        </CardContent>
      </Card>

      {trackedOrder && (
        <Card>
          <CardHeader>
            <CardTitle>Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Order #{trackedOrder.id.substring(0, 8)}</h3>
                <p className="text-sm text-muted-foreground">
                  Placed on {new Date(trackedOrder.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* Order Status Timeline */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-full bg-muted ${getStatusInfo(trackedOrder.status).color}`}>
                    {getStatusInfo(trackedOrder.status).icon}
                  </div>
                  <div>
                    <h4 className={`font-medium ${getStatusInfo(trackedOrder.status).color}`}>
                      {getStatusInfo(trackedOrder.status).label}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Current status of your order
                    </p>
                  </div>
                </div>

                <div className="border-l-2 border-muted pl-4 ml-3 space-y-4 dark:border-muted-foreground/20">
                  {[
                    "pending",
                    "payment-verified",
                    "confirmed",
                    "processing",
                    "shipped",
                    "delivered"
                  ].map((status, index) => {
                    const statusInfo = getStatusInfo(status);
                    const isCompleted = [
                      "pending",
                      "payment-verified",
                      "confirmed",
                      "processing",
                      "shipped",
                      "delivered"
                    ].indexOf(trackedOrder.status) >= index;
                    
                    return (
                      <div key={status} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted ? "bg-primary text-primary-foreground" : "bg-muted dark:bg-muted/50"
                        }`}>
                          {statusInfo.icon}
                        </div>
                        <span className={isCompleted ? "font-medium dark:text-foreground" : "text-muted-foreground"}>
                          {statusInfo.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Details */}
              <div className="border-t pt-4 dark:border-muted-foreground/20">
                <h4 className="font-medium mb-3">Order Details</h4>
                <div className="space-y-2">
                  {trackedOrder.items.map((item: OrderItem, idx: number) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>{item.quantity} × Microgreens</span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                  <div className="flex justify-between font-medium pt-2 border-t dark:border-muted-foreground/20">
                    <span>Total</span>
                    <span>₹{trackedOrder.totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!trackedOrder && !error && (
        <div className="text-center py-8">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Track Your Order</h3>
          <p className="text-muted-foreground">
            Enter your order ID to check the current status and delivery information.
          </p>
        </div>
      )}
    </div>
  );
};

export default OrderTracking;