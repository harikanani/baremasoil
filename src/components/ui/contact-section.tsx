import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from "lucide-react";

interface ContactSectionProps {
  contactInfo: {
    phone: string;
    email: string;
    address: string;
    workingHours: string;
  };
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
    whatsapp: string;
  };
}

const ContactSection = ({ contactInfo, socialLinks }: ContactSectionProps) => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      info: contactInfo.phone,
      action: () => window.location.href = `tel:${contactInfo.phone}`,
      color: "text-accent"
    },
    {
      icon: Mail,
      title: "Email Us", 
      info: contactInfo.email,
      action: () => window.location.href = `mailto:${contactInfo.email}`,
      color: "text-primary"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      info: contactInfo.address,
      action: () => window.open(`https://maps.google.com/?q=${encodeURIComponent(contactInfo.address)}`, '_blank'),
      color: "text-secondary"
    },
    {
      icon: Clock,
      title: "Working Hours",
      info: contactInfo.workingHours,
      action: () => {},
      color: "text-muted-foreground"
    }
  ];

  const socialPlatforms = [
    { icon: Facebook, url: socialLinks.facebook, name: "Facebook", color: "hover:text-blue-600" },
    { icon: Instagram, url: socialLinks.instagram, name: "Instagram", color: "hover:text-pink-600" },
    { icon: Linkedin, url: socialLinks.linkedin, name: "LinkedIn", color: "hover:text-blue-800" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to place an order or have questions? Contact us today for premium quality oils and snacks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={method.action}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="p-4 rounded-full bg-gradient-to-br from-secondary/20 to-accent/10 group-hover:scale-110 transition-transform duration-300">
                    <method.icon className={`w-8 h-8 ${method.color}`} />
                  </div>
                </div>
                <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {method.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed break-words">
                  {method.info}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mb-12">
          <div className="max-w-3xl mx-auto bg-white/50 backdrop-blur-sm rounded-2xl p-8 shadow-glow">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Order?</h3>
            <p className="text-muted-foreground mb-6">
              Contact us for bulk orders, export enquiries, or custom packaging solutions. 
              We're here to serve your business needs with premium quality products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="gradient-primary hover:shadow-accent" 
                size="lg"
                onClick={() => window.location.href = `tel:${contactInfo.phone}`}
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="hover:bg-secondary"
                onClick={() => window.open(`https://wa.me/919876543210`, '_blank')}
              >
                WhatsApp Enquiry
              </Button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="text-center">
          <h4 className="text-lg font-semibold mb-4 text-foreground">Follow Us</h4>
          <div className="flex justify-center space-x-6">
            {socialPlatforms.map((platform, index) => (
              <a
                key={index}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full bg-white/50 hover:bg-white transition-all duration-300 hover:scale-110 hover:shadow-lg ${platform.color}`}
                aria-label={platform.name}
              >
                <platform.icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;