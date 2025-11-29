import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDatabase } from "@/context/DatabaseContext";
import { Leaf, Star, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import InventoryIndicator from "./InventoryIndicator";

type Product = {
  id: string;
  name: string;
  description?: string;
  color?: string;
  isFeatured?: boolean;
  advantages?: string[];
};

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const { products } = useDatabase();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  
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

  // Soft card background similar to sunflower style for all products
  const getCardBgClasses = (color: string) => {
    const match = color?.match(/bg-(\w+)-(\d+)/);
    const family = match ? match[1] : "green";
    if (family === "yellow") {
      return "bg-yellow-50 dark:bg-yellow-900/20";
    }
    if (family === "amber") {
      return "bg-amber-50 dark:bg-amber-900/20";
    }
    return `bg-${family}-50/60 dark:bg-${family}-900/15`;
  };

  useEffect(() => {
    // Filter featured products
    const featured = products.filter(product => product.isFeatured);
    setFeaturedProducts(featured);
  }, [products]);

  if (featuredProducts.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Star className="w-6 h-6 text-yellow-500" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Featured Microgreens</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our most popular and nutrient-dense microgreens, handpicked for their exceptional quality and taste.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
            >
            <Card 
              className={`border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col cursor-pointer relative overflow-hidden dark:bg-card ${getCardBgClasses(product.color || 'bg-green-400')}`}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              {/* Featured Badge */}
              <div className="absolute top-4 right-4 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3" />
                FEATURED
              </div>
              
              <CardContent className="pt-6 text-center flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-16 h-16 ${product.color} rounded-full mx-auto flex items-center justify-center text-white text-3xl ring-1 ring-border`}>
                    {product.id === "sunflower" ? "🌻" : product.id === "wheat" ? "🌾" : "🌱"}
                  </div>
                  <InventoryIndicator productId={product.id} />
                </div>
                
                <h3 className="text-xl font-semibold mb-2 text-card-foreground hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-foreground/90 mb-4">{product.description}</p>
                
                <div className={`rounded-lg p-4 mb-4 text-left ${getBenefitBgClasses(product.color || 'bg-green-400')}`}>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-foreground">
                    <Leaf className="w-4 h-4" />
                    <span>
                      {['sunflower','wheat'].includes(product.id) ? 'சுகாதார நன்மைகள்' : 'Health Benefits'}
                    </span>
                  </h4>
                  <ul className="space-y-1 text-foreground">
                    {product.advantages.slice(0, 2).map((advantage: string, idx: number) => (
                      <li key={idx} className="text-sm flex items-start gap-2">
                        <span>•</span>
                        <span>{advantage}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button 
                  size="sm"
                  className="rounded-full w-full sm:w-auto"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/product/${product.id}`);
                  }}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            className="rounded-full"
            onClick={() => navigate('/#varieties')}
          >
            <Zap className="w-4 h-4 mr-2" />
            View All Varieties
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
