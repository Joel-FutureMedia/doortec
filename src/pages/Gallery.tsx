import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import galleryIndustrial from "@/assets/gallery-industrial.gif";
import galleryDomestic from "@/assets/gallery-domestic.gif";
import galleryGarage from "@/assets/gallery-garage.gif";

const galleryItems = [
  {
    id: 1,
    image: galleryIndustrial,
    title: "Industrial Shutters",
    description:
      "Our quality range of steel and aluminium roller shutter doors secure commercial, retail, industrial and residential property - beautifully! Each door is custom-designed and custom-built, ensuring the perfect fit and lasting quality.",
  },
  {
    id: 2,
    image: galleryDomestic,
    title: "Domestic Shutters",
    description:
      "Doortec is committed to providing competitively priced products, without compromising safety, quality or service. Roller shutters in a residential environment are ideally as unobtrusive as possible. We usually install external window shutters complete with an electric motor which means you can operate the shutter from inside. However, manual operation is also an option if you don't want an electrically operated shutter or if an electrical connection is not feasible.",
  },
  {
    id: 3,
    image: galleryGarage,
    title: "Top Quality Garage Doors",
    description:
      "Welcome to our website, designed to give both professionals and home-owners the information they need for the selection and specification of Super Door's extensive range of high quality Alu-zinc garage doors. Due to the overwhelming market acceptance of the award winning Alu-zinc material also known as Zincalume, our suppliers's manufacturing capacity grew rapidly over a short period of time in order to cater for the increased demand.",
  },
];

const Gallery = () => {
  const navigate = useNavigate();

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate("/");
    setTimeout(() => {
      const element = document.getElementById("contact");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="section-container text-center mb-16">
          <p className="text-primary font-heading text-lg tracking-widest mb-4 uppercase">
            Our Work
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6">
            Product <span className="gradient-text">Gallery</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our range of high-quality doors and shutters, designed and
            built to secure your property beautifully.
          </p>
        </section>

        {/* Gallery Items */}
        <section className="section-container">
          <div className="flex flex-col gap-20">
            {galleryItems.map((item, index) => (
              <div
                key={item.id}
                className={`flex flex-col ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                } gap-8 lg:gap-12 items-center`}
              >
                {/* Image */}
                <div className="w-full lg:w-3/5">
                  <div className="relative group overflow-hidden rounded-2xl shadow-2xl border border-primary/20">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-2/5 space-y-6">
                  <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
                    <span className="text-primary font-medium text-sm uppercase tracking-wider">
                      {index === 0
                        ? "Commercial & Industrial"
                        : index === 1
                        ? "Residential"
                        : "Premium Quality"}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {item.description}
                  </p>
                  <a
                    href="/#contact"
                    onClick={handleContactClick}
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
                  >
                    Get a Quote
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-container mt-20">
          <div className="bg-hero rounded-3xl p-10 md:p-16 text-center">
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Ready to Secure Your Property?
            </h3>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
              Contact us today for a free consultation and quote on our premium
              door solutions.
            </p>
            <a
              href="/#contact"
              onClick={handleContactClick}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors"
            >
              Contact Us Today
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
