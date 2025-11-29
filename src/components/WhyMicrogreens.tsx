import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Shield, Leaf, Globe } from "lucide-react";
import { motion } from "framer-motion";

const WhyMicrogreens = () => {
  const features = [
    {
      icon: Sparkles,
      title: "40x More Nutrients",
      description: "Microgreens pack a punch with up to 40 times the nutrients of mature vegetables, making them a superfood.",
    },
    {
      icon: Shield,
      title: "Boost Immunity & Gut Health",
      description: "Rich in antioxidants, they support your immune system and gut health naturally.",
    },
    {
      icon: Leaf,
      title: "Fresh & Pesticide-Free",
      description: "Grown without chemicals, ensuring you get clean, safe, and organic greens every time.",
    },
    {
      icon: Globe,
      title: "Eco-Friendly & Local",
      description: "Grown locally in Chennai, supporting sustainable and eco-friendly farming practices.",
    },
  ];

  return (
    <section id="why" className="section-alt-bg py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Microgreens?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the incredible health benefits and advantages of microgreens for your lifestyle and diet. Available in vibrant colors for visual appeal.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-2 h-full">
                  <CardContent className="pt-6">
                    <div className="bg-accent rounded-full w-14 h-14 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-accent-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-card-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
        
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="inline-flex flex-wrap justify-center gap-2">
            <span className="px-3 py-1 bg-green-400 text-white rounded-full text-sm">Alfalfa</span>
            <span className="px-3 py-1 bg-purple-400 text-white rounded-full text-sm">Turnip</span>
            <span className="px-3 py-1 bg-red-400 text-white rounded-full text-sm">Radish</span>
            <span className="px-3 py-1 bg-yellow-400 text-white rounded-full text-sm">Mustard</span>
            <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm">Sunflower</span>
            <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm">Pea Shoots</span>
          </div>
          <p className="mt-4 text-muted-foreground">
            Each variety offers unique colors, flavors, and nutritional profiles
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyMicrogreens;