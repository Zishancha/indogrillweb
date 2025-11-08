import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Clock, MessageCircle, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const Order = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll(".order-card");
      cards?.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleWhatsAppOrder = () => {
    // Replace with actual WhatsApp number
    window.open("https://wa.me/919876543210?text=Hi! I'd like to place an order at Indo-Grill.", "_blank");
  };

  const handleZomatoOrder = () => {
    // Replace with actual Zomato link
    window.open("https://www.zomato.com/", "_blank");
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <section ref={sectionRef} className="py-20 bg-tan/30 min-h-screen">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
                Order Now
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Craving our delicious Indo-Chinese food? Order now and satisfy your taste buds!
              </p>
            </div>

            {/* Order Options */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
              <div className="order-card bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <ExternalLink className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-4 text-center">
                  Order on Zomato
                </h3>
                <p className="text-muted-foreground text-center mb-6">
                  Browse our full menu and get exclusive deals on Zomato
                </p>
                <Button
                  size="lg"
                  onClick={handleZomatoOrder}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  Open Zomato
                </Button>
              </div>

              <div className="order-card bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 duration-300">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <MessageCircle className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-4 text-center">
                  WhatsApp Order
                </h3>
                <p className="text-muted-foreground text-center mb-6">
                  Chat with us directly to place your order
                </p>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleWhatsAppOrder}
                  className="w-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-semibold"
                >
                  Chat on WhatsApp
                </Button>
              </div>
            </div>

            {/* Hours & ETA */}
            <div className="order-card max-w-2xl mx-auto bg-card rounded-2xl p-8 shadow-lg">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Clock className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-heading font-bold text-foreground">
                  Opening Hours
                </h3>
              </div>
              <div className="text-center space-y-2">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Monday - Friday:</span> 11:00 AM - 10:30 PM
                </p>
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Saturday - Sunday:</span> 11:00 AM - 11:00 PM
                </p>
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Estimated Delivery Time:</span> 30-45 minutes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Order;
