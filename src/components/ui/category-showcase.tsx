import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface CategoryShowcaseProps {
  categories: Array<{
    id: number;
    name: string;
    description: string; 
    image: string;
    slug: string;
  }>;
}

const CategoryShowcase = ({ categories }: CategoryShowcaseProps) => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Product Categories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our premium range of oils and authentic Gujarati snacks, 
            crafted with traditional methods and modern quality standards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <Card 
              key={category.id} 
              className="group overflow-hidden hover:shadow-glow transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-80">
                <img 
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-white/90 mb-6 text-lg">
                    {category.description}
                  </p>
                  <Button 
                    className="gradient-primary hover:shadow-accent group-hover:scale-105 transition-all duration-300"
                    size="lg"
                  >
                    Explore Products
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;