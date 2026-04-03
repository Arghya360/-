import { Link } from "react-router-dom";
import { Blog } from "@/data/blogs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative overflow-hidden bg-gray-200 h-48">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="text-xs">
            {blog.category}
          </Badge>
          <span className="text-xs text-gray-500">{blog.readTime}</span>
        </div>
        <h3 className="text-lg font-semibold line-clamp-2 hover:text-primary transition-colors">
          {blog.title}
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          {format(new Date(blog.date), "MMM dd, yyyy")}
        </p>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-sm text-gray-600 line-clamp-3 mb-4">
          {blog.excerpt}
        </p>
        <Link to={`/blog/${blog.id}`}>
          <Button variant="outline" className="w-full">
            Read More
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
