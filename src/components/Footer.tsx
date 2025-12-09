import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleHashLink = (hash: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-hero-overlay border-t border-primary/10 py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="DoorTec" className="h-8 w-auto" />
            <span className="text-xl font-heading font-bold text-primary-foreground">
              DOOR<span className="text-primary">TEC</span>
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                handleHashLink("services");
              }}
              className="text-primary-foreground/60 hover:text-primary transition-colors"
            >
              Services
            </a>
            <a
              href="/#products"
              onClick={(e) => {
                e.preventDefault();
                handleHashLink("products");
              }}
              className="text-primary-foreground/60 hover:text-primary transition-colors"
            >
              Products
            </a>
            <a
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                handleHashLink("about");
              }}
              className="text-primary-foreground/60 hover:text-primary transition-colors"
            >
              About
            </a>
            <a
              href="/#testimonials"
              onClick={(e) => {
                e.preventDefault();
                handleHashLink("testimonials");
              }}
              className="text-primary-foreground/60 hover:text-primary transition-colors"
            >
              Testimonials
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                handleHashLink("contact");
              }}
              className="text-primary-foreground/60 hover:text-primary transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-primary-foreground/40 text-sm">
            © {new Date().getFullYear()} DoorTec. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
