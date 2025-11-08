import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDishes from "@/components/FeaturedDishes";
import BehindTheGrill from "@/components/BehindTheGrill";
import Testimonials from "@/components/Testimonials";
import Overview from "@/components/Overview";
import VisitUs from "@/components/VisitUs";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedDishes />
      <BehindTheGrill />
      <Testimonials />
      <Overview />
      <VisitUs />
      <Footer />
    </div>
  );
};

export default Index;
