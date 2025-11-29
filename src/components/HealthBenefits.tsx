import { Card, CardContent } from "@/components/ui/card";
import { Brain, Activity, TrendingUp, Sprout } from "lucide-react";
import familyImage from "@/assets/family-wellness.jpg";
import { motion } from "framer-motion";

const HealthBenefits = () => {
  const benefits = [
    {
      icon: Brain,
      title: "Brain Health",
      description: "Rich in folate and vitamin K, supporting cognitive function and mental clarity."
    },
    {
      icon: Activity,
      title: "Heart Health",
      description: "High in nitrates that help lower blood pressure and improve cardiovascular function."
    },
    {
      icon: TrendingUp,
      title: "Immunity Boost",
      description: "Packed with antioxidants and vitamin C to strengthen your body's defense system."
    },
    {
      icon: Sprout,
      title: "Gut Wellness",
      description: "High fiber content aids digestion and promotes a healthy gut microbiome."
    }
  ];

  return (
    <section id="why" className="py-16 md:py-24 bg-muted dark:bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={familyImage} 
                alt="Happy family enjoying healthy meals with microgreens" 
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Why Microgreens for Family Wellness?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              With 40x more nutrients than mature vegetables, microgreens are nature's most concentrated source of vitamins, minerals and antioxidants. Just a small handful delivers remarkable health benefits.
            </p>
            
            <div className="space-y-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div 
                    key={index}
                    className="flex gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="bg-accent/20 rounded-full p-3 mt-1">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
            <motion.div 
              className="mt-8 p-4 bg-card rounded-lg border dark:bg-card/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-lg font-semibold mb-3 text-primary">Colorful Nutrition</h3>
              <p className="text-muted-foreground mb-3">
                Each microgreen variety offers unique phytonutrients and colors:
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                  <span className="text-sm">Alfalfa (Green) - Rich in chlorophyll</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-purple-400 rounded-full"></span>
                  <span className="text-sm">Turnip (Purple) - High in anthocyanins</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-red-400 rounded-full"></span>
                  <span className="text-sm">Radish (Red) - Contains sulforaphane</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                  <span className="text-sm">Mustard (Yellow) - Glucosinolate rich</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                  <span className="text-sm">Sunflower (Yellow) - High protein content</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  <span className="text-sm">Pea Shoots (Green) - Rich in vitamins</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HealthBenefits;