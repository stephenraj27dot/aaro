import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Subscription = () => {
  const [selectedPlan, setSelectedPlan] = useState("monthly");
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  const plans = [
    {
      id: "weekly",
      name: "Weekly Delivery",
      description: "Fresh microgreens every week",
      price: 400,
      frequency: "per week",
    },
    {
      id: "bi-weekly",
      name: "Bi-Weekly Delivery",
      description: "Fresh microgreens every two weeks",
      price: 700,
      frequency: "per fortnight",
    },
    {
      id: "monthly",
      name: "Monthly Delivery",
      description: "Fresh microgreens every month",
      price: 1200,
      frequency: "per month",
      popular: true,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);

    try {
      // In a real app, this would send to a backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success("Subscription request received!", {
        description: `We'll contact you at ${email} to confirm your ${plans.find(p => p.id === selectedPlan)?.name} subscription.`,
      });
      
      setEmail("");
    } catch (error) {
      toast.error("Something went wrong", {
        description: "Please try again or contact us directly.",
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <section id="subscription" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Regular Delivery Subscription</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Never run out of fresh microgreens! Subscribe to regular deliveries and enjoy consistent health benefits.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-border dark:bg-card">
              <CardHeader>
                <CardTitle>Choose Your Plan</CardTitle>
                <CardDescription>Select a delivery frequency that works for you</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedPlan} onValueChange={setSelectedPlan} className="space-y-4">
                  {plans.map((plan) => (
                    <div key={plan.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-primary transition-colors dark:border-muted dark:hover:border-primary dark:bg-card">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value={plan.id} id={plan.id} />
                        <Label htmlFor={plan.id} className="cursor-pointer">
                          <div className="font-medium">{plan.name}</div>
                          <div className="text-sm text-muted-foreground">{plan.description}</div>
                        </Label>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">₹{plan.price}</div>
                        <div className="text-sm text-muted-foreground">{plan.frequency}</div>
                      </div>
                      {plan.popular && (
                        <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="border-border dark:bg-card">
              <CardHeader>
                <CardTitle>Subscribe Now</CardTitle>
                <CardDescription>Enter your email to get started</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-background"
                    />
                  </div>
                  
                  <div className="p-4 bg-muted rounded-lg dark:bg-muted/50">
                    <div className="flex justify-between">
                      <span>Selected Plan:</span>
                      <span className="font-medium">
                        {plans.find(p => p.id === selectedPlan)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between mt-2">
                      <span>Price:</span>
                      <span className="font-semibold text-lg">
                        ₹{plans.find(p => p.id === selectedPlan)?.price}
                      </span>
                    </div>
                  </div>
                  
                  <Button type="submit" className="w-full rounded-full" disabled={isSubscribing}>
                    {isSubscribing ? "Processing..." : "Subscribe for Regular Delivery"}
                  </Button>
                  
                  <p className="text-sm text-muted-foreground text-center">
                    We'll contact you to finalize your subscription and delivery details
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Subscription;