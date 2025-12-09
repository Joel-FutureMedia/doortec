import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Industrial door"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-hero/80 via-hero/60 to-hero" />
      </div>

      {/* Subtle Animated Roller Shutter - Left Side */}
      <div className="absolute left-4 md:left-16 top-[20%] w-20 md:w-32 h-36 md:h-48 pointer-events-none opacity-30">
        <div className="absolute inset-0 border border-primary/30 rounded-t-lg">
          <div className="absolute -top-2 left-0 right-0 h-4 bg-gradient-to-b from-primary/20 to-primary/10 rounded-t-lg border border-primary/30">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary/40 animate-spin" style={{ animationDuration: '4s' }} />
          </div>
          <div className="absolute inset-0 top-2 overflow-hidden">
            <div className="absolute left-0 right-0 animate-shutter-open">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="w-full h-4 md:h-6 bg-gradient-to-b from-primary/25 to-primary/15 border-b border-primary/20"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Animated Roller Shutter - Right Side */}
      <div className="absolute right-4 md:right-16 top-[30%] w-20 md:w-32 h-36 md:h-48 pointer-events-none opacity-25">
        <div className="absolute inset-0 border border-primary/30 rounded-t-lg">
          <div className="absolute -top-2 left-0 right-0 h-4 bg-gradient-to-b from-primary/20 to-primary/10 rounded-t-lg border border-primary/30">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary/40 animate-spin" style={{ animationDuration: '4s', animationDelay: '2s' }} />
          </div>
          <div className="absolute inset-0 top-2 overflow-hidden">
            <div className="absolute left-0 right-0 animate-shutter-open" style={{ animationDelay: '2s' }}>
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="w-full h-4 md:h-6 bg-gradient-to-b from-primary/25 to-primary/15 border-b border-primary/20"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Glowing Accent */}
      <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-primary/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-primary font-heading text-lg md:text-xl tracking-widest mb-4 uppercase">
            25 Years of Excellence
          </p>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground mb-6 leading-tight">
            High Quality
            <br />
            <span className="gradient-text">Products</span>
            <br />
            That's Built to Last.
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-10">
            Doortec cc represents expertise in high quality domestic and industrial doors 
            manufactured in South Africa, with 25 years knowledge and experience in the 
            Namibian door industry.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+264830001011">
              <Button variant="hero" size="xl">
                <Phone className="w-5 h-5" />
                Call Now
              </Button>
            </a>
            <a href="#services">
              <Button variant="heroOutline" size="xl">
                Explore Services
              </Button>
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#services" className="text-primary-foreground/50 hover:text-primary transition-colors">
            <ChevronDown className="w-8 h-8" />
          </a>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
