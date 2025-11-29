import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDatabase } from "@/context/DatabaseContext";
import { Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RelatedProductsProps {
  currentProductId: string;
}

const RelatedProducts = ({ currentProductId }: RelatedProductsProps) => {
  const navigate = useNavigate();
  const { products } = useDatabase();
  
  const getBenefitBgClasses = (color: string) => {
    const match = color?.match(/bg-(\w+)-(\d+)/);
    const family = match ? match[1] : "green";
    if (family === "yellow") {
      return "bg-yellow-100 dark:bg-yellow-900/30";
    }
    if (family === "green") {
      return "bg-green-100 dark:bg-green-800/30";
    }
    return `bg-${family}-50 dark:bg-${family}-900/25`;
  };
  
  // Filter out the current product and take the first 3 as related
  const relatedProducts = products
    .filter(product => product.id !== currentProductId)
    .slice(0, 3);

  if (relatedProducts.length === 0) return null;

  return (
    <div className="mt-16">
      <h3 className="text-2xl font-bold mb-6">You Might Also Like</h3>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedProducts.map((product) => (
          <Card 
            key={product.id}
            className="border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col cursor-pointer dark:bg-card"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <CardContent className="pt-6 text-center flex-grow">
              <div className={`w-16 h-16 ${product.color} rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl ring-1 ring-border`}>
                {product.id === "sunflower" ? "🌻" : "🌱"}
              </div>
              <h4 className="text-lg font-semibold mb-2 text-card-foreground hover:text-primary transition-colors">
                {product.name}
              </h4>
              <p className="text-foreground/90 text-sm mb-4 line-clamp-2">
                {product.description}
              </p>
              
              <div className={`rounded-lg p-3 mb-4 text-left ${getBenefitBgClasses(product.color || 'bg-green-400')}`}>
                <h5 className="font-semibold mb-1 flex items-center gap-1 text-sm">
                  <Leaf className="w-3 h-3" />
                  <span>Key Benefit</span>
                </h5>
                <p className="text-xs text-foreground/90">
                  {product.advantages[0]}
                </p>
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
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
