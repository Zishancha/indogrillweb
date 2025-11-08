import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Phone, Clock } from "lucide-react";
gsap.registerPlugin(ScrollTrigger);
const VisitUs = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(infoRef.current, {
        opacity: 0,
        x: -50
      }, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%"
        }
      });
      gsap.fromTo(mapRef.current, {
        opacity: 0,
        x: 50
      }, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%"
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  return <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-primary/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Visit Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Come experience the magic of Indo-Chinese fusion in person
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Contact Info */}
          <div ref={infoRef} className="space-y-6">
            <div className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground mb-2">Location</h3>
                <p className="text-muted-foreground">Shop No.01, Ground Floor, Kundan Apartments, Kohojgaon Road, beside NANA PATIL PRIDE, West, Vandrapada, Ambernath, Maharashtra 421505<br />
                  Pune, Maharashtra 411001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground mb-2">Phone</h3>
                <p className="text-muted-foreground">+91 7378680585</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground mb-2">Hours</h3>
                <p className="text-muted-foreground">
                  Mon - Sun: 11:00 AM - 11:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div ref={mapRef} className="relative">
            <div className="w-full h-[500px] bg-muted rounded-2xl overflow-hidden shadow-2xl">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2849.4313027674866!2d73.19156761503649!3d19.215365866663603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be793a25e3795b9%3A0xea6a917ad136762c!2sINDO-GRILL%20RESTAURANT!5e1!3m2!1sen!2sin!4v1762581702347!5m2!1sen!2sin" width="100%" height="100%" style={{
              border: 0
            }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Indo-Grill Location" />
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default VisitUs;