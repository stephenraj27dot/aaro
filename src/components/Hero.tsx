import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, MapPin } from "lucide-react";
import heroImage from "@/assets/microgreens-hero.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  const highlights = [
    "40x more nutrients than mature veggies",
    "Boosts immunity and gut health",
    "100% fresh & pesticide-free",
    "Adds flavor & crunch to every meal",
    "Vibrant colors for visual appeal"
  ];

  return (
    <section id="home" className="hero-gradient py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <Badge className="bg-accent text-accent-foreground hover:bg-accent/90">
                100% Fresh • Pesticide-Free
              </Badge>
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Fresh Microgreens for a Healthier Life
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              40x more nutrients than mature veggies, grown locally and delivered fresh from farm to table in Chennai.
            </motion.p>
            
            <motion.ul 
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {highlights.map((item, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
                >
                  <div className="bg-accent rounded-full p-1">
                    <Check className="w-4 h-4 text-accent-foreground" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <Button asChild size="lg" className="rounded-full text-base">
                <a href="https://wa.me/919787434440" target="_blank" rel="noopener noreferrer">
                  Order Instantly on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base">
                <a href="#varieties">View Varieties</a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <motion.img
                src={heroImage}
                alt="Fresh microgreens in a bowl showcasing vibrant colors and textures"
                className="w-full h-auto object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                loading="eager"
              />
            </div>
            <motion.div 
              className="bg-card rounded-2xl p-6 shadow-lg flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="bg-accent/20 rounded-full p-3">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="font-semibold text-foreground">Serving Chennai</div>
                <div className="text-sm text-muted-foreground">Farm-fresh delivery from Puthagaram, Kolathur</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;