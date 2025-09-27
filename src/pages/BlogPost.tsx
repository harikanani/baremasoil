import { useParams, Navigate, Link } from "react-router-dom";
import Navigation from "@/components/ui/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { blogPosts } from "@/data/products";
import { 
  Calendar, 
  User, 
  Clock, 
  Tag, 
  Share2,
  ArrowLeft,
  BookOpen,
  Heart,
  MessageCircle
} from "lucide-react";

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  // Get related posts (same category, excluding current post)
  const relatedPosts = blogPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  // Format content with basic markdown-like styling
  const formatContent = (content: string) => {
    return content
      .split('\n\n')
      .map((paragraph, index) => {
        if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
          // Handle bold headers
          return (
            <h3 key={index} className="text-xl font-bold mb-4 text-foreground">
              {paragraph.slice(2, -2)}
            </h3>
          );
        } else if (paragraph.startsWith('**') && paragraph.includes(':**')) {
          // Handle bold labels
          const parts = paragraph.split(':**');
          return (
            <div key={index} className="mb-4">
              <h4 className="font-bold mb-2">{parts[0].slice(2)}</h4>
              <p className="text-muted-foreground leading-relaxed">{parts[1]}</p>
            </div>
          );
        } else if (paragraph.match(/^\d+\./)) {
          // Handle numbered lists
          return (
            <div key={index} className="mb-4">
              <p className="text-muted-foreground leading-relaxed">{paragraph}</p>
            </div>
          );
        } else if (paragraph.startsWith('- ')) {
          // Handle bullet points
          return (
            <ul key={index} className="list-disc list-inside mb-4 space-y-1">
              {paragraph.split('\n').map((item, itemIndex) => (
                <li key={itemIndex} className="text-muted-foreground">
                  {item.replace('- ', '')}
                </li>
              ))}
            </ul>
          );
        } else {
          // Regular paragraphs
          return (
            <p key={index} className="text-muted-foreground leading-relaxed mb-6">
              {paragraph}
            </p>
          );
        }
      });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Back to Blog */}
      <div className="container mx-auto px-4 py-6">
        <Link to="/blog">
          <Button variant="ghost" className="hover:bg-secondary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
        </Link>
      </div>

      {/* Article Header */}
      <article className="container mx-auto px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Featured Image */}
          <div className="aspect-video mb-8 rounded-lg overflow-hidden">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Meta */}
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              {post.category}
            </Badge>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-6">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                {post.author}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(post.publishedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                {post.readTime}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    <Tag className="w-2 h-2 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Heart className="w-4 h-4 mr-2" />
                  Like
                </Button>
              </div>
            </div>
          </div>

          <Separator className="mb-8" />

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <div className="text-lg leading-relaxed">
              {formatContent(post.content)}
            </div>
          </div>

          <Separator className="my-12" />

          {/* Author Bio */}
          <Card className="mb-12">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {post.author.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-lg mb-2">{post.author}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Health and nutrition expert specializing in traditional cooking oils and their therapeutic benefits. 
                    Regular contributor to health journals and wellness publications.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center">
                <BookOpen className="w-6 h-6 mr-2 text-primary" />
                Related Articles
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`}>
                    <Card className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-1 h-full">
                      <div className="aspect-video overflow-hidden">
                        <img 
                          src={relatedPost.image} 
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-4">
                        <Badge variant="outline" className="text-xs mb-2">
                          {relatedPost.category}
                        </Badge>
                        <h4 className="font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h4>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                        <div className="flex items-center text-xs text-muted-foreground mt-3">
                          <Clock className="w-3 h-3 mr-1" />
                          {relatedPost.readTime}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Comments Section */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <MessageCircle className="w-6 h-6 mr-2 text-primary" />
              Join the Discussion
            </h3>
            
            <Card>
              <CardContent className="p-8 text-center">
                <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Share Your Thoughts</h4>
                <p className="text-muted-foreground mb-6">
                  Have questions about this article or want to share your experience with healthy cooking oils?
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="gradient-primary">
                    Leave a Comment
                  </Button>
                  <Button variant="outline">
                    Ask a Question
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;