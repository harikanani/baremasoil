import Navigation from "@/components/ui/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { 
  Shield, 
  Award, 
  Globe, 
  CheckCircle, 
  Download,
  Calendar,
  Building,
  FileText
} from "lucide-react";

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      name: "FSSAI License",
      type: "Food Safety",
      issuer: "Food Safety and Standards Authority of India",
      issued: "2022",
      expires: "2027",
      status: "Active",
      description: "Official food safety license for manufacturing and distribution of food products in India.",
      image: "/api/placeholder/600/800",
      icon: Shield,
      color: "text-green-500"
    },
    {
      id: 2,
      name: "ISO 22000:2018",
      type: "Food Safety Management",
      issuer: "International Organization for Standardization",
      issued: "2021",
      expires: "2024",
      status: "Active",
      description: "International standard for food safety management systems ensuring safe food production.",
      image: "/api/placeholder/600/800",
      icon: Award,
      color: "text-blue-500"
    },
    {
      id: 3,
      name: "HACCP Certification",
      type: "Hazard Analysis",
      issuer: "Hazard Analysis Critical Control Points",
      issued: "2021",
      expires: "2024",
      status: "Active",
      description: "Systematic preventive approach to food safety and biological, chemical hazards.",
      image: "/api/placeholder/600/800",
      icon: CheckCircle,
      color: "text-purple-500"
    },
    {
      id: 4,  
      name: "Export License",
      type: "International Trade",
      issuer: "Directorate General of Foreign Trade",
      issued: "2020",
      expires: "2025",
      status: "Active",
      description: "Official license for exporting products to international markets.",
      image: "/api/placeholder/600/800",
      icon: Globe,
      color: "text-orange-500"
    },
    {
      id: 5,
      name: "Organic Certification",
      type: "Organic Products",
      issuer: "India Organic Certification Agency",
      issued: "2023",
      expires: "2026",
      status: "Active",
      description: "Certification for organic groundnut oil production and processing.",
      image: "/api/placeholder/600/800",
      icon: Shield,
      color: "text-green-600"
    },
    {
      id: 6,
      name: "GMP Certificate",
      type: "Good Manufacturing Practices",
      issuer: "National GMP Certification Body",
      issued: "2022",
      expires: "2025",
      status: "Active",
      description: "Good Manufacturing Practices certification ensuring quality production standards.",
      image: "/api/placeholder/600/800",
      icon: Building,
      color: "text-indigo-500"
    }
  ];

  const licenses = [
    {
      id: 1,
      name: "GST Registration",
      number: "24ABCDE1234F1Z5",
      type: "Tax Registration",
      status: "Active"
    },
    {
      id: 2,
      name: "Trade License",
      number: "TL/2020/12345",
      type: "Municipal License",
      status: "Active"
    },
    {
      id: 3,
      name: "Pollution Control Board",
      number: "PCB/2021/67890",
      type: "Environmental Clearance",
      status: "Active"
    },
    {
      id: 4,
      name: "Factory License",
      number: "FL/GJ/2020/5678",
      type: "Manufacturing License",
      status: "Active"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/5">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Certificates & Licenses
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="text-gradient">Certifications</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We maintain the highest standards of quality and safety through internationally recognized certifications and compliance with all regulatory requirements.
          </p>
        </div>
      </section>

      {/* Certifications Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center">
              <CardContent className="p-6">
                <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-bold text-2xl mb-2">6+</h3>
                <p className="text-muted-foreground">Active Certifications</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-bold text-2xl mb-2">ISO</h3>
                <p className="text-muted-foreground">Quality Standards</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Globe className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="font-bold text-2xl mb-2">15+</h3>
                <p className="text-muted-foreground">Export Countries</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <CheckCircle className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="font-bold text-2xl mb-2">100%</h3>
                <p className="text-muted-foreground">Compliance Rate</p>
              </CardContent>
            </Card>
          </div>

          {/* Quality Certifications */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Quality <span className="text-gradient">Certifications</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our commitment to excellence is validated by internationally recognized quality certifications.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert) => (
                <Dialog key={cert.id}>
                  <DialogTrigger asChild>
                    <Card className="group cursor-pointer hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <cert.icon className={`w-8 h-8 ${cert.color} group-hover:scale-110 transition-transform duration-300`} />
                          <Badge 
                            variant={cert.status === "Active" ? "default" : "secondary"}
                            className={cert.status === "Active" ? "bg-green-500" : ""}
                          >
                            {cert.status}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {cert.name}
                        </CardTitle>
                        <Badge variant="outline" className="w-fit">
                          {cert.type}
                        </Badge>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {cert.description}
                        </p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Issued:</span>
                            <span className="font-medium">{cert.issued}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Expires:</span>
                            <span className="font-medium">{cert.expires}</span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-3">
                            <Building className="w-3 h-3 inline mr-1" />
                            {cert.issuer}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <img 
                          src={cert.image} 
                          alt={cert.name}
                          className="w-full rounded-lg border"
                        />
                      </div>
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <cert.icon className={`w-6 h-6 ${cert.color}`} />
                            <h3 className="text-xl font-bold">{cert.name}</h3>
                          </div>
                          <Badge variant="outline" className="mb-4">
                            {cert.type}
                          </Badge>
                          <p className="text-muted-foreground leading-relaxed">
                            {cert.description}
                          </p>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">
                              Issued: <strong>{cert.issued}</strong> | Expires: <strong>{cert.expires}</strong>
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{cert.issuer}</span>
                          </div>
                          <Badge 
                            variant={cert.status === "Active" ? "default" : "secondary"}
                            className={cert.status === "Active" ? "bg-green-500" : ""}
                          >
                            Status: {cert.status}
                          </Badge>
                        </div>

                        <Button className="w-full gradient-primary">
                          <Download className="w-4 h-4 mr-2" />
                          Download Certificate
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>

          {/* Business Licenses */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Business <span className="text-gradient">Licenses</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                All required business licenses and registrations for legal operation and compliance.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {licenses.map((license) => (
                <Card key={license.id} className="hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <FileText className="w-6 h-6 text-primary" />
                      <Badge 
                        variant={license.status === "Active" ? "default" : "secondary"}
                        className={license.status === "Active" ? "bg-green-500 text-xs" : "text-xs"}
                      >
                        {license.status}
                      </Badge>
                    </div>
                    <h3 className="font-bold mb-2">{license.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{license.type}</p>
                    <p className="text-xs font-mono bg-secondary/20 p-2 rounded">
                      {license.number}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Need Certificate <span className="text-gradient">Verification?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            All our certificates are verifiable through respective issuing authorities. Contact us for any verification requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="gradient-primary" size="lg">
              Request Verification
            </Button>
            <Button variant="outline" size="lg">
              Download All Certificates
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Certificates;