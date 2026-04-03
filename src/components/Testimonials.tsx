import { Link } from "react-router-dom";
import bannerWildflower from "@/assets/banner-wildflower.jpg";
import bannerOrganic from "@/assets/banner-organic.jpg";
import bannerGiftpack from "@/assets/banner-giftpack.jpg";

const posts = [
  { image: bannerWildflower, date: "Jan 01, 2026", comments: 8, title: "Best ways to boost your immunity with honey", desc: "Discover the benefits of daily honey consumption for a healthier lifestyle." },
  { image: bannerOrganic, date: "Feb 15, 2026", comments: 12, title: "Why pure Sundarbans honey is the best choice", desc: "Learn about the most nutritious honey varieties from the world's largest mangrove forest." },
  { image: bannerGiftpack, date: "Mar 20, 2026", comments: 5, title: "How organic honey is better for your health", desc: "Understanding the key differences between organic and processed honey products." },
];

export default function Testimonials() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground">What Our Clients are saying About us</h2>
          <Link to="/blog" className="text-primary text-sm font-medium hover:underline">View All →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.title} className="rounded-xl overflow-hidden bg-white border border-border group cursor-pointer">
              <div className="h-48 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                  <span>📅 {post.date}</span>
                  <span>💬 {post.comments} Comments</span>
                </div>
                <h3 className="font-bold text-foreground text-sm mb-2 leading-snug">{post.title}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{post.desc}</p>
                <span className="text-primary text-xs font-semibold hover:underline">Read More →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
