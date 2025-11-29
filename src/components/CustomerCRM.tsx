import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDatabase } from "@/context/DatabaseContext";
import { Search, Phone, Mail, ShoppingCart, Star } from "lucide-react";

interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: Date;
  loyaltyPoints: number;
}

const CustomerCRM = () => {
  const { orders } = useDatabase();
  const [searchTerm, setSearchTerm] = useState("");
  
  // Process orders to create customer data
  const customers = useMemo(() => {
    const customerMap = new Map<string, Customer>();
    
    orders.forEach(order => {
      const customerId = order.customerInfo.phone;
      
      if (customerMap.has(customerId)) {
        // Update existing customer
        const existingCustomer = customerMap.get(customerId)!;
        customerMap.set(customerId, {
          ...existingCustomer,
          totalOrders: existingCustomer.totalOrders + 1,
          totalSpent: existingCustomer.totalSpent + order.totalAmount,
          lastOrderDate: new Date(order.createdAt) > existingCustomer.lastOrderDate 
            ? new Date(order.createdAt) 
            : existingCustomer.lastOrderDate
        });
      } else {
        // Create new customer
        customerMap.set(customerId, {
          id: customerId,
          name: order.customerInfo.name,
          phone: order.customerInfo.phone,
          email: order.customerInfo.email,
          totalOrders: 1,
          totalSpent: order.totalAmount,
          lastOrderDate: new Date(order.createdAt),
          loyaltyPoints: Math.floor(order.totalAmount / 10) // 1 point per ₹10 spent
        });
      }
    });
    
    return Array.from(customerMap.values());
  }, [orders]);
  
  // Filter customers based on search term
  const filteredCustomers = useMemo(() => {
    if (!searchTerm) return customers;
    
    return customers.filter(customer => 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      (customer.email && customer.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [customers, searchTerm]);
  
  // Sort customers by total spent (descending)
  const sortedCustomers = useMemo(() => {
    return [...filteredCustomers].sort((a, b) => b.totalSpent - a.totalSpent);
  }, [filteredCustomers]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Customer Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search customers by name, phone, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>Export</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedCustomers.map((customer) => (
          <Card key={customer.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{customer.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <Phone className="w-3 h-3" />
                    <span>{customer.phone}</span>
                  </div>
                  {customer.email && (
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <Mail className="w-3 h-3" />
                      <span>{customer.email}</span>
                    </div>
                  )}
                </div>
                <div className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  {customer.loyaltyPoints}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <ShoppingCart className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Orders</span>
                  </div>
                  <p className="font-bold text-lg">{customer.totalOrders}</p>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-sm text-muted-foreground mb-1">Total Spent</div>
                  <p className="font-bold text-lg">₹{customer.totalSpent}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Last order: {customer.lastOrderDate.toLocaleDateString()}
                </p>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    View Orders
                  </Button>
                  <Button size="sm" className="flex-1">
                    Contact
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {sortedCustomers.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No customers found</h3>
            <p className="text-muted-foreground">
              {searchTerm 
                ? "No customers match your search criteria." 
                : "No customer data available yet."}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CustomerCRM;