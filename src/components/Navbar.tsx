import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const navLinks = [{
    label: "Home",
    path: "/"
  }, {
    label: "Menu",
    path: "/menu"
  }, {
    label: "About Us",
    path: "/about"
  }, {
    label: "Order Now",
    path: "/order"
  }];
  return <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || !isHomePage ? "nav-blur shadow-lg" : "bg-transparent"}`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className={`flex items-center gap-2 text-xl font-heading font-bold transition-colors ${isScrolled || !isHomePage ? "text-foreground hover:text-primary" : "text-cream hover:text-turmeric"}`}>
          <img src={logo} alt="Indo-Grill Logo" className="h-14 w-14 object-contain" />
          <span className="text-xl">Indo-Grill</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => <Link key={link.path} to={link.path} className={`relative text-sm font-medium transition-colors group ${isScrolled || !isHomePage ? "text-foreground hover:text-primary" : "text-cream hover:text-turmeric"} ${location.pathname === link.path ? "font-bold" : ""}`}>
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"} ${isScrolled || !isHomePage ? "bg-primary" : "bg-turmeric"}`} />
            </Link>)}
        </div>

        {/* Mobile Menu Button */}
        <Button variant="ghost" size="icon" className={`md:hidden ${isScrolled || !isHomePage ? "" : "text-cream hover:text-turmeric hover:bg-cream/10"}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && <div className="md:hidden nav-blur border-t border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map(link => <Link key={link.path} to={link.path} onClick={() => setIsMobileMenuOpen(false)} className={`text-left text-base font-medium transition-colors py-2 ${location.pathname === link.path ? "text-primary font-bold" : "text-foreground hover:text-primary"}`}>
                {link.label}
              </Link>)}
          </div>
        </div>}
    </nav>;
};
export default Navbar;