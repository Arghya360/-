import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";

const districts = ["Dhaka","Chittagong","Rajshahi","Khulna","Barisal","Sylhet","Rangpur","Mymensingh","Comilla","Gazipur","Narayanganj","Tangail","Bogra","Dinajpur","Jessore","Cox's Bazar","Brahmanbaria","Narsingdi","Habiganj","Faridpur","Gopalganj","Madaripur","Shariatpur","Munshiganj","Manikganj","Kishoreganj","Netrokona","Jamalpur","Sherpur","Sunamganj","Moulvibazar","Narail","Satkhira","Bagerhat","Pirojpur","Jhalokathi","Patuakhali","Barguna","Kushtia","Meherpur","Chuadanga","Natore","Naogaon","Chapainawabganj","Pabna","Sirajganj","Joypurhat","Thakurgaon","Panchagarh","Nilphamari","Lalmonirhat","Kurigram","Gaibandha","Bhola","Lakshmipur","Noakhali","Feni","Chandpur","Bandarban","Rangamati","Khagrachhari","Rajbari","Magura"];

const paymentMethods = [
  { id: "cod", label: "💵 Cash on Delivery" },
  { id: "bkash", label: "📱 bKash" },
  { id: "nagad", label: "📱 Nagad" },
  { id: "card", label: "💳 Card" },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getSubtotal, getDiscount, clearCart } = useCartStore();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", city: "", district: "", note: "" });
  const [payment, setPayment] = useState("cod");
  const subtotal = getSubtotal();
  const discount = getDiscount();
  const delivery = subtotal >= 1000 ? 0 : 80;
  const total = subtotal - discount + delivery;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address || !form.district) { toast.error("Please fill in all required fields."); return; }
    toast.success("🎉 অর্ডার সফলভাবে দেওয়া হয়েছে!");
    clearCart();
    navigate("/");
  };

  if (items.length === 0) { navigate("/cart"); return null; }

  const inputClass = "w-full px-4 py-2.5 border border-border rounded-xl outline-none focus:border-primary transition-colors text-sm";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-border p-6">
            <h3 className="text-lg font-bold text-foreground mb-6">Delivery Information</h3>
            <div className="space-y-4">
              <div><label className="text-sm font-medium text-foreground block mb-1">Full Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} /></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Phone *</label><input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} /></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Email</label><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} /></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Street Address *</label><textarea required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={`${inputClass} resize-none h-20`} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-foreground block mb-1">City</label><input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputClass} /></div>
                <div><label className="text-sm font-medium text-foreground block mb-1">District *</label><select required value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className={inputClass}><option value="">Select</option>{districts.map((d) => <option key={d} value={d}>{d}</option>)}</select></div>
              </div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Delivery Note</label><textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className={`${inputClass} resize-none h-20`} placeholder="Special instructions..." /></div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-xl border border-border p-6 sticky top-24">
              <h3 className="text-lg font-bold text-foreground mb-4">Order Summary</h3>
              <div className="space-y-3 mb-6">{items.map((item) => (<div key={item.id} className="flex justify-between text-sm"><span className="text-foreground">{item.name} × {item.quantity}</span><span className="text-foreground font-medium">৳{item.price * item.quantity}</span></div>))}</div>
              <div className="space-y-2 text-sm border-t border-border pt-4">
                <div className="flex justify-between text-foreground"><span>Subtotal</span><span>৳{subtotal}</span></div>
                {discount > 0 && <div className="flex justify-between text-primary"><span>Discount</span><span>-৳{discount}</span></div>}
                <div className="flex justify-between text-foreground"><span>Delivery</span><span>{delivery === 0 ? "FREE" : `৳${delivery}`}</span></div>
              </div>
              <div className="mt-6"><h4 className="text-sm font-semibold text-foreground mb-3">Payment Method</h4><div className="grid grid-cols-2 gap-2">{paymentMethods.map((pm) => (<button key={pm.id} type="button" onClick={() => setPayment(pm.id)} className={`p-3 rounded-xl border text-sm font-medium text-left transition-colors ${payment === pm.id ? "border-primary bg-secondary text-primary" : "border-border text-foreground hover:border-primary"}`}>{pm.label}</button>))}</div></div>
              <div className="flex justify-between mt-6 pt-4 border-t border-border text-xl font-bold text-primary"><span>Total</span><span>৳{total}</span></div>
              <button type="submit" className="w-full py-3.5 bg-primary text-white rounded-xl font-semibold text-lg mt-6 hover:opacity-90 transition-opacity">অর্ডার নিশ্চিত করুন</button>
            </div>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}
