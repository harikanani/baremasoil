import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MessageCircle, Star } from "lucide-react";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    category: string;
    price: string;
    exportPrice: string;
    description: string;
    images: string[];
    features: string[];
    certifications: string[];
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const handleCallEnquiry = () => {
    window.location.href = "tel:+919876543210";
  };

  const handleEmailEnquiry = () => {
    const subject = `Enquiry for ${product.name}`;
    const body = `Hi,\n\nI am interested in ${product.name}.\nPrice: ${product.price}\nExport Price: ${product.exportPrice}\n\nPlease provide more details.\n\nThanks`;
    window.location.href = `mailto:info@baremasoil.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleWhatsAppEnquiry = () => {
    const message = `Hi! I'm interested in ${product.name}. Price: ${product.price}. Please provide more details.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <Card className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      <div className="relative overflow-hidden">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-accent text-accent-foreground font-medium">
            {product.category}
          </Badge>
        </div>
        <div className="absolute top-4 right-4 flex gap-1">
          {[1,2,3,4,5].map((star) => (
            <Star key={star} className="w-4 h-4 fill-accent text-accent" />
          ))}
        </div>
      </div>

      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-lg font-bold text-primary">{product.price}</div>
            <div className="text-sm text-muted-foreground">Export: {product.exportPrice}</div>
          </div>
          <div className="flex gap-1">
            {product.certifications.slice(0, 2).map((cert) => (
              <Badge key={cert} variant="outline" className="text-xs">
                {cert}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium text-foreground mb-2">Key Features:</div>
          <ul className="text-sm text-muted-foreground space-y-1">
            {product.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-center">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-3">
          <div className="text-sm font-medium text-foreground">Enquiry Options:</div>
          <div className="grid grid-cols-3 gap-2">
            <Button 
              size="sm" 
              onClick={handleCallEnquiry}
              className="gradient-primary hover:shadow-accent text-xs"
            >
              <Phone className="w-3 h-3 mr-1" />
              Call
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={handleEmailEnquiry}
              className="text-xs hover:bg-secondary"
            >
              <Mail className="w-3 h-3 mr-1" />
              Email
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={handleWhatsAppEnquiry}
              className="text-xs hover:bg-accent/10 hover:text-accent hover:border-accent"
            >
              <MessageCircle className="w-3 h-3 mr-1" />
              WhatsApp
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;