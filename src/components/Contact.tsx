import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const message = formData.get("message") as string;
    
    try {
      // Simulate API call to backend
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, phone, message }),
      });

      if (response.ok) {
        toast.success("Thank you! We'll contact you soon.", {
          description: `We received your message, ${name}. Expect a call shortly!`,
        });
        e.currentTarget.reset();
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      toast.error("Oops! Something went wrong.", {
        description: "Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Contact Us</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-accent/20 rounded-full p-2">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold">Phone / WhatsApp</p>
                  <a href="tel:+919787434440" className="text-muted-foreground hover:text-primary">
                    +91 97874 34440
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-accent/20 rounded-full p-2">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-muted-foreground">Contact: Dr. MKR Balan</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input name="name" placeholder="Your Name" required className="bg-background" />
              <Input name="phone" type="tel" placeholder="Phone Number" required className="bg-background" />
              <Textarea name="message" placeholder="Your Message / Requirements" rows={4} className="bg-background" />
              <Button type="submit" className="w-full rounded-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Request a Callback"}
              </Button>
            </form>
          </div>

          {/* Location */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Our Location</h2>
            
            <div className="flex items-start gap-3 mb-6">
              <div className="bg-accent/20 rounded-full p-2 mt-1">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-foreground">
                  369C, Lakshmianman Nagar, Puthagaram,<br />
                  Kolathur - 600099, Chennai.
                </p>
              </div>
            </div>

            <div className="bg-muted rounded-2xl h-80 flex items-center justify-center dark:bg-muted/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0935!2d80.2193!3d13.1286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA3JzQzLjAiTiA4MMKwMTMnMDkuNSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "1rem" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AARO MICROGREEN Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;