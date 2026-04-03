import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";
import { useState } from "react";

export default function Cart() {
  const { items, removeItem, updateQuantity, getSubtotal, getDiscount, applyCoupon, removeCoupon, coupon } = useCartStore();
  const [couponInput, setCouponInput] = useState("");
  const subtotal = getSubtotal();
  const discount = getDiscount();
  const delivery = subtotal >= 1000 ? 0 : 80;
  const total = subtotal - discount + delivery;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <ShoppingCart size={80} className="mx-auto text-muted-foreground/30 mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">আপনার কার্ট খালি</h2>
          <p className="text-muted-foreground mb-6">Start shopping to add items to your cart!</p>
          <Link to="/shop" className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition-opacity">
            Shop Now
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart 🛒</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-border p-4 flex items-center gap-4">
                <div className="w-20 h-20 bg-muted rounded-xl flex items-center justify-center shrink-0">
                  {item.image ? <img src={item.image} alt={item.name} className="h-16 object-contain" /> : <span className="text-3xl">🍯</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm">{item.name}</h3>
                  <p className="text-xs text-muted-foreground">{item.weight}</p>
                  <p className="text-primary font-bold mt-1">৳{item.price}</p>
                </div>
                <div className="flex items-center border border-border rounded-lg">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 hover:text-primary"><Minus size={14} /></button>
                  <span className="px-3 text-sm font-semibold text-foreground">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 hover:text-primary"><Plus size={14} /></button>
                </div>
                <p className="font-bold text-foreground w-20 text-right">৳{item.price * item.quantity}</p>
                <button onClick={() => { removeItem(item.id); toast("সরিয়ে দেওয়া হয়েছে"); }} className="text-muted-foreground hover:text-destructive"><Trash2 size={18} /></button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-border p-6 h-fit sticky top-24">
            <h3 className="text-lg font-bold text-foreground mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-foreground"><span>Subtotal</span><span>৳{subtotal}</span></div>
              <div className="flex justify-between text-foreground">
                <span>Delivery</span>
                <span className={delivery === 0 ? "text-primary font-medium" : ""}>{delivery === 0 ? "FREE" : `৳${delivery}`}</span>
              </div>
              <div className="pt-3 border-t border-border">
                {coupon ? (
                  <div className="flex justify-between items-center">
                    <span className="text-primary text-sm">✅ {coupon} applied</span>
                    <button onClick={removeCoupon} className="text-xs text-destructive hover:underline">Remove</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="Coupon code" className="flex-1 px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary" />
                    <button onClick={() => { if (applyCoupon(couponInput)) toast.success("✅ কুপন প্রয়োগ হয়েছে! ১০% ছাড়"); else toast.error("❌ কুপন কোড ভুল"); }} className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:opacity-90">Apply</button>
                  </div>
                )}
              </div>
              {discount > 0 && <div className="flex justify-between text-primary"><span>Discount</span><span>-৳{discount}</span></div>}
              <div className="flex justify-between pt-3 border-t border-border text-lg font-bold text-primary"><span>Total</span><span>৳{total}</span></div>
            </div>
            <Link to="/checkout" className="block w-full text-center py-3 bg-primary text-white rounded-xl font-semibold mt-6 hover:opacity-90 transition-opacity">Proceed to Checkout →</Link>
            <Link to="/shop" className="block w-full text-center py-3 border border-border text-foreground rounded-xl font-semibold mt-3 hover:bg-muted transition-colors">Continue Shopping</Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
