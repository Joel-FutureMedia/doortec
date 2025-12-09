import { useEffect, useRef, useState } from "react";
import { Lightbulb, Zap } from "lucide-react";
import latestproduct1 from "@/assets/latestproduct1.jpg";
import latestproduct2 from "@/assets/latestproduct2.jpg";

const products = [
  {
    image: latestproduct1,
    title: "Doorman Smart Opener",
    description: "Our Doorman opener comes with LED light technology. Meaning that you will have light even when you're using the battery backup.",
    features: ["LED Light Technology", "Battery Backup", "Smart Control"],
  },
  {
    image: latestproduct2,
    title: "Doorman Pro Series",
    description: "Premium garage door opener with advanced features for smooth, quiet operation and enhanced security for your home.",
    features: ["Ultra Quiet", "Remote Access", "Auto-Close"],
  },
];

const ProductsSection = () => {
  const [visibleProducts, setVisibleProducts] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute("data-product") || "0");
            setVisibleProducts((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    const productCards = sectionRef.current?.querySelectorAll("[data-product]");
    productCards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="products" className="py-24 bg-muted" ref={sectionRef}>
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-heading text-sm tracking-widest uppercase mb-2">
            Featured
          </p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Latest <span className="gradient-text">Products</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge door automation technology for modern homes
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <div
              key={index}
              data-product={index}
              className={`group relative bg-card rounded-2xl overflow-hidden shadow-card transition-all duration-700 ${
                visibleProducts.includes(index)
                  ? index % 2 === 0
                    ? "opacity-100 translate-x-0"
                    : "opacity-100 translate-x-0"
                  : index % 2 === 0
                  ? "opacity-0 -translate-x-10"
                  : "opacity-0 translate-x-10"
              }`}
            >
              <div className="flex flex-col lg:flex-row">
                {/* Image */}
                <div className="lg:w-1/2 relative overflow-hidden">
                  <div className="aspect-square lg:aspect-auto lg:h-full bg-gradient-to-br from-muted to-background p-8 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-w-full max-h-64 object-contain transform group-hover:scale-110 group-hover:rotate-2 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Floating Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-glow animate-pulse-glow">
                    <Lightbulb className="w-5 h-5 text-primary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2 p-6 lg:p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-3">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                      >
                        <Zap className="w-3 h-3" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-2xl transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
