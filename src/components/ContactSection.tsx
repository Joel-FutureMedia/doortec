import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-hero">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <p className="text-primary font-heading text-sm tracking-widest uppercase mb-2">
              Get In Touch
            </p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Let's Start Your <span className="gradient-text">Project</span>
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-lg">
              Ready to enhance your property with quality doors? Contact us today for a free consultation and quote.
            </p>

            <div className="space-y-6">
              {/* Phone */}
              <a 
                href="tel:+264830001011" 
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Phone className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">Call Us</p>
                  <p className="text-primary-foreground font-semibold">+264 83 000 1011</p>
                </div>
              </a>

              {/* Email */}
              <a 
                href="mailto:info@doortec.com.na" 
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Mail className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">Email Us</p>
                  <p className="text-primary-foreground font-semibold">info@doortec.com.na</p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">Location</p>
                  <p className="text-primary-foreground font-semibold">Windhoek, Namibia</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-primary-foreground/60 text-sm">Business Hours</p>
                  <p className="text-primary-foreground font-semibold">Mon - Fri</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-8">
              <a 
                href="https://www.facebook.com/DoorTecNamibia" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
              >
                <Facebook className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
              </a>
              <a 
                href="https://www.instagram.com/doortec_nam/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
              >
                <Instagram className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
              </a>
            </div>
          </div>

          {/* CTA Card */}
          <div className="flex items-center justify-center">
            <div className="bg-card/10 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 md:p-12 text-center max-w-md">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary rounded-full flex items-center justify-center shadow-glow animate-pulse-glow">
                <Phone className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-primary-foreground/70 mb-8">
                Call us now for a free quote and consultation. Our team is ready to help you find the perfect door solution.
              </p>
              <a href="tel:+264830001011">
                <Button variant="hero" size="xl" className="w-full">
                  <Phone className="w-5 h-5" />
                  Call +264 83 000 1011
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
