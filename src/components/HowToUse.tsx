import { Card, CardContent } from "@/components/ui/card";
import { Salad, Sandwich, BlendIcon, Soup, Coffee } from "lucide-react";
import { motion } from "framer-motion";

const HowToUse = () => {
  const uses = [
    {
      icon: Salad,
      title: "Top Your Salads",
      description: "Sprinkle on salads for an instant nutrient boost and vibrant color. Mix different varieties for a rainbow effect!",
    },
    {
      icon: Sandwich,
      title: "Upgrade Sandwiches & Wraps",
      description: "Add microgreens to sandwiches, burgers, and rolls for crunch, nutrition, and beautiful presentation.",
    },
    {
      icon: BlendIcon,
      title: "Blend into Smoothies",
      description: "Toss a handful into green smoothies or fresh juices for extra nutrients. Green and purple varieties add stunning colors!",
    },
    {
      icon: Soup,
      title: "Garnish Your Meals",
      description: "Finish soups, noodles, rice bowls, and dals with fresh microgreens garnishing for visual appeal and taste.",
    },
    {
      icon: Coffee,
      title: "Power Up Breakfast",
      description: "Add to omelets, toast, pongal, or upma for flavor, health benefits, and beautiful color contrast.",
    },
  ];

  return (
    <section id="howto" className="section-alt-bg py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">How to Use Microgreens?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enjoy the vibrant colors and flavors of our microgreens in various dishes. Each variety adds unique visual appeal and nutritional benefits.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {uses.map((use, index) => {
            const Icon = use.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-border hover:shadow-lg transition-all duration-300 h-full">
                  <CardContent className="pt-6">
                    <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-card-foreground">{use.title}</h3>
                    <p className="text-muted-foreground">{use.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.p 
          className="text-center text-muted-foreground italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          No cooking needed — rinse and enjoy fresh for maximum nutrition and vibrant colors.
        </motion.p>
      </div>
    </section>
  );
};

export default HowToUse;