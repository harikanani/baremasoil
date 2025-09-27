import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navigation from "@/components/ui/navigation";
import ProductCard from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { categories, products } from "@/data/products";
import { Filter } from "lucide-react";

const Products = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);

  // Filter products based on selected category
  const filteredProducts = selectedCategory
    ? products.filter(product => {
        const category = categories.find(cat => 
          cat.slug === selectedCategory || 
          cat.subcategories?.some(sub => sub.slug === selectedCategory)
        );
        if (!category) return false;
        
        // Check if it's a main category or subcategory
        if (category.slug === selectedCategory) {
          return category.subcategories?.some(sub => sub.id === product.categoryId) || false;
        } else {
          const subcategory = category.subcategories?.find(sub => sub.slug === selectedCategory);
          return product.categoryId === subcategory?.id;
        }
      })
    : products;

  const currentCategoryName = selectedCategory
    ? categories.find(cat => cat.slug === selectedCategory)?.name ||
      categories.find(cat => cat.subcategories?.some(sub => sub.slug === selectedCategory))
        ?.subcategories?.find(sub => sub.slug === selectedCategory)?.name
    : "All Products";

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Explore</span> Our Products
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our premium range of oils and authentic Gujarati snacks, crafted with traditional methods and modern quality standards.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <span className="font-medium">Filter by Category:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={!selectedCategory ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              className="mb-2"
            >
              All Products
            </Button>
            {categories.map((category) => (
              <div key={category.id} className="flex flex-wrap gap-2">
                <Button
                  variant={selectedCategory === category.slug ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.slug)}
                  className="mb-2"
                >
                  {category.name}
                </Button>
                {category.subcategories?.map((sub) => (
                  <Button
                    key={sub.id}
                    variant={selectedCategory === sub.slug ? "default" : "outline"}
                    onClick={() => setSelectedCategory(sub.slug)}
                    size="sm"
                    className="mb-2"
                  >
                    {sub.name}
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              {currentCategoryName}
              <Badge variant="secondary" className="ml-3">
                {filteredProducts.length} Products
              </Badge>
            </h2>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} to={`/products/${product.slug}`}>
                <ProductCard product={product} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">No products found in this category.</p>
            <Button 
              onClick={() => setSelectedCategory(null)}
              className="mt-4"
            >
              View All Products
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;