import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const shopCategories = [
  { name: "Wildflower", label: "🌸 Wildflower" },
  { name: "Mustard", label: "🌻 Mustard" },
  { name: "Litchi", label: "🍈 Litchi" },
  { name: "BlackSeed", label: "🖤 Black Seed" },
  { name: "Forest", label: "🌿 Forest" },
  { name: "Multiflora", label: "💛 Multiflora" },
  { name: "Special", label: "✨ Special" },
  { name: "GiftPack", label: "🎁 Gift Packs" },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("cat") || "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("featured");

  const filtered = useMemo(() => {
    let result = products;
    if (selectedCategory !== "All") result = result.filter((p) => p.category === selectedCategory);
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (minRating > 0) result = result.filter((p) => p.rating >= minRating);
    if (sortBy === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [selectedCategory, priceRange, minRating, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white rounded-xl border border-border p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal size={18} className="text-primary" />
                <h3 className="font-bold text-foreground">Filter Products</h3>
              </div>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-3">Categories</h4>
                <div className="space-y-2.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="cat" checked={selectedCategory === "All"} onChange={() => setSelectedCategory("All")} className="accent-primary" />
                    <span className="text-sm text-foreground">All</span>
                  </label>
                  {shopCategories.map((cat) => (
                    <label key={cat.name} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="cat" checked={selectedCategory === cat.name} onChange={() => setSelectedCategory(cat.name)} className="accent-primary" />
                      <span className="text-sm text-foreground">{cat.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-3">Price Range</h4>
                <input type="range" min={0} max={2000} value={priceRange[1]} onChange={(e) => setPriceRange([0, Number(e.target.value)])} className="w-full accent-primary" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>৳0</span><span>৳{priceRange[1]}</span>
                </div>
              </div>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-3">Rating</h4>
                <div className="space-y-2.5">
                  {[4, 3, 0].map((r) => (
                    <label key={r} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="rating" checked={minRating === r} onChange={() => setMinRating(r)} className="accent-primary" />
                      <span className="text-sm text-foreground flex items-center gap-1">
                        {r > 0 ? (<>{Array.from({ length: r }).map((_, i) => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)} & up</>) : "All"}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <button onClick={() => { setSelectedCategory("All"); setPriceRange([0, 2000]); setMinRating(0); }} className="text-sm text-primary hover:underline">
                Clear All
              </button>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">Showing {filtered.length} products</p>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border border-border rounded-lg text-sm bg-white text-foreground">
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-20">
                <span className="text-6xl">🔍</span>
                <p className="text-muted-foreground mt-4">No products found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
