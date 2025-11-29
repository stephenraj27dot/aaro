import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface TimeSlot {
  id: string;
  label: string;
  time: string;
  isAvailable: boolean;
}

interface DeliveryTimeSlotProps {
  onSelectTimeSlot: (slotId: string) => void;
  selectedSlotId: string | null;
}

const DeliveryTimeSlot = ({ onSelectTimeSlot, selectedSlotId }: DeliveryTimeSlotProps) => {
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);

  useEffect(() => {
    // Generate time slots for today and tomorrow
    const slots: TimeSlot[] = [];
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Today's slots (only morning slots if it's early in the day)
    const isLateInDay = today.getHours() >= 12;
    
    if (!isLateInDay) {
      slots.push(
        { id: "today-morning", label: "Today", time: "9:00 AM - 12:00 PM", isAvailable: true },
        { id: "today-afternoon", label: "Today", time: "2:00 PM - 5:00 PM", isAvailable: true }
      );
    }

    // Tomorrow's slots
    slots.push(
      { id: "tomorrow-morning", label: "Tomorrow", time: "9:00 AM - 12:00 PM", isAvailable: true },
      { id: "tomorrow-afternoon", label: "Tomorrow", time: "2:00 PM - 5:00 PM", isAvailable: true }
    );

    setTimeSlots(slots);
  }, []);

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Preferred Delivery Time</h3>
        
        <RadioGroup 
          value={selectedSlotId || ""} 
          onValueChange={onSelectTimeSlot}
          className="space-y-3"
        >
          {timeSlots.map((slot) => (
            <div key={slot.id} className="flex items-center space-x-3">
              <RadioGroupItem 
                value={slot.id} 
                id={slot.id} 
                disabled={!slot.isAvailable}
                className="border-muted-foreground"
              />
              <Label 
                htmlFor={slot.id} 
                className={`flex items-center justify-between w-full p-3 rounded-lg border cursor-pointer ${
                  selectedSlotId === slot.id 
                    ? "border-primary bg-primary/5 dark:bg-primary/10" 
                    : "border-muted hover:bg-muted/50 dark:hover:bg-muted/20"
                } ${!slot.isAvailable ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <div>
                  <div className="font-medium">{slot.label}</div>
                  <div className="text-sm text-muted-foreground">{slot.time}</div>
                </div>
                {!slot.isAvailable && (
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded dark:bg-red-900/30 dark:text-red-200">
                    Unavailable
                  </span>
                )}
              </Label>
            </div>
          ))}
        </RadioGroup>
        
        <p className="text-xs text-muted-foreground mt-4">
          * Delivery time slots are subject to availability. Our delivery team will contact you to confirm the exact timing.
        </p>
      </CardContent>
    </Card>
  );
};

export default DeliveryTimeSlot;