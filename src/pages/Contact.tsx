import Navigation from "@/components/ui/navigation";
import ContactSection from "@/components/ui/contact-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { companyInfo } from "@/data/products";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle,
  Send,
  Building,
  Globe
} from "lucide-react";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    const emailBody = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
    window.location.href = `mailto:${companyInfo.contact.email}?subject=Contact Form Enquiry&body=${encodeURIComponent(emailBody)}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/5">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Contact Us
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to explore our premium products? We're here to help with any questions about our oils, snacks, or export services.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
            {/* Address */}
            <Card className="text-center hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <MapPin className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-3">Our Location</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {companyInfo.contact.address}
                </p>
              </CardContent>
            </Card>

            {/* Phone */}
            <Card className="text-center hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <Phone className="w-10 h-10 text-accent mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-3">Call Us</h3>
                <p className="text-muted-foreground text-sm mb-2">
                  {companyInfo.contact.phone}
                </p>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => window.location.href = `tel:${companyInfo.contact.phone}`}
                >
                  Call Now
                </Button>
              </CardContent>
            </Card>

            {/* Email */}
            <Card className="text-center hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <Mail className="w-10 h-10 text-secondary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-3">Email Us</h3>
                <p className="text-muted-foreground text-sm mb-2">
                  {companyInfo.contact.email}
                </p>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => window.location.href = `mailto:${companyInfo.contact.email}`}
                >
                  Send Email
                </Button>
              </CardContent>
            </Card>

            {/* Working Hours */}
            <Card className="text-center hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <Clock className="w-10 h-10 text-green-500 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-3">Business Hours</h3>
                <p className="text-muted-foreground text-sm">
                  {companyInfo.contact.workingHours}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Send className="w-5 h-5 mr-2 text-primary" />
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Name *</label>
                      <Input name="name" placeholder="Your Name" required />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone *</label>
                      <Input name="phone" placeholder="Your Phone" type="tel" required />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email *</label>
                    <Input name="email" placeholder="Your Email" type="email" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Message *</label>
                    <Textarea 
                      name="message" 
                      placeholder="Tell us about your requirements..." 
                      rows={6}
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full gradient-primary">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Map & Quick Actions */}
            <div className="space-y-6">
              {/* Map Placeholder */}
              <Card>
                <CardContent className="p-0">
                  <div className="aspect-video bg-secondary/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">Interactive Map</p>
                      <p className="text-sm text-muted-foreground">
                        {companyInfo.location}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2 text-accent" />
                    Quick Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => window.open(`https://wa.me/${companyInfo.social.whatsapp}`, '_blank')}
                  >
                    <MessageCircle className="w-4 h-4 mr-2 text-green-500" />
                    WhatsApp Chat
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => window.location.href = `tel:${companyInfo.contact.phone}`}
                  >
                    <Phone className="w-4 h-4 mr-2 text-blue-500" />
                    Call Directly
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => window.location.href = `mailto:${companyInfo.contact.email}`}
                  >
                    <Mail className="w-4 h-4 mr-2 text-red-500" />
                    Email Enquiry
                  </Button>
                </CardContent>
              </Card>

              {/* Company Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="w-5 h-5 mr-2 text-secondary" />
                    Company Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Founded:</span>
                    <Badge variant="secondary">{companyInfo.founded}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Export Countries:</span>
                    <Badge variant="outline" className="text-accent border-accent">
                      <Globe className="w-3 h-3 mr-1" />
                      {companyInfo.exportCountries}+
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Products:</span>
                    <Badge variant="outline">{companyInfo.products}</Badge>
                  </div>
                  <div className="pt-2">
                    <div className="text-sm text-muted-foreground mb-2">Certifications:</div>
                    <div className="flex flex-wrap gap-1">
                      {companyInfo.certifications.map((cert) => (
                        <Badge key={cert} variant="secondary" className="text-xs">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section Component */}
      <ContactSection 
        contactInfo={companyInfo.contact} 
        socialLinks={companyInfo.social}
      />
    </div>
  );
};

export default Contact;