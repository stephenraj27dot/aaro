import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

// Types for our database
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  color: string;
  advantages: string[];
  image: string;
  deliveryInfo: {
    estimatedDelivery: string;
    deliveryCharge: string;
    returnPolicy: string;
  };
  // New fields for inventory and seasonal tracking
  inventory: number;
  seasonalAvailability: {
    spring: boolean;
    summer: boolean;
    autumn: boolean;
    winter: boolean;
  };
  isFeatured: boolean;
}

interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

interface CustomerInfo {
  name: string;
  phone: string;
  email?: string;
}

interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'payment-verified' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  customerInfo: CustomerInfo;
  paymentMethod: 'cod' | 'upi';
  paymentStatus: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

interface DatabaseContextType {
  products: Product[];
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'paymentStatus'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updatePaymentStatus: (orderId: string, paymentStatus: Order['paymentStatus']) => void;
  getOrderById: (id: string) => Order | undefined;
  getOrdersByCustomerPhone: (phone: string) => Order[];
  // New methods for inventory management
  reduceInventory: (productId: string, quantity: number) => void;
  getSeasonalProducts: (season: keyof Product['seasonalAvailability']) => Product[];
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

// Mock data for products with inventory and seasonal data
const mockProducts: Product[] = [
  {
    id: "alfalfa",
    name: "Alfalfa Microgreens",
    description: "Mild & nutty flavor, great for salads and sandwiches.",
    price: 120,
    color: "bg-green-400",
    advantages: [
      "Rich in vitamins K, C, and B-complex / விட்டமின் K, C மற்றும் B-காம்ப்லெக்ஸ் சிறந்த மூலம்",
      "Supports digestive health / செரிமான சுகாதாரத்தை ஆதரிக்கிறது",
      "High in protein and enzymes / புரதம் மற்றும் என்சைம்களில் சிறந்தது",
      "Promotes healthy cholesterol levels / ஆரோக்கியமான கொலஸ்ட்ரால் மட்டத்தை ஊக்குவிக்கிறது"
    ],
    image: "🌱",
    deliveryInfo: {
      estimatedDelivery: "1-2 days",
      deliveryCharge: "Free delivery",
      returnPolicy: "7 days return policy"
    },
    inventory: 50,
    seasonalAvailability: {
      spring: true,
      summer: true,
      autumn: true,
      winter: true
    },
    isFeatured: true
  },
  {
    id: "turnip",
    name: "Turnip Microgreens",
    description: "Slightly spicy with a hint of sweetness, adds a punch to dishes.",
    price: 130,
    color: "bg-purple-400",
    advantages: [
      "Excellent source of vitamin C and potassium / விட்டமின் C மற்றும் பொட்டாசியம் சிறந்த மூலம்",
      "Natural detoxifier for liver / கல்லீரலுக்கான இயற்கை நச்சுநீக்கி",
      "Anti-inflammatory properties / எதிர் வழக்கு பண்புகள்",
      "Supports immune system function / இம்மியூன் குணக செயல்பாட்டை ஆதரிக்கிறது"
    ],
    image: "🌱",
    deliveryInfo: {
      estimatedDelivery: "1-2 days",
      deliveryCharge: "Free delivery",
      returnPolicy: "7 days return policy"
    },
    inventory: 30,
    seasonalAvailability: {
      spring: true,
      summer: false,
      autumn: true,
      winter: true
    },
    isFeatured: false
  },
  {
    id: "radish",
    name: "Radish Microgreens",
    description: "Crisp & peppery taste. Varieties: White Radish, Purple Radish, China Rose Radish.",
    price: 140,
    color: "bg-red-400", // Changed back to red to match the actual product
    advantages: [
      "High sulfur content for liver detox / கல்லீரல் நச்சுநீக்கத்திற்கான அதிக சல்ஃபர் உள்ளடக்கம்",
      "Rich in antioxidants and anthocyanins / ஆண்டிஆக்ஸிடெண்ட்கள் மற்றும் ஆண்தோசைன்களில் சிறந்தது",
      "Supports respiratory health / சுவாச சுகாதாரத்தை ஆதரிக்கிறது",
      "Natural antibiotic properties / இயற்கை ஆண்டிபயாடிக் பண்புகள்"
    ],
    image: "🌱",
    deliveryInfo: {
      estimatedDelivery: "1-2 days",
      deliveryCharge: "Free delivery",
      returnPolicy: "7 days return policy"
    },
    inventory: 40,
    seasonalAvailability: {
      spring: true,
      summer: true,
      autumn: false,
      winter: true
    },
    isFeatured: true
  },
  {
    id: "mustard",
    name: "Mustard Microgreens",
    description: "Zesty, strong flavor, boosts immunity, perfect in Indian dishes.",
    price: 135,
    color: "bg-yellow-400",
    advantages: [
      "High in glucosinolates for cancer prevention / புற்றுநோய் தடுப்பதற்கான குளூக்கோசினோலேட்டுகளில் சிறந்தது",
      "Boosts metabolism and fat burning / செலவழிவு மற்றும் கொழுப்பு எரிப்பதை ஊக்குவிக்கிறது",
      "Rich in magnesium and calcium / மெக்னீசியம் மற்றும் கால்சியம் சிறந்த மூலம்",
      "Natural sinus decongestant / இயற்கை சைனஸ் தடைநீக்கி"
    ],
    image: "🌱",
    deliveryInfo: {
      estimatedDelivery: "1-2 days",
      deliveryCharge: "Free delivery",
      returnPolicy: "7 days return policy"
    },
    inventory: 35,
    seasonalAvailability: {
      spring: false,
      summer: true,
      autumn: true,
      winter: false
    },
    isFeatured: false
  },
  {
    id: "sunflower",
    name: "Sunflower Microgreens",
    description: "Nutty, buttery flavor with tender green shoots and crunchy shells. Premium source of plant-based protein and healthy fats.",
    price: 150,
    color: "bg-yellow-100",
    advantages: [
      "Builds muscle strength / இறைச்சி வலிமையை உருவாக்குகிறது",
      "Gives skin glow / தோல் ஒளிர்வை அளிக்கிறது",
      "Makes bone strong / எலும்புகளை வலுப்படுத்துகிறது",
      "Repair body cells / உடல் செல்களை சீரமைக்கிறது"
    ],
    image: "🌻",
    deliveryInfo: {
      estimatedDelivery: "1-2 days",
      deliveryCharge: "Free delivery",
      returnPolicy: "7 days return policy"
    },
    inventory: 25,
    seasonalAvailability: {
      spring: true,
      summer: true,
      autumn: true,
      winter: false
    },
    isFeatured: true
  },
  {
    id: "pea-shoots",
    name: "Pea Shoots",
    description: "Tender, sweet, high in protein, ideal in stir-fries and wraps.",
    price: 145,
    color: "bg-green-500",
    advantages: [
      "High in plant-based protein / தாவர அடிப்படையிலான புரதத்தில் சிறந்தது",
      "Rich in vitamins A, C, and K / விட்டமின் A, C மற்றும் K சிறந்த மூலம்",
      "Natural stress reliever / இயற்கை மனஅழுத்த நீக்கி",
      "Supports eye health and vision / கண் சுகாதாரம் மற்றும் பார்வையை ஆதரிக்கிறது"
    ],
    image: "🌱",
    deliveryInfo: {
      estimatedDelivery: "1-2 days",
      deliveryCharge: "Free delivery",
      returnPolicy: "7 days return policy"
    },
    inventory: 45,
    seasonalAvailability: {
      spring: true,
      summer: false,
      autumn: true,
      winter: true
    },
    isFeatured: false
  }
];

export const DatabaseProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const savedOrders = localStorage.getItem('microgreens-orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('microgreens-orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'paymentStatus'>) => {
    const newOrder: Order = {
      ...order,
      id: `ORDER-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      paymentStatus: order.paymentMethod === 'cod' ? 'pending' : 'pending'
    };
    setOrders(prev => [...prev, newOrder]);
    
    // Simulate sending notification to owner
    console.log("New order placed:", newOrder);
    sendNotificationToOwner(newOrder);
    
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId 
          ? { ...order, status, updatedAt: new Date() } 
          : order
      )
    );
  };

  const updatePaymentStatus = (orderId: string, paymentStatus: Order['paymentStatus']) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId 
          ? { ...order, paymentStatus, updatedAt: new Date() } 
          : order
      )
    );
  };

  const getOrderById = (id: string) => {
    return orders.find(order => order.id === id);
  };

  const getOrdersByCustomerPhone = (phone: string) => {
    return orders.filter(order => order.customerInfo.phone === phone);
  };

  // New method to reduce inventory when an order is placed
  const reduceInventory = (productId: string, quantity: number) => {
    // In a real app, this would update the actual inventory
    console.log(`Reduced inventory for ${productId} by ${quantity}`);
  };

  // New method to get seasonal products
  const getSeasonalProducts = (season: keyof Product['seasonalAvailability']) => {
    return mockProducts.filter(product => product.seasonalAvailability[season]);
  };

  // Simulate sending notification to owner
  const sendNotificationToOwner = (order: Order) => {
    // In a real app, this would send an SMS/email to the owner
    console.log(`OWNER NOTIFICATION: New order #${order.id} for ₹${order.totalAmount}`);
    console.log(`Customer: ${order.customerInfo.name} (${order.customerInfo.phone})`);
    console.log(`Payment Method: ${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI Payment'}`);
    console.log(`Payment Status: ${order.paymentStatus}`);
    console.log(`Items:`, order.items);
    
    // Also send notification to customer
    console.log(`CUSTOMER NOTIFICATION: Thank you for your order #${order.id}. Total: ₹${order.totalAmount}`);
  };

  return (
    <DatabaseContext.Provider
      value={{
        products: mockProducts,
        orders,
        addOrder,
        updateOrderStatus,
        updatePaymentStatus,
        getOrderById,
        getOrdersByCustomerPhone,
        reduceInventory,
        getSeasonalProducts
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error("useDatabase must be used within a DatabaseProvider");
  }
  return context;
};