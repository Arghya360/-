import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Newsletter - takes 2 cols */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-8 tracking-tight">
              GET PURE HONEY<br />IN YOUR INBOX
            </h2>
            <div className="flex mb-8">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-transparent border border-white/20 rounded-l-md px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
              />
              <button className="bg-transparent border border-white/20 border-l-0 rounded-r-md px-4 hover:bg-white/10 transition-colors">
                <ArrowRight size={18} className="text-white/60" />
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mb-8">
              {[
                { label: "Instagram", icon: "📷" },
                { label: "Facebook", icon: "f" },
                { label: "YouTube", icon: "▶" },
                { label: "Twitter", icon: "𝕏" },
              ].map((s) => (
                <span key={s.label} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 text-sm cursor-pointer hover:border-white/40 hover:text-white transition-colors">
                  {s.icon}
                </span>
              ))}
            </div>

            {/* App Store badges */}
            <div className="flex gap-3">
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2.5 cursor-pointer hover:bg-white/15 transition-colors">
                <span className="text-lg">🍎</span>
                <div>
                  <p className="text-[10px] text-white/50 leading-none">Download on the</p>
                  <p className="text-sm font-semibold leading-tight">App Store</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2.5 cursor-pointer hover:bg-white/15 transition-colors">
                <span className="text-lg">▶️</span>
                <div>
                  <p className="text-[10px] text-white/50 leading-none">GET IT ON</p>
                  <p className="text-sm font-semibold leading-tight">Google Play</p>
                </div>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase mb-6">Shop</h4>
            <ul className="space-y-3 text-sm">
              {["All Products", "Sundarbans Honey", "Wildflower Honey", "Black Seed Honey", "Mustard Honey", "Litchi Honey", "Gift Cards"].map((item) => (
                <li key={item}>
                  <Link to="/shop" className="text-white/60 hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase mb-6">Learn</h4>
            <ul className="space-y-3 text-sm">
              {["About Us", "Blog", "Honey Benefits", "Organic Guide", "Nutrition Tips", "Help & FAQ", "Store Locator"].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-white/60 hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase mb-6">About</h4>
            <ul className="space-y-3 text-sm">
              {["Our Story", "Careers", "Track Your Order", "Shipping & Returns", "Contact Us", "Privacy Policy", "Terms of Service"].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-white/60 hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Country selector + copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 border border-white/20 rounded-md px-4 py-2 text-sm text-primary cursor-pointer">
            <span>Bangladesh (BDT ৳)</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-white/40">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/30">
            <span>© 2026 মধু প্রাঙ্গণ. All rights reserved.</span>
            <Link to="/" className="hover:text-white/50 transition-colors">Privacy</Link>
            <Link to="/" className="hover:text-white/50 transition-colors">Terms</Link>
          </div>
        </div>
      </div>

      {/* Designed by */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-3 text-center text-xs text-white/20">
          Designed & Developed by <span className="underline cursor-pointer hover:text-white/40">মধু প্রাঙ্গণ Team</span>
        </div>
      </div>
    </footer>
  );
}
