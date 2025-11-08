import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import dishChiliPaneer from "@/assets/food-1.jpg";
import dishManchurianRice from "@/assets/dish-manchurian-rice.jpg";
import dishNoodles from "@/assets/dish-noodles.jpg";
import dishSpringRolls from "@/assets/dish-spring-rolls.jpg";
import dishChiliFish from "@/assets/dish-chili-fish.jpg";

gsap.registerPlugin(ScrollTrigger);

const dishes = [
  {
    id: 1,
    name: "Hakka Chili Paneer",
    description: "Crispy cottage cheese tossed in fiery Indo-Chinese sauce with bell peppers",
    image: dishChiliPaneer,
  },
  {
    id: 2,
    name: "Manchurian Fried Rice",
    description: "Aromatic basmati rice wok-tossed with signature Manchurian gravy",
    image: dishManchurianRice,
  },
  {
    id: 3,
    name: "Schezwan Chicken Noodles",
    description: "Hand-pulled noodles stir-fried with spicy Schezwan peppers and tender chicken",
    image: dishNoodles,
  },
  {
    id: 4,
    name: "Indo-Chinese Spring Rolls",
    description: "Crispy golden rolls stuffed with spiced vegetables and tangy tamarind sauce",
    image: dishSpringRolls,
  },
  {
    id: 5,
    name: "Chili Garlic Fish",
    description: "Delicate fish fillets in a bold garlic-chili glaze with curry leaves",
    image: dishChiliFish,
  },
];

const FeaturedDishes = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (cardsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = cardsRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (cardsRef.current) {
      const scrollAmount = 350;
      const newScrollLeft = cardsRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      cardsRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Cards stagger animation
      gsap.fromTo(
        ".dish-card",
        { opacity: 0, x: 50, scale: 0.9 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const container = cardsRef.current;
    if (container) {
      updateScrollButtons();
      container.addEventListener('scroll', updateScrollButtons);
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-background to-tan/20"
    >
      <div className="container mx-auto px-4">
        <h2
          ref={titleRef}
          className="text-4xl md:text-5xl font-heading font-bold text-center mb-4 text-foreground"
        >
          Signature Fusion Plates
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Where Indian spices dance with Chinese wok magic
        </p>

        <div className="relative">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border-border hover:bg-accent disabled:opacity-30"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border-border hover:bg-accent disabled:opacity-30"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          <div
            ref={cardsRef}
            className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-12"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {dishes.map((dish) => (
            <Card
              key={dish.id}
              className="dish-card flex-shrink-0 w-80 snap-center bg-card hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-spice/60 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {dish.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </Card>
          ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {dishes.map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-muted hover:bg-primary transition-colors cursor-pointer"
            />
          ))}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default FeaturedDishes;
