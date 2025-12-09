import supplier1 from "@/assets/supplier1.jpg";
import supplier2 from "@/assets/supplier2.jpg";
import supplier3 from "@/assets/supplier3.jpg";
import supplier4 from "@/assets/supplier4.jpg";

const suppliers = [
  { image: supplier1, name: "Super Doors" },
  { image: supplier2, name: "Roll-Up Serranda" },
  { image: supplier3, name: "Centurion" },
  { image: supplier4, name: "DoorMAN" },
];

// Duplicate array for seamless loop
const duplicatedSuppliers = [...suppliers, ...suppliers, ...suppliers, ...suppliers];

const SuppliersSection = () => {
  return (
    <section className="py-16 bg-card border-y border-border overflow-hidden">
      <div className="section-container mb-8">
        <div className="text-center">
          <p className="text-primary font-heading text-sm tracking-widest uppercase mb-2">
            Trusted Partners
          </p>
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
            We Only Use <span className="gradient-text">Top Brands</span>
          </h2>
        </div>
      </div>

      {/* Animated Marquee */}
      <div className="relative">
        <div className="flex animate-marquee">
          {duplicatedSuppliers.map((supplier, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-8 md:mx-12 group"
            >
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-glow transition-all duration-300 border border-border hover:border-primary/50 hover:scale-105">
                <img
                  src={supplier.image}
                  alt={supplier.name}
                  className="h-14 md:h-20 w-auto object-contain transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-card to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-card to-transparent pointer-events-none" />
      </div>
    </section>
  );
};

export default SuppliersSection;
