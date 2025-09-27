import Navigation from "@/components/ui/navigation";
import AboutSection from "@/components/ui/about-section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { companyInfo } from "@/data/products";
import { 
  Factory, 
  Users, 
  Globe, 
  Award, 
  Target, 
  Heart,
  Eye,
  Handshake
} from "lucide-react";

const About = () => {
  const milestones = [
    { year: "2003", event: "Company Founded", description: "Started as a small oil mill in Gujarat" },
    { year: "2008", event: "First Export", description: "Began exporting to UAE and Middle East" },
    { year: "2012", event: "ISO Certification", description: "Achieved ISO 22000 and HACCP certification" },
    { year: "2018", event: "Product Expansion", description: "Added Gujarati snacks to product line" },
    { year: "2023", event: "Global Presence", description: "Now exporting to 15+ countries worldwide" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Quality First",
      description: "We never compromise on quality. Every product undergoes rigorous testing.",
      color: "text-red-500"
    },
    {
      icon: Handshake,
      title: "Trust & Integrity",
      description: "Building long-term relationships through honest business practices.",
      color: "text-blue-500"
    },
    {
      icon: Globe,
      title: "Global Standards",
      description: "Meeting international quality standards for export markets.",
      color: "text-green-500"
    },
    {
      icon: Users,
      title: "Customer Centric",
      description: "Our customers are at the heart of everything we do.",
      color: "text-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/5">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            About {companyInfo.name}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="text-gradient">Story</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {companyInfo.description}
          </p>
        </div>
      </section>

      {/* About Section Component */}
      <AboutSection companyInfo={companyInfo} />

      {/* Mission, Vision, Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Mission */}
            <Card className="text-center">
              <CardContent className="p-8">
                <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide pure, authentic, and premium quality oils and traditional snacks while maintaining the highest standards of food safety and customer satisfaction.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="text-center">
              <CardContent className="p-8">
                <Eye className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become the most trusted global brand for authentic Indian oils and snacks, bringing the taste of tradition to tables worldwide.
                </p>
              </CardContent>
            </Card>

            {/* Values */}
            <Card className="text-center">
              <CardContent className="p-8">
                <Heart className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Quality, integrity, customer satisfaction, and sustainable practices guide every decision we make in our journey of excellence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values Details */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-gradient">Core Values</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that drive our commitment to excellence and customer satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <value.icon className={`w-10 h-10 mx-auto mb-4 ${value.color} group-hover:scale-110 transition-transform duration-300`} />
                  <h3 className="font-bold text-lg mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Two decades of growth, innovation, and commitment to quality.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-start mb-12 last:mb-0">
                  <div className="relative z-10 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold shadow-glow">
                    {milestone.year.slice(-2)}
                  </div>
                  <div className="ml-8 flex-1">
                    <div className="bg-card rounded-lg p-6 shadow-sm border">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {milestone.year}
                        </Badge>
                        <h3 className="font-bold text-lg">{milestone.event}</h3>
                      </div>
                      <p className="text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-gradient">Leadership</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experienced professionals leading our commitment to quality and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Leadership cards would go here - placeholder for now */}
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-24 h-24 bg-gradient-primary rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold text-xl mb-2">Rajesh Patel</h3>
                <p className="text-primary font-medium mb-3">Managing Director</p>
                <p className="text-muted-foreground text-sm">
                  Leading the company with 25+ years of experience in food processing industry.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-24 h-24 bg-gradient-to-br from-accent to-secondary rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold text-xl mb-2">Priya Sharma</h3>
                <p className="text-accent font-medium mb-3">Quality Head</p>
                <p className="text-muted-foreground text-sm">
                  Ensuring international quality standards across all product lines and processes.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-24 h-24 bg-gradient-to-br from-secondary to-primary rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold text-xl mb-2">Amit Joshi</h3>
                <p className="text-secondary font-medium mb-3">Export Manager</p>
                <p className="text-muted-foreground text-sm">
                  Managing international operations and expanding our global presence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;