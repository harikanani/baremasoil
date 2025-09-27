import { useState } from "react";
import Navigation from "@/components/ui/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import sampleFourThreeImage from "@/assets/sample_400_300.png";
import sampleImage from "@/assets/sampleImage.jpg";
import {
  Factory,
  Package,
  Award,
  Users,
  Camera,
  Play,
  Image as ImageIcon,
} from "lucide-react";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const galleryItems = [
    {
      id: 1,
      title: "Oil Manufacturing Process",
      category: "manufacturing",
      type: "image",
      thumbnail: sampleFourThreeImage,
      fullImage: sampleImage,
      description: "State-of-the-art oil pressing machinery in operation",
    },
    {
      id: 2,
      title: "Quality Testing Lab",
      category: "quality",
      type: "image",
      thumbnail: sampleFourThreeImage,
      fullImage: sampleImage,
      description: "Advanced quality control and testing facility",
    },
    {
      id: 3,
      title: "Groundnut Oil Production",
      category: "manufacturing",
      type: "video",
      thumbnail: sampleFourThreeImage,
      videoUrl: "https://example.com/video1.mp4",
      description: "Complete groundnut oil production process",
    },
    {
      id: 4,
      title: "Export Packaging",
      category: "packaging",
      type: "image",
      thumbnail: sampleFourThreeImage,
      fullImage: sampleImage,
      description: "Professional packaging for international markets",
    },
    {
      id: 5,
      title: "Factory Floor",
      category: "manufacturing",
      type: "image",
      thumbnail: sampleFourThreeImage,
      fullImage: sampleImage,
      description: "Modern production facility overview",
    },
    {
      id: 6,
      title: "Team & Awards",
      category: "team",
      type: "image",
      thumbnail: sampleFourThreeImage,
      fullImage: sampleImage,
      description: "Our dedicated team and achievements",
    },
    {
      id: 7,
      title: "Snacks Production",
      category: "manufacturing",
      type: "image",
      thumbnail: sampleFourThreeImage,
      fullImage: sampleImage,
      description: "Traditional Gujarati snacks manufacturing",
    },
    {
      id: 8,
      title: "Certificate Collection",
      category: "certificates",
      type: "image",
      thumbnail: sampleFourThreeImage,
      fullImage: sampleImage,
      description: "Our quality certifications and awards",
    },
    {
      id: 9,
      title: "Product Showcase",
      category: "products",
      type: "image",
      thumbnail: sampleFourThreeImage,
      fullImage: sampleImage,
      description: "Complete range of our premium products",
    },
  ];

  const categories = [
    { id: "all", name: "All Photos", icon: Camera },
    { id: "manufacturing", name: "Manufacturing", icon: Factory },
    { id: "products", name: "Products", icon: Package },
    { id: "quality", name: "Quality Control", icon: Award },
    { id: "team", name: "Team", icon: Users },
    { id: "packaging", name: "Packaging", icon: Package },
    { id: "certificates", name: "Certificates", icon: Award },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/5">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Gallery
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="text-gradient">Visual Story</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Take a look behind the scenes at our manufacturing process, quality
            control, and the dedication that goes into every product we create.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center gap-2"
              >
                <category.icon className="w-4 h-4" />
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                {categories.find((cat) => cat.id === selectedCategory)?.name ||
                  "All Photos"}
                <Badge variant="secondary" className="ml-3">
                  {filteredItems.length} Items
                </Badge>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <Dialog key={item.id}>
                <DialogTrigger asChild>
                  <Card className="group cursor-pointer hover:shadow-glow transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          {item.type === "video" ? (
                            <Play className="w-12 h-12 text-white" />
                          ) : (
                            <ImageIcon className="w-12 h-12 text-white" />
                          )}
                        </div>
                        {/* Type Badge */}
                        <div className="absolute top-2 right-2">
                          <Badge variant="secondary" className="text-xs">
                            {item.type === "video" ? "Video" : "Photo"}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <div className="space-y-4">
                    {item.type === "video" ? (
                      <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
                        <div className="text-center text-white">
                          <Play className="w-16 h-16 mx-auto mb-4" />
                          <p>Video Player Placeholder</p>
                          <p className="text-sm opacity-75">{item.title}</p>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={item.fullImage || item.thumbnail}
                        alt={item.title}
                        className="w-full rounded-lg"
                      />
                    )}
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">
                No items found in this category.
              </p>
              <Button
                onClick={() => setSelectedCategory("all")}
                className="mt-4"
              >
                View All Photos
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Want to Visit Our <span className="text-gradient">Facility?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Schedule a factory visit to see our manufacturing process firsthand
            and experience our commitment to quality.
          </p>
          <Button className="gradient-primary" size="lg">
            Schedule a Visit
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
