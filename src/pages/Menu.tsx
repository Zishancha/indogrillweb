import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import startersImg from "@/assets/menu-starters.jpg";
import mainsImg from "@/assets/menu-mains.jpg";
import combosImg from "@/assets/menu-combos.jpg";
import dessertsImg from "@/assets/menu-desserts.jpg";
import beveragesImg from "@/assets/menu-beverages.jpg";

gsap.registerPlugin(ScrollTrigger);

interface MenuItem {
  name: string;
  price: string;
  category?: string;
}

interface MenuCategory {
  title: string;
  image: string;
  items: MenuItem[];
}

const Menu = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | null>(null);

  const categories: MenuCategory[] = [
    {
      title: "Starters",
      image: startersImg,
      items: [
        { name: "Veg Spring Rolls", price: "₹150", category: "Veg" },
        { name: "Chicken Spring Rolls", price: "₹180", category: "Non-Veg" },
        { name: "Veg Momos (Steamed/Fried)", price: "₹140", category: "Veg" },
        { name: "Chicken Momos (Steamed/Fried)", price: "₹170", category: "Non-Veg" },
        { name: "Paneer Chili Dry", price: "₹220", category: "Veg" },
        { name: "Chicken Chili Dry", price: "₹280", category: "Non-Veg" },
        { name: "Crispy Corn", price: "₹160", category: "Finger Food" },
      ],
    },
    {
      title: "Main Course",
      image: mainsImg,
      items: [
        { name: "Veg Hakka Noodles", price: "₹180", category: "Veg" },
        { name: "Chicken Hakka Noodles", price: "₹220", category: "Non-Veg" },
        { name: "Veg Schezwan Noodles", price: "₹200", category: "Veg" },
        { name: "Chicken Schezwan Noodles", price: "₹240", category: "Non-Veg" },
        { name: "Veg Fried Rice", price: "₹170", category: "Veg" },
        { name: "Chicken Fried Rice", price: "₹210", category: "Non-Veg" },
        { name: "Veg Manchurian Gravy", price: "₹190", category: "Veg" },
        { name: "Chicken Manchurian", price: "₹260", category: "Non-Veg" },
      ],
    },
    {
      title: "Combos",
      image: combosImg,
      items: [
        { name: "Veg Combo (Noodles + Spring Roll + Drink)", price: "₹299" },
        { name: "Chicken Combo (Noodles + Chili Chicken + Drink)", price: "₹399" },
        { name: "Family Combo (2 Mains + 2 Starters + 4 Drinks)", price: "₹899" },
        { name: "Party Pack (Serves 6-8)", price: "₹1799" },
      ],
    },
    {
      title: "Desserts",
      image: dessertsImg,
      items: [
        { name: "Mango Pudding", price: "₹120" },
        { name: "Date Pancake with Honey", price: "₹140" },
        { name: "Caramel Custard", price: "₹100" },
        { name: "Ice Cream (Vanilla/Chocolate)", price: "₹80" },
      ],
    },
    {
      title: "Beverages",
      image: beveragesImg,
      items: [
        { name: "Fresh Lime Soda", price: "₹60" },
        { name: "Mango Lassi", price: "₹80" },
        { name: "Iced Tea", price: "₹70" },
        { name: "Soft Drinks", price: "₹50" },
        { name: "Mineral Water", price: "₹20" },
      ],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll(".menu-card");
      cards?.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <section ref={sectionRef} className="py-20 bg-tan/30 min-h-screen">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
                Our Menu
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our carefully crafted Indo-Chinese delicacies
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="menu-card relative rounded-2xl overflow-hidden group cursor-pointer aspect-[4/3] transition-transform hover:scale-105 hover:-translate-y-2 duration-300"
                  onClick={() => setSelectedCategory(category)}
                >
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-spice/90 via-spice/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-cream mb-2">
                      {category.title}
                    </h3>
                    <Button
                      variant="ghost"
                      className="text-cream hover:text-primary hover:bg-cream/20 font-semibold p-0 h-auto"
                    >
                      Tap to explore
                      <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Menu Dialog */}
          <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-card">
              <DialogHeader>
                <DialogTitle className="text-3xl font-heading font-bold text-foreground">
                  {selectedCategory?.title}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                {selectedCategory?.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-start p-4 rounded-lg bg-tan/30 hover:bg-tan/50 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{item.name}</p>
                      {item.category && (
                        <span className="text-xs text-muted-foreground">{item.category}</span>
                      )}
                    </div>
                    <span className="font-bold text-primary">{item.price}</span>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Menu;
