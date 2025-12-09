import { useEffect, useRef, useState } from "react";
import { MessageSquare, Ruler, Wrench, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Consultation",
    description: "Contact us to discuss your door requirements. We'll help you choose the perfect solution for your property.",
  },
  {
    icon: Ruler,
    step: "02",
    title: "Measurement",
    description: "Our experts visit your site to take precise measurements and assess installation requirements.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Installation",
    description: "Professional installation by our experienced team, ensuring perfect fit and functionality.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Aftercare",
    description: "Ongoing maintenance and support to keep your doors operating smoothly for years to come.",
  },
];

const HowItWorksSection = () => {
  const [activeStep, setActiveStep] = useState(-1);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          steps.forEach((_, index) => {
            setTimeout(() => setActiveStep(index), index * 400);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="py-24 bg-hero" ref={sectionRef}>
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-heading text-sm tracking-widest uppercase mb-2">
            Simple Process
          </p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            From consultation to installation, we make the process seamless
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-primary/20 -translate-y-1/2" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative transition-all duration-700 ${
                  activeStep >= index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >
                {/* Step Card */}
                <div className="relative bg-card/5 backdrop-blur-sm border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors duration-300 group">
                  {/* Step Number */}
                  <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                    activeStep >= index 
                      ? "bg-primary text-primary-foreground shadow-glow" 
                      : "bg-secondary text-secondary-foreground"
                  }`}>
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center transition-all duration-500 ${
                    activeStep >= index 
                      ? "bg-primary/20" 
                      : "bg-secondary/20"
                  }`}>
                    <step.icon className={`w-8 h-8 transition-colors duration-500 ${
                      activeStep >= index ? "text-primary" : "text-muted-foreground"
                    }`} />
                  </div>

                  <h3 className="text-lg font-heading font-bold text-primary-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-primary-foreground/60 text-sm">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 text-primary/40">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
