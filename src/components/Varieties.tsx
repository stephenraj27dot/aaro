import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useDatabase } from "@/context/DatabaseContext";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Leaf, Heart, Zap, Shield, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import InventoryIndicator from "./InventoryIndicator";

const Varieties = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products } = useDatabase();
  
  // Compute readable background classes for benefit boxes in light/dark modes
  const getBenefitBgClasses = (color: string) => {
    // Extract color family from tailwind class like "bg-green-400"
    const match = color.match(/bg-(\w+)-(\d+)/);
    const family = match ? match[1] : "green";
    // Special-case yellow which already uses a lighter base in light mode
    if (family === "yellow") {
      return "bg-yellow-100 dark:bg-yellow-900/30";
    }
    // Special-case amber (wheat) for better dark-mode readability
    if (family === "amber") {
      return "bg-amber-100 dark:bg-amber-900/30";
    }
    // Special-case green (Pea Shoots) to lighten dark-mode background for better contrast
    if (family === "green") {
      return "bg-green-100 dark:bg-green-800/30";
    }
    // Light mode: soft tint; Dark mode: deep tint with transparency for contrast
    return `bg-${family}-50 dark:bg-${family}-900/25`;
  };

  // Compute soft card background similar to sunflower style for all products
  const getCardBgClasses = (color: string) => {
    const match = color.match(/bg-(\w+)-(\d+)/);
    const family = match ? match[1] : "green";
    if (family === "yellow") {
      return "bg-yellow-50 dark:bg-yellow-900/20";
    }
    if (family === "amber") {
      return "bg-amber-50 dark:bg-amber-900/20";
    }
    return `bg-${family}-50/60 dark:bg-${family}-900/15`;
  };
  
  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <section id="varieties" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Microgreen Varieties We Offer</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Carefully grown, harvested fresh, and packed with flavor and nutrition. Each variety offers unique colors, flavors, and health benefits.
          </p>
        </motion.div>

        {/* Exclude featured products here to avoid repetition across sections */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.filter(p => !p.isFeatured).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card 
                className={`border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col cursor-pointer dark:bg-card ${getCardBgClasses(product.color)}`}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <CardContent className="pt-6 text-center flex-grow">
                  <div className="flex justify-between items-start mb-4">
                  <div className={`w-16 h-16 ${product.color} rounded-full mx-auto flex items-center justify-center text-white text-3xl ring-1 ring-border`}>
                      {product.id === "sunflower" ? "🌻" : product.id === "wheat" ? "🌾" : "🌱"}
                    </div>
                    <InventoryIndicator productId={product.id} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-card-foreground hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-foreground/90 mb-4">{product.description}</p>
                  
                  <div className={`rounded-lg p-4 mb-4 text-left ${getBenefitBgClasses(product.color)}`}>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-foreground">
                      <Leaf className="w-4 h-4" />
                      <span>
                        {['sunflower','wheat'].includes(product.id) ? 'சுகாதார நன்மைகள்' : 'Health Benefits'}
                      </span>
                    </h4>
                    <ul className="space-y-1 text-foreground">
                      {product.advantages.map((advantage, idx) => (
                        <li key={idx} className="text-sm flex items-start gap-2">
                          <span>•</span>
                          <span>{advantage}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                      size="sm"
                      className="rounded-full w-full sm:w-auto"
                    >
                      Add to Cart
                    </Button>
                  </div>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Varieties;
