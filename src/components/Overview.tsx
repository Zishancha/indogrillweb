import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import food1 from "@/assets/food-1.jpg";
import food2 from "@/assets/food-2.jpg";
import food3 from "@/assets/food-3.jpg";
import food4 from "@/assets/food-4.jpg";

gsap.registerPlugin(ScrollTrigger);

const Overview = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelector(".overview-text"),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      const images = imagesRef.current?.querySelectorAll(".food-image");
      images?.forEach((img, i) => {
        gsap.fromTo(
          img,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: imagesRef.current,
              start: "top 70%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const foods = [
    { src: food1, alt: "Chili Chicken" },
    { src: food2, alt: "Manchurian Dumplings" },
    { src: food3, alt: "Hakka Noodles" },
    { src: food4, alt: "Fried Rice" },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Overview Text */}
        <div className="overview-text max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Seasoned Players in the Game
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Founded by two passionate Maharashtrian entrepreneurs, Indo-Grill brings together decades
            of culinary expertise and a love for bold, authentic flavors. We're not just cooking food –
            we're crafting experiences that celebrate the vibrant fusion of Indian spices and Chinese techniques.
            Every dish tells a story of tradition meeting innovation.
          </p>
        </div>

        {/* Food Photo Strip */}
        <div
          ref={imagesRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {foods.map((food, index) => (
            <div
              key={index}
              className="food-image relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            >
              <img
                src={food.src}
                alt={food.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spice/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-cream font-semibold">{food.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Overview;
