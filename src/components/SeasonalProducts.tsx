import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDatabase } from "@/context/DatabaseContext";
import { Leaf, Calendar, Sun, Cloud, Snowflake, TreePine } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Product = {
  id: string;
  name: string;
  description?: string;
  color?: string;
  advantages?: string[];
};

const SeasonalProducts = () => {
  const navigate = useNavigate();
  const { getSeasonalProducts } = useDatabase();
  const [currentSeason, setCurrentSeason] = useState<"spring" | "summer" | "autumn" | "winter">("spring");
  const [seasonalProducts, setSeasonalProducts] = useState<Product[]>([]);

  // Determine current season based on month
  useEffect(() => {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) {
      setCurrentSeason("spring");
    } else if (month >= 5 && month <= 7) {
      setCurrentSeason("summer");
    } else if (month >= 8 && month <= 10) {
      setCurrentSeason("autumn");
    } else {
      setCurrentSeason("winter");
    }
  }, []);

  // Get seasonal products when season changes
  useEffect(() => {
    const products = getSeasonalProducts(currentSeason);
    setSeasonalProducts(products);
  }, [currentSeason, getSeasonalProducts]);

  // Season configuration
  const seasonConfig = {
    spring: { 
      name: "Spring Harvest", 
      icon: <Leaf className="w-5 h-5" />,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-900/20"
    },
    summer: { 
      name: "Summer Specials", 
      icon: <Sun className="w-5 h-5" />,
      color: "text-yellow-600 dark:text-yellow-400",
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20"
    },
    autumn: { 
      name: "Autumn Picks", 
      icon: <TreePine className="w-5 h-5" />,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-50 dark:bg-orange-900/20"
    },
    winter: { 
      name: "Winter Essentials", 
      icon: <Snowflake className="w-5 h-5" />,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    }
  };

  const currentSeasonConfig = seasonConfig[currentSeason];

  // Define the seasons array for mapping
  const seasons: Array<"spring" | "summer" | "autumn" | "winter"> = ["spring", "summer", "autumn", "winter"];

  return (
    <section className="py-16 md:py-24 bg-muted/30 dark:bg-muted/10">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Calendar className="w-6 h-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Seasonal Microgreens</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the freshest microgreens available this season, harvested at peak freshness for maximum nutrition.
          </p>
        </motion.div>

        {/* Season Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {seasons.map((season) => {
            const config = seasonConfig[season];
            return (
              <Button
                key={season}
                variant={currentSeason === season ? "default" : "outline"}
                className={`flex items-center gap-2 ${
                  currentSeason === season 
                    ? `${config.bgColor} ${config.color} hover:${config.bgColor}` 
                    : ""
                }`}
                onClick={() => setCurrentSeason(season)}
              >
                {config.icon}
                {config.name}
              </Button>
            );
          })}
        </div>

        {/* Seasonal Products */}
        {seasonalProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {seasonalProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
              >
              <Card 
                className="border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col cursor-pointer dark:bg-card"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <CardContent className="pt-6 text-center flex-grow">
                  <div className={`w-16 h-16 ${product.color} rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl`}>
                    {product.id === "sunflower" ? "🌻" : "🌱"}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-card-foreground hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-foreground/90 mb-4">{product.description}</p>
                  
                  <div className={`rounded-lg p-4 mb-4 text-left ${
                    product.color === 'bg-yellow-100'
                      ? 'bg-yellow-100 dark:bg-yellow-900/30'
                      : product.color.startsWith('bg-amber')
                        ? 'bg-amber-100 dark:bg-amber-900/30'
                        : product.color.replace('bg-', 'bg-').replace('400', '50').replace('500', '50')
                  }`}>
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
                    className="rounded-full"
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
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products available for this season.</p>
          </div>
        )}

        {/* Seasonal Message */}
        <motion.div
          className={`mt-12 p-6 rounded-lg ${currentSeasonConfig.bgColor}`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              {currentSeasonConfig.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4">Why {currentSeasonConfig.name}?</h3>
            <p className="text-muted-foreground">
              During {currentSeason}, our microgreens are at their peak nutritional value and flavor. 
              The optimal growing conditions of this season produce the most vibrant colors, 
              robust textures, and concentrated nutrients. Harvested fresh daily, these microgreens 
              offer the best taste and health benefits for your meals.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SeasonalProducts;
