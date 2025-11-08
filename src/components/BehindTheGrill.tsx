import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame } from "lucide-react";
import wokCooking from "@/assets/wok-cooking.jpg";

gsap.registerPlugin(ScrollTrigger);

const BehindTheGrill = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image parallax and fade
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -60, scale: 0.9 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      // Content slide in
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-tan/20 to-background relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image Section */}
          <div ref={imageRef} className="relative group">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={wokCooking}
                alt="Sizzling wok in action"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spice/70 via-transparent to-transparent" />
              
              {/* Floating flame icon */}
              <div className="absolute bottom-6 right-6 bg-primary/90 p-4 rounded-full shadow-lg animate-pulse">
                <Flame className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>
            
            {/* Decorative corner accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-4 border-primary/30 rounded-2xl -z-10" />
          </div>

          {/* Content Section */}
          <div ref={contentRef} className="space-y-6">
            <div className="inline-block">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider bg-primary/10 px-4 py-2 rounded-full">
                Our Story
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
              Behind the <span className="text-primary">Grill</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                It all started with Chef Arjun's late-night food stall in Mumbai, 
                where the aroma of sizzling woks met the soul of Indian spices. 
                Tired of choosing between his heritage and his passion for Chinese cuisine, 
                he decided to blend both worlds.
              </p>
              
              <p>
                Every dish at Indo-Grill tells a story—of street corners where cultures collide, 
                of flavors that refuse to be categorized, and of a kitchen where tradition 
                meets innovation over roaring flames.
              </p>
              
              <p className="text-foreground font-semibold italic border-l-4 border-primary pl-4">
                "We don't just cook food. We create memories, one sizzling plate at a time."
                <span className="block text-sm text-muted-foreground mt-2 not-italic font-normal">
                  — Chef Arjun Kumar, Founder
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BehindTheGrill;
