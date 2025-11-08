import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import foundersImg from "@/assets/about-founders.jpg";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelector(".about-image"),
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        sectionRef.current?.querySelector(".about-content"),
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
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
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <section ref={sectionRef} className="py-20 bg-background min-h-screen">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
                About Us
              </h1>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="about-image relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src={foundersImg}
                  alt="Indo-Grill founders and restaurant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-spice/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="about-content">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Indo-Grill was born from a simple dream: to create a space where the bold spices of India
                  dance harmoniously with the soulful techniques of Chinese cooking. Our founders, two
                  passionate Maharashtrian entrepreneurs, have spent decades perfecting their craft.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  We're not newcomers to this game – we're seasoned players who understand that great food
                  is about more than just ingredients. It's about passion, precision, and the joy of bringing
                  people together over a shared meal.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Every dish at Indo-Grill tells a story of tradition meeting innovation. From the sizzle of
                  our woks to the aroma of our secret spice blends, we're committed to delivering an authentic
                  Indo-Chinese experience that celebrates the best of both worlds.
                </p>
                <blockquote className="border-l-4 border-primary pl-6 py-4 bg-tan/20 rounded-r-lg">
                  <p className="text-xl font-medium italic text-foreground mb-2">
                    "Every wok toss, every spice blend, every dish that leaves our kitchen carries with it
                    our commitment to authenticity and excellence."
                  </p>
                  <footer className="text-sm text-muted-foreground font-semibold">
                    — The Indo-Grill Team
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default About;
