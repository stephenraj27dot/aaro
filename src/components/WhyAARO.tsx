import { Card, CardContent } from "@/components/ui/card";
import { MapPin, ShieldCheck, Truck, Heart } from "lucide-react";

const WhyAARO = () => {
  const reasons = [
    {
      icon: MapPin,
      title: "Locally Grown in Chennai",
      description: "Farm at Puthagaram, Kolathur, ensuring freshness & supporting local farmers.",
    },
    {
      icon: ShieldCheck,
      title: "Zero Pesticides, 100% Natural",
      description: "Chemical-free greens for safe consumption for all ages.",
    },
    {
      icon: Truck,
      title: "Farm-to-Table Freshness",
      description: "Harvested and delivered quickly for peak freshness and nutrition.",
    },
    {
      icon: Heart,
      title: "Loved by Families & Fitness Enthusiasts",
      description: "Perfect for home kitchens, gyms, cafés, and health-conscious consumers.",
    },
  ];

  return (
    <section id="why-aro" className="py-16 md:py-24 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">Why AARO Microgreen?</h2>
          <p className="text-xl text-muted-foreground font-semibold">Brand TruST — Grown Locally with Love</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Card key={index} className="border-border hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-card-foreground">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="rounded-2xl p-6 max-w-md mx-auto text-center border border-border bg-primary/10 dark:bg-primary/15 shadow-lg">
          <div className="flex items-center justify-center mb-3">
            <span className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              FSSAI Registered
            </span>
          </div>
          <p className="text-sm text-card-foreground font-medium">FSSAI No: 22425524000486</p>
          <p className="text-sm text-muted-foreground">Dr. MKR Balan</p>
        </div>
      </div>
    </section>
  );
};

export default WhyAARO;
