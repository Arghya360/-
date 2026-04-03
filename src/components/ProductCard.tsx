import { Heart, Star, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/data/products";
import { toast } from "sonner";

export default function ProductCard({ product }: { product: Product; showDescription?: boolean }) {
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const wishlist = useCartStore((s) => s.wishlist);
  const isWished = wishlist.includes(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      nameBn: product.nameBn,
      price: product.price,
      originalPrice: product.originalPrice,
      weight: product.weight,
      image: product.image,
    });
    toast.success("🍯 কার্টে যোগ করা হয়েছে!");
    
    // Navigate to cart page after a short delay for better UX
    setTimeout(() => {
      navigate("/cart");
    }, 300);
  };

  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden group relative hover:shadow-md transition-shadow">
      <Link to={`/product/${product.id}`}>
        {/* Discount badge */}
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 z-10 bg-destructive text-white text-[10px] font-bold px-2 py-0.5 rounded">
            -{product.discount}%
          </span>
        )}
        {/* Wishlist heart */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 z-10 text-muted-foreground/40 hover:text-primary transition-colors"
        >
          <Heart size={18} className={isWished ? "fill-primary text-primary" : ""} />
        </button>

        {/* Image area */}
        <div className="bg-muted/50 p-4 flex items-center justify-center h-[160px]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        {/* Info */}
        <div className="p-3.5">
          <h3 className="font-semibold text-foreground text-sm leading-tight mb-1">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
            ))}
            <span className="text-[11px] text-muted-foreground ml-1">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-base font-bold text-foreground">৳{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">৳{product.originalPrice}</span>
            )}
          </div>

          {/* Add to cart button */}
          <button
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-primary rounded-full py-2 hover:opacity-90 transition-opacity"
          >
            Add to Cart <ShoppingCart size={13} />
          </button>
        </div>
      </Link>
    </div>
  );
}
