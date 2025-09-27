import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import Navigation from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { products } from "@/data/products";
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  Star, 
  Package, 
  Shield, 
  Globe,
  CheckCircle
} from "lucide-react";

const ProductDetail = () => {
  const { slug } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  
  const product = products.find(p => p.slug === slug);
  
  if (!product) {
    return <Navigate to="/products" replace />;
  }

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
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-secondary/20">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? "border-primary" : "border-border"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">
                {product.category}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(5.0 rating)</span>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Pricing */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Domestic Price</div>
                    <div className="text-2xl font-bold text-primary">{product.price}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Export Price</div>
                    <div className="text-2xl font-bold text-accent">{product.exportPrice}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enquiry Options */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Get Enquiry</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Button 
                    onClick={handleCallEnquiry}
                    className="gradient-primary hover:shadow-accent"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleEmailEnquiry}
                    className="hover:bg-secondary"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email Enquiry
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleWhatsAppEnquiry}
                    className="hover:bg-accent/10 hover:text-accent hover:border-accent"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Separator />

            {/* Features */}
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-accent" />
                Key Features
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Packaging */}
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center">
                <Package className="w-5 h-5 mr-2 text-primary" />
                Available Packaging
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.packaging.map((size) => (
                  <Badge key={size} variant="outline">
                    {size}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-secondary" />
                Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.certifications.map((cert) => (
                  <Badge key={cert} variant="secondary" className="bg-accent/10 text-accent">
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Export Information */}
            {product.exportInfo && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center">
                    <Globe className="w-5 h-5 mr-2 text-accent" />
                    Export Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-medium text-muted-foreground mb-2">Export Countries</div>
                      <div className="flex flex-wrap gap-2">
                        {product.exportInfo.countries.map((country) => (
                          <Badge key={country} variant="outline">
                            {country}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground mb-2">Export Packaging</div>
                      <div className="flex flex-wrap gap-2">
                        {product.exportInfo.packingSizes.map((size) => (
                          <Badge key={size} variant="secondary">
                            {size}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground mb-1">Shelf Life</div>
                      <div className="font-medium">{product.exportInfo.shelfLife}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;