import { useEffect, useRef, useState } from "react";
import { Shield, Award, Clock, Users } from "lucide-react";

const stats = [
  { icon: Clock, value: "25+", label: "Years Experience" },
  { icon: Users, value: "1000+", label: "Happy Customers" },
  { icon: Award, value: "50+", label: "Major Projects" },
  { icon: Shield, value: "100%", label: "Quality Assured" },
];

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 bg-muted" ref={sectionRef}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <p className="text-primary font-heading text-sm tracking-widest uppercase mb-2">
              About Us
            </p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
              We Only Use <span className="gradient-text">Top Brands</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Brands like Roll-up Serranda and Superdoors is part of our wide and extensive range of both sectional overhead garage doors and industrial roller shutters. Situated in Windhoek, we supply, install and maintain products to developers, retailers and home owners throughout Namibia with installations ranging from a single installation to complex installations as large as 50 units per site.
              </p>
              <p>
                Well known shopping malls and housing complexes have been fitted with our products for both security and luxury. As an added product line and service we cater for automation requirements and access control systems from gate motors to intercom systems.
              </p>
              <p>
                It is our mission to invest in long term business relationships with those whom we serve by setting the standard in quality, delivery, service and innovation. Our personal goal is to be your preferred manufacturer and distributor based on long term business relationships, mutual trust and integrity, competitive pricing, product innovation, meeting mutually agreed requirements and being the market leader for our products.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 text-center shadow-card hover:shadow-glow transition-all duration-300 group"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <stat.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <p className="text-3xl md:text-4xl font-heading font-bold text-primary mb-1">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
