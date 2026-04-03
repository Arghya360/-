import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Star, Heart, Truck, Minus, Plus, ChevronRight, ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";

const weights = ["250g", "500g", "1kg"];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));
  const [selectedWeight, setSelectedWeight] = useState("500g");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const wishlist = useCartStore((s) => s.wishlist);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <span className="text-6xl">😕</span>
          <p className="text-foreground mt-4">Product not found.</p>
          <Link to="/shop" className="text-primary hover:underline mt-2 inline-block">Go to Shop</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isWished = wishlist.includes(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  if (related.length === 0) related.push(...products.filter(p => p.id !== product.id).slice(0, 4));

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({ id: product.id, name: product.name, nameBn: product.nameBn, price: product.price, originalPrice: product.originalPrice, weight: selectedWeight, image: product.image });
    }
    toast.success("🍯 কার্টে যোগ করা হয়েছে!");
    
    // Navigate to cart page after a short delay for better UX
    setTimeout(() => {
      navigate("/cart");
    }, 300);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-primary">Shop</Link>
          <ChevronRight size={14} />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-muted rounded-xl p-8 flex items-center justify-center border border-border">
            <img src={product.image} alt={product.name} className="max-h-96 object-contain" />
          </div>

          <div>
            <div className="flex gap-2 mb-3">
              {["100% Pure", "Sundarbans", "Organic"].map((badge) => (
                <span key={badge} className="bg-secondary text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full">{badge}</span>
              ))}
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-1">{product.name}</h1>
            <p className="text-muted-foreground mb-3">{product.nameBn}</p>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className={i < Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"} />)}</div>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-primary">৳{product.price}</span>
              <span className="text-lg text-muted-foreground line-through">৳{product.originalPrice}</span>
            </div>
            <p className="text-foreground text-sm leading-relaxed mb-6">{product.description}</p>

            <div className="mb-6">
              <p className="text-sm font-semibold text-foreground mb-2">Weight</p>
              <div className="flex gap-2">
                {weights.map((w) => (
                  <button key={w} onClick={() => setSelectedWeight(w)} className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${selectedWeight === w ? "bg-primary text-white border-primary" : "border-border text-foreground hover:border-primary"}`}>
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-border rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2.5 hover:text-primary"><Minus size={16} /></button>
                <span className="px-5 font-semibold text-foreground">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2.5 hover:text-primary"><Plus size={16} /></button>
              </div>
            </div>

            <button onClick={handleAddToCart} className="w-full py-3.5 bg-primary text-white rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity mb-3 flex items-center justify-center gap-2">
              <ShoppingCart size={20} /> কার্টে যোগ করুন
            </button>
            <button onClick={() => toggleWishlist(product.id)} className={`w-full py-3.5 rounded-xl font-semibold border transition-colors ${isWished ? "bg-secondary border-primary text-primary" : "border-border text-foreground hover:border-primary"}`}>
              {isWished ? "❤️ Wishlisted" : "🤍 Add to Wishlist"}
            </button>
            <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
              <Truck size={16} className="text-primary" />
              <span>Free delivery on orders ৳1000+</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <div className="flex gap-6 border-b border-border mb-6">
            {["description", "reviews", "shipping"].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 text-sm font-medium border-b-2 transition-colors capitalize ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                {tab}
              </button>
            ))}
          </div>
          <div className="text-foreground text-sm leading-relaxed">
            {activeTab === "description" && <p>{product.description} সুন্দরবনের গভীর বন থেকে সংগ্রহ করা এই মধু সম্পূর্ণ প্রাকৃতিক ও প্রক্রিয়াজাতবিহীন। এতে কোনো প্রকার কৃত্রিম রং, স্বাদ বা সংরক্ষণকারী যোগ করা হয়নি।</p>}
            {activeTab === "reviews" && (
              <div className="space-y-4">
                <p className="text-muted-foreground">⭐ {product.rating}/5 based on {product.reviews} reviews</p>
                <div className="bg-muted p-4 rounded-xl border border-border">
                  <p className="font-medium">রাহেলা বেগম</p>
                  <div className="flex gap-0.5 my-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}</div>
                  <p className="text-sm text-muted-foreground">অসাধারণ মধু! আবার অর্ডার করবো।</p>
                </div>
              </div>
            )}
            {activeTab === "shipping" && <p>সারা বাংলাদেশে ডেলিভারি। ৳1000+ অর্ডারে ফ্রি ডেলিভারি। ডেলিভারি সময়: ঢাকায় ১-২ দিন, ঢাকার বাইরে ৩-৫ দিন।</p>}
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-foreground mb-6">Related Products</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
