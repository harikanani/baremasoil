import { Link } from "react-router-dom";
import Navigation from "@/components/ui/navigation";
import HeroSection from "@/components/ui/hero-section";
import CategoryShowcase from "@/components/ui/category-showcase";
import ProductCard from "@/components/ui/product-card";
import Testimonials from "@/components/ui/testimonials";
import AboutSection from "@/components/ui/about-section";
import ContactSection from "@/components/ui/contact-section";
import { Button } from "@/components/ui/button";
import { categories, products, testimonials, companyInfo } from "@/data/products";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Category Showcase */}
      <CategoryShowcase categories={categories} />

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Products</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular products, crafted with care and exported worldwide for their exceptional quality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
            {featuredProducts.map((product) => (
              <Link key={product.id} to={`/products/${product.slug}`}>
                <ProductCard product={product} />
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link to="/products">
              <Button className="gradient-primary" size="lg">
                Explore All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection companyInfo={companyInfo} />

      {/* Testimonials */}
      <Testimonials testimonials={testimonials} />

      {/* Contact Section */}
      <ContactSection 
        contactInfo={companyInfo.contact} 
        socialLinks={companyInfo.social}
      />
    </main>
  );
};

export default Index;
