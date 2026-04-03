import { useParams, Link } from "react-router-dom";
import { useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogs } from "@/data/blogs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ChevronLeft } from "lucide-react";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  
  const blog = useMemo(() => {
    return blogs.find((b) => b.id === Number(id));
  }, [id]);

  if (!blog) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Blog not found</h1>
          <Link to="/blog">
            <Button>Back to Blogs</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedBlogs = blogs
    .filter(
      (b) => b.category === blog.category && b.id !== blog.id
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Article Header */}
      <div className="bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 py-8">
          <Link to="/blog" className="flex items-center text-primary hover:underline mb-6">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Blogs
          </Link>
          
          <div className="max-w-3xl mx-auto">
            <Badge className="mb-4">{blog.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {blog.title}
            </h1>
            <div className="flex items-center gap-4 text-gray-600">
              <span>{blog.author}</span>
              <span>•</span>
              <span>{format(new Date(blog.date), "MMM dd, yyyy")}</span>
              <span>•</span>
              <span>{blog.readTime} read</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Image */}
      <div className="bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <img
            src={blog.image}
            alt={blog.title}
            className="max-w-3xl mx-auto w-full rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-lg max-w-none">
            {blog.content.split("\n\n").map((paragraph, index) => (
              <p key={index} className="text-gray-700 mb-6 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </article>

          {/* Share & Author Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  About {blog.author}
                </h3>
                <p className="text-gray-600">
                  Bringing you the finest Sundarbans honey with decades of expertise.
                </p>
              </div>
            </div>
          </div>

          {/* Related Blogs */}
          {relatedBlogs.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <Link
                    key={relatedBlog.id}
                    to={`/blog/${relatedBlog.id}`}
                    className="group"
                  >
                    <div className="overflow-hidden rounded-lg bg-gray-200 mb-3 h-40">
                      <img
                        src={relatedBlog.image}
                        alt={relatedBlog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
                      {relatedBlog.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {format(new Date(relatedBlog.date), "MMM dd, yyyy")}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
