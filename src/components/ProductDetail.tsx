import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { useDatabase } from "@/context/DatabaseContext";
import { toast } from "sonner";
import { ArrowLeft, ShoppingCart, Shield, Truck, RotateCcw, Leaf } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import ProductReviews from "./ProductReviews";
import RelatedProducts from "./RelatedProducts";
import InventoryIndicator from "./InventoryIndicator";

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();
  const { products } = useDatabase();
  const [quantity, setQuantity] = useState(1);

  // Compute readable background classes for benefit boxes in light/dark modes
  const getBenefitBgClasses = (color: string) => {
    const match = color?.match(/bg-(\w+)-(\d+)/);
    const family = match ? match[1] : "green";
    if (family === "yellow") {
      return "bg-yellow-100 dark:bg-yellow-900/30";
    }
    if (family === "amber") {
      return "bg-amber-100 dark:bg-amber-900/30";
    }
    if (family === "green") {
      return "bg-green-100 dark:bg-green-800/30";
    }
    return `bg-${family}-50 dark:bg-${family}-900/25`;
  };

  // Get product from database
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Button onClick={() => navigate("/")}>Back to Home</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price
    });
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price
    });
    navigate("/checkout");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate(-1)} 
        className="mb-6 flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Button>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="flex flex-col items-center">
          <Card className="w-full max-w-md mx-auto">
            <CardContent className="p-8 flex flex-col items-center">
              <div className={`w-48 h-48 ${product.color} rounded-full flex items-center justify-center text-8xl mb-6 ring-1 ring-border text-white`}>
                {product.image}
              </div>
              <div className="grid grid-cols-4 gap-2 mt-4 w-full">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`w-16 h-16 ${product.color} rounded-lg flex items-center justify-center text-2xl text-white`}>
                    {product.image}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Details */}
        <div>
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
            <InventoryIndicator productId={product.id} />
          </div>
          <p className="text-foreground/90 mb-6">{product.description}</p>

          <div className={`rounded-lg p-4 mb-6 ${getBenefitBgClasses(product.color || 'bg-green-400')}`}>
            <h3 className="font-semibold mb-2 text-foreground">
              {['sunflower','wheat'].includes(product.id) ? 'சுகாதார நன்மைகள்' : 'Health Benefits'}
            </h3>
            <ul className="space-y-1 text-foreground">
              {product.advantages.map((advantage, idx) => (
                <li key={idx} className="text-sm flex items-start gap-2">
                  <span>•</span>
                  <span>{advantage}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-4 mb-6">
            {/* Price display removed for all products */}
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </Button>
              <span className="w-12 text-center">{quantity}</span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </Button>
            </div>
            <span className="text-muted-foreground">Quantity</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button 
              onClick={handleAddToCart}
              className="flex items-center gap-2 rounded-full"
              size="lg"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </Button>
            <Button 
              onClick={handleBuyNow}
              className="flex items-center gap-2 rounded-full"
              size="lg"
              variant="outline"
            >
              Buy Now
            </Button>
          </div>

          <div className="border-t pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Truck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Fast Delivery</p>
                  <p className="text-xs text-muted-foreground">{product.deliveryInfo.estimatedDelivery}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <RotateCcw className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Easy Returns</p>
                  <p className="text-xs text-muted-foreground">{product.deliveryInfo.returnPolicy}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Secure Payment</p>
                  <p className="text-xs text-muted-foreground">100% Secure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Reviews */}
      <div className="mt-16">
        <ProductReviews />
      </div>

      {/* Related Products */}
      <RelatedProducts currentProductId={product.id} />
    </div>
  );
};

export default ProductDetail;
