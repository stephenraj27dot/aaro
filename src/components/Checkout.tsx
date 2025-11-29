import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { useDatabase } from "@/context/DatabaseContext";
import { toast } from "sonner";
import { ArrowLeft, ShoppingCart, MapPin, Phone, User, CreditCard, Wallet, QrCode, Copy, Shield, Truck, Gift } from "lucide-react";
import DeliveryTimeSlot from "./DeliveryTimeSlot";
import GiftWrapping from "./GiftWrapping";

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const { addOrder } = useDatabase();
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    landmark: "",
    pincode: ""
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "upi">("cod");
  const [showUPIPayment, setShowUPIPayment] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [isGiftWrap, setIsGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");
  
  // Business UPI details (prefer env, fallback to defaults)
  const upiId = import.meta.env.VITE_BUSINESS_UPI_ID || "aarogreen@upi";
  const payeeName = import.meta.env.VITE_BUSINESS_NAME || "AARO Microgreens";

  const getTotalPrice = () => {
    let total = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    // Add gift wrapping fee if selected
    if (isGiftWrap) {
      total += 20;
    }
    return total;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGiftWrapChange = (giftWrap: boolean, message: string) => {
    setIsGiftWrap(giftWrap);
    setGiftMessage(message);
  };

  const handlePlaceOrder = () => {
    // Validation
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!selectedTimeSlot) {
      toast.error("Please select a delivery time slot");
      return;
    }

    // Create order
    const order = {
      customerId: `CUST-${Date.now()}`,
      items: cartItems.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: getTotalPrice(),
      status: 'pending' as const,
      deliveryAddress: `${customerInfo.address}, ${customerInfo.landmark}, ${customerInfo.pincode}`,
      customerInfo: {
        name: customerInfo.name,
        phone: customerInfo.phone,
        email: customerInfo.email || undefined
      },
      paymentMethod
    };

    const newOrder = addOrder(order);
    setOrderId(newOrder.id);
    
    if (paymentMethod === "cod") {
      // For COD, we process the order immediately
      processOrder();
    } else {
      // For UPI, show payment options
      setShowUPIPayment(true);
    }
  };

  const processOrder = () => {
    // Clear cart
    clearCart();
    
    // Show success message
    toast.success("Order placed successfully!", {
      description: `Order ID: ${orderId.substring(0, 8) || 'NEW'}`
    });
    
    // Navigate to order confirmation
    navigate("/");
  };

  const handleUPIPayment = () => {
    // Create UPI deeplink with transaction reference
    const amount = getTotalPrice();
    const note = `${payeeName} Order #${orderId.substring(0, 8) || 'NEW'}`;
    const txnRef = orderId || `ORDER-${Date.now()}`;
    const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}&tr=${encodeURIComponent(txnRef)}`;
    
    // Try to open UPI app
    try {
      window.location.href = upiLink;
      
      // Show a message that payment is being processed
      toast.info("Opening your UPI app...", {
        description: `Amount: ₹${amount} | Please complete the payment in your UPI app`
      });
      
      // Do NOT auto-complete the order here.
      // Wait for user to confirm payment completion manually.
    } catch (error) {
      toast.error("Unable to open UPI app", {
        description: "Please use the QR code or copy the UPI ID manually"
      });
    }
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    toast.success("UPI ID copied to clipboard!");
  };

  if (showUPIPayment) {
    const amount = getTotalPrice();
    const note = `${payeeName} Order`;
    const txnRef = orderId || `ORDER-${Date.now()}`;
    // Create UPI URI for QR code
    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}&tr=${encodeURIComponent(txnRef)}`;
    
    return (
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={() => setShowUPIPayment(false)} 
          className="mb-6 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Checkout
        </Button>

        <div className="max-w-md mx-auto">
          <Card className="dark:bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="w-5 h-5" />
                UPI Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="bg-muted rounded-lg p-4 mb-4 dark:bg-muted/50">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`} 
                    alt="UPI Payment QR Code" 
                    className="mx-auto w-48 h-48"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  Scan this QR code with any UPI app to complete your payment
                </p>
              </div>

              <div className="border-t pt-4 dark:border-muted">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Amount:</span>
                  <span className="font-bold text-lg">₹{amount}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Order ID:</span>
                  <span className="font-mono text-sm">#{orderId.substring(0, 8) || 'NEW'}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  onClick={handleUPIPayment}
                  className="w-full flex items-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  Open UPI App
                </Button>
                <Button 
                  variant="outline"
                  onClick={processOrder}
                  className="w-full"
                >
                  I have completed payment
                </Button>
                
                <div className="relative">
                  <Input 
                    value={upiId} 
                    readOnly 
                    className="pr-20 bg-background"
                  />
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={copyUpiId}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  Copy the UPI ID and paste it in your UPI app
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 dark:bg-blue-900/20 dark:border-blue-800">
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0 dark:text-blue-400" />
                  <div>
                    <h4 className="font-medium text-blue-800 text-sm dark:text-blue-200">Secure Payment</h4>
                    <p className="text-blue-700 text-xs dark:text-blue-300">
                      Your payment information is never stored on our servers. All transactions are processed securely through UPI.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate(-1)} 
        className="mb-6 flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Cart
      </Button>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Order Summary */}
        <div>
          <Card className="dark:bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between py-3 border-b last:border-b-0 dark:border-muted">
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium">₹{item.price * item.quantity}</p>
                </div>
              ))}
              
              {isGiftWrap && (
                <div className="flex justify-between py-3 border-b dark:border-muted">
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-primary" />
                    <span>Gift Wrapping</span>
                  </div>
                  <span className="font-medium">₹20</span>
                </div>
              )}
              
              <div className="mt-4 pt-4 border-t dark:border-muted">
                <div className="flex justify-between font-semibold">
                  <span>Total:</span>
                  <span>₹{getTotalPrice()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Time Slot */}
          <div className="mt-6">
            <DeliveryTimeSlot 
              onSelectTimeSlot={setSelectedTimeSlot}
              selectedSlotId={selectedTimeSlot}
            />
          </div>
          
          {/* Gift Wrapping */}
          <div className="mt-6">
            <GiftWrapping onGiftWrapChange={handleGiftWrapChange} />
          </div>
        </div>

        {/* Customer Information */}
        <div>
          <Card className="dark:bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={customerInfo.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="bg-background"
                />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={customerInfo.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  className="bg-background"
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email (Optional)</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={customerInfo.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  className="bg-background"
                />
              </div>
              
              <div>
                <Label htmlFor="address">Delivery Address *</Label>
                <Textarea
                  id="address"
                  name="address"
                  value={customerInfo.address}
                  onChange={handleInputChange}
                  placeholder="House number, street name"
                  rows={3}
                  className="bg-background"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="landmark">Landmark</Label>
                  <Input
                    id="landmark"
                    name="landmark"
                    value={customerInfo.landmark}
                    onChange={handleInputChange}
                    placeholder="Nearby landmark"
                    className="bg-background"
                  />
                </div>
                
                <div>
                  <Label htmlFor="pincode">Pincode</Label>
                  <Input
                    id="pincode"
                    name="pincode"
                    value={customerInfo.pincode}
                    onChange={handleInputChange}
                    placeholder="Pincode"
                    className="bg-background"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card className="mt-6 dark:bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <Button
                  variant={paymentMethod === "cod" ? "default" : "outline"}
                  className="flex-1 flex items-center gap-2"
                  onClick={() => setPaymentMethod("cod")}
                >
                  <Wallet className="w-4 h-4" />
                  Cash on Delivery
                </Button>
                <Button
                  variant={paymentMethod === "upi" ? "default" : "outline"}
                  className="flex-1 flex items-center gap-2"
                  onClick={() => setPaymentMethod("upi")}
                >
                  <QrCode className="w-4 h-4" />
                  UPI Payment
                </Button>
              </div>
              
              {paymentMethod === "cod" && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 dark:bg-green-900/20 dark:border-green-800">
                  <div className="flex items-start gap-2">
                    <Wallet className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0 dark:text-green-400" />
                    <div>
                      <h4 className="font-medium text-green-800 text-sm dark:text-green-200">Cash on Delivery</h4>
                      <p className="text-green-700 text-xs dark:text-green-300">
                        Pay in cash when your order is delivered. No advance payment required.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {paymentMethod === "upi" && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 dark:bg-blue-900/20 dark:border-blue-800">
                  <div className="flex items-start gap-2">
                    <QrCode className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0 dark:text-blue-400" />
                    <div>
                      <h4 className="font-medium text-blue-800 text-sm dark:text-blue-200">UPI Payment</h4>
                      <p className="text-blue-700 text-xs dark:text-blue-300">
                        Pay instantly using any UPI app. You'll be redirected to complete payment after placing the order.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Place Order Button */}
          <Button 
            onClick={handlePlaceOrder}
            className="w-full mt-6 flex items-center gap-2 py-6 text-lg"
            disabled={cartItems.length === 0}
          >
            <Truck className="w-5 h-5" />
            Place Order - ₹{getTotalPrice()}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
