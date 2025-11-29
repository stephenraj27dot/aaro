import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Gift } from "lucide-react";

interface GiftWrappingProps {
  onGiftWrapChange: (isGiftWrap: boolean, message: string) => void;
}

const GiftWrapping = ({ onGiftWrapChange }: GiftWrappingProps) => {
  const [isGiftWrap, setIsGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");

  const handleGiftWrapToggle = (checked: boolean) => {
    setIsGiftWrap(checked);
    onGiftWrapChange(checked, giftMessage);
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const message = e.target.value;
    setGiftMessage(message);
    onGiftWrapChange(isGiftWrap, message);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Gift Wrapping</h3>
          </div>
          <Switch
            checked={isGiftWrap}
            onCheckedChange={handleGiftWrapToggle}
          />
        </div>

        {isGiftWrap && (
          <div className="mt-4 space-y-4">
            <div>
              <Label htmlFor="gift-message">Gift Message</Label>
              <Textarea
                id="gift-message"
                placeholder="Write a personal message for the recipient..."
                value={giftMessage}
                onChange={handleMessageChange}
                rows={3}
                className="mt-1"
              />
            </div>
            
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <Gift className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-primary text-sm">Eco-Friendly Packaging</h4>
                  <p className="text-muted-foreground text-xs">
                    Your gift will be wrapped in sustainable, biodegradable packaging with a personalized message card.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-sm text-muted-foreground">
              <p className="font-medium">Additional Charges: ₹20</p>
              <p className="text-xs mt-1">Special packaging and handwritten message card included</p>
            </div>
          </div>
        )}

        {!isGiftWrap && (
          <p className="text-sm text-muted-foreground">
            Add special gift wrapping to make your order extra special for someone special.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default GiftWrapping;