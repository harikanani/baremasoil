import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, Globe, Shield, Users, ArrowRight } from "lucide-react";

interface AboutSectionProps {
  companyInfo: {
    name: string;
    tagline: string;
    description: string;
    founded: string;
    certifications: string[];
    exportCountries: number;
    products: string;
  };
}

const AboutSection = ({ companyInfo }: AboutSectionProps) => {
  const achievements = [
    {
      icon: Award,
      title: "Quality Certified",
      description: "FSSAI, ISO 22000, HACCP certified for international standards",
      color: "text-accent"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: `Exporting to ${companyInfo.exportCountries}+ countries worldwide`,
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "Export Quality",
      description: "Premium grade products meeting international export standards",
      color: "text-secondary"
    },
    {
      icon: Users,
      title: "Trusted Partner",
      description: "20+ years of experience serving customers globally",
      color: "text-accent"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/20 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div>
            <Badge variant="outline" className="mb-4 text-primary border-primary">
              About {companyInfo.name}
            </Badge>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">Pure Taste,</span><br />
              Premium Quality
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {companyInfo.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {companyInfo.certifications.map((cert) => (
                <Badge key={cert} variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                  {cert}
                </Badge>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-white/50 rounded-lg">
                <div className="text-3xl font-bold text-primary mb-1">{companyInfo.founded}</div>
                <div className="text-sm text-muted-foreground">Established</div>
              </div>
              <div className="text-center p-4 bg-white/50 rounded-lg">
                <div className="text-3xl font-bold text-accent mb-1">{companyInfo.products}</div>
                <div className="text-sm text-muted-foreground">Product Range</div>
              </div>
            </div>

            <Button className="gradient-primary hover:shadow-accent" size="lg">
              Learn More About Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Right Content - Achievement Cards */}
          <div className="grid gap-6">
            {achievements.map((achievement, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br from-secondary/20 to-accent/10 group-hover:scale-110 transition-transform duration-300`}>
                    <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;