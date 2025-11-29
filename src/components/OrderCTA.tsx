import { Button } from "@/components/ui/button";
import { QrCode } from "lucide-react";

const OrderCTA = () => {
  return (
    <section id="order" className="bg-primary py-16 md:py-24 text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Try Fresh Microgreens?</h2>
        <p className="text-lg mb-8 opacity-90">
          Scan the QR code or click below to order instantly on WhatsApp.
        </p>
        
        <Button asChild size="lg" variant="secondary" className="rounded-full text-base mb-8">
          <a href="https://wa.me/919787434440" target="_blank" rel="noopener noreferrer">
            Order Now on WhatsApp
          </a>
        </Button>

        <div className="bg-primary-foreground rounded-2xl w-40 h-40 mx-auto flex items-center justify-center mb-6">
          <div className="text-center">
            <QrCode className="w-24 h-24 text-primary mx-auto mb-2" />
            <p className="text-xs text-primary font-semibold">Scan to Order</p>
          </div>
        </div>

        <p className="text-sm opacity-90">Serving Chennai and nearby locations.</p>
      </div>
    </section>
  );
};

export default OrderCTA;
