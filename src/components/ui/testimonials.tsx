import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

interface TestimonialsProps {
  testimonials: Array<{
    id: number;
    name: string;
    location: string;
    rating: number;
    text: string;
    product: string;
  }>;
}

const Testimonials = ({ testimonials }: TestimonialsProps) => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="text-gradient">Customers Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by thousands of customers worldwide for premium quality products and exceptional service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="absolute top-4 right-4 text-accent/20 group-hover:text-accent/40 transition-colors">
                  <Quote className="w-8 h-8" />
                </div>
                
                <div className="flex items-center mb-4">
                  {[1,2,3,4,5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-4 h-4 ${star <= testimonial.rating ? 'fill-accent text-accent' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>

                <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </blockquote>

                <div className="border-t pt-4">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground mb-2">{testimonial.location}</div>
                  <div className="text-xs text-accent font-medium bg-accent/10 px-2 py-1 rounded-full inline-block">
                    {testimonial.product}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;