import { Footer, Navbar } from "@/components/StoreComponents";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/blog-posts";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import { Link, useRoute } from "wouter";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:id");
  const post = blogPosts.find(p => p.id === params?.id);

  if (!post) return null;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Header */}
        <div className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          
          <div className="container relative z-10 text-center max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-md mb-6">
              {post.category}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display leading-tight cyber-text-glow">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                {post.readTime}
              </div>
            </div>
          </div>
        </div>

        <div className="container py-12 max-w-3xl">
          <Link href="/blog">
            <Button variant="ghost" className="mb-8 pl-0 text-muted-foreground hover:text-primary">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Articles
            </Button>
          </Link>

          <article className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-gray-300 prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:text-white prose-li:text-gray-300">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>

          <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
            <span className="text-muted-foreground">Share this article:</span>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-white/5">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
