import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import heroVideo from "@/assets/hero-video.mp4";
const Hero = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current, {
        opacity: 0,
        y: 50
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out"
      });
      gsap.fromTo(subtitleRef.current, {
        opacity: 0,
        y: 30
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.6,
        ease: "power3.out"
      });
      gsap.fromTo(ctaRef.current, {
        opacity: 0,
        y: 30
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.9,
        ease: "power3.out"
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);
  return <section id="hero" ref={heroRef} className="relative min-h-screen flex items-end justify-center pb-8 md:pb-10">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          src={heroVideo} 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Black Gradient Overlay from bottom */}
      <div className="absolute inset-0 z-[5] bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
      
      {/* Content Overlay - Positioned below center */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-6" style={{
        textShadow: '0 0 20px rgba(255, 255, 255, 0.5), 0 0 40px rgba(255, 255, 255, 0.3)'
      }}>
          Where India meets <br /> the Wok
        </h1>
        <p ref={subtitleRef} className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-10 font-medium">Indian fusion with Chinese fire.</p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" onClick={() => navigate("/menu")} className="font-semibold px-8 py-6 text-lg group shadow-[0_0_40px_rgba(var(--primary),0.8),0_0_80px_rgba(var(--primary),0.4)] hover:shadow-[0_0_50px_rgba(var(--primary),1),0_0_100px_rgba(var(--primary),0.6)]">
            See Menu
            <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="ghost" onClick={() => navigate("/order")} className="font-semibold px-8 py-6 text-lg text-white border border-white hover:bg-white/10 hover:text-white">
            Order Now
          </Button>
        </div>
      </div>
    </section>;
};
export default Hero;