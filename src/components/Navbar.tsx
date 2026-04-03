import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Heart, ShoppingCart, User, Menu, X, ChevronDown, LogOut, Package, Settings } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useAuth } from "@/hooks/useAuth";
import { AnimatePresence, motion } from "framer-motion";
import logo from "@/assets/logo.png";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Products", hasDropdown: true },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
  { to: "/track", label: "Order Track" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const totalItems = useCartStore((s) => s.getTotalItems());
  const wishlist = useCartStore((s) => s.wishlist);
  const { user, signOut } = useAuth();

  const handleNav = (to: string) => {
    navigate(to);
    window.scrollTo({ top: 0, behavior: "instant" });
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="মধু প্রাঙ্গণ Logo" className="w-12 h-12 rounded-full object-cover" />
          <span className="text-lg font-bold text-primary hidden sm:inline">মধু প্রাঙ্গণ</span>
        </Link>

        {/* Center: search */}
        <div className="hidden md:flex flex-1 max-w-md items-center border border-border rounded-full overflow-hidden">
          <input
            type="text"
            placeholder="searching..."
            className="flex-1 px-4 py-2 text-sm outline-none bg-transparent"
          />
          <button className="w-9 h-9 bg-primary rounded-full flex items-center justify-center m-0.5">
            <Search size={16} className="text-white" />
          </button>
        </div>

        {/* Nav links - desktop */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <button
                key={link.label}
                onClick={() => handleNav(link.to)}
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                  isActive ? "text-primary" : "text-foreground/70 hover:text-primary"
                }`}
              >
                {link.label}
                {link.hasDropdown && <ChevronDown size={13} className="opacity-60" />}
              </button>
            );
          })}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-4">
          <button onClick={() => handleNav("/shop")} className="relative hover:text-primary transition-colors text-foreground/60">
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </button>
          <button onClick={() => handleNav("/cart")} className="relative hover:text-primary transition-colors text-foreground/60">
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>

          {/* User Menu - Desktop */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="hidden sm:flex items-center gap-2 hover:text-primary transition-colors text-foreground/60 focus:outline-none"
              >
                {user.avatar_url ? (
                  <img src={user.avatar_url} alt="Avatar" className="w-10 h-10 rounded-full object-cover border-2 border-transparent hover:border-primary transition p-0.5" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center border-2 border-transparent hover:border-primary transition p-0.5">
                    <User size={20} />
                  </div>
                )}
              </button>
              
              {userMenuOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-2xl py-2 z-50 border border-gray-100 overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-100">
                    <p className="text-sm font-bold text-gray-800">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  
                  <div className="py-2">
                    <button
                      onClick={() => { handleNav("/profile"); setUserMenuOpen(false); }}
                      className="w-full text-left px-5 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 text-gray-700 transition"
                    >
                      <User size={16} className="text-gray-500" />
                      My Account
                    </button>
                    <button
                      onClick={() => { handleNav("/cart"); setUserMenuOpen(false); }}
                      className="w-full text-left px-5 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 text-gray-700 transition"
                    >
                      <Package size={16} className="text-gray-500" />
                      My Orders
                    </button>
                    
                    {user.role === "admin" && (
                      <button
                        onClick={() => { handleNav("/admin"); setUserMenuOpen(false); }}
                        className="w-full text-left px-5 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 text-gray-700 transition"
                      >
                        <Settings size={16} className="text-gray-500" />
                        Admin Dashboard
                      </button>
                    )}
                  </div>
                  
                  <div className="border-t border-gray-100 py-1" />
                  <button
                    onClick={() => { signOut(); setUserMenuOpen(false); navigate("/"); }}
                    className="w-full text-left px-5 py-2.5 text-sm hover:bg-red-50 flex items-center gap-3 text-red-500 transition font-medium"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button onClick={() => handleNav("/auth/login")} className="hidden sm:inline text-sm text-foreground/50 hover:text-primary transition-colors cursor-pointer">
                Log in
              </button>
              <button onClick={() => handleNav("/auth/signup")} className="hidden sm:inline-block bg-primary text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-primary/90 transition-colors">
                Sign Up
              </button>
            </>
          )}

          <button className="lg:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-white shadow-2xl z-50 p-6"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="Logo" className="w-10 h-10 rounded-full object-cover" />
                  <span className="text-xl font-bold text-primary">মধু প্রাঙ্গণ</span>
                </div>
                <button onClick={() => setMobileOpen(false)}><X size={24} /></button>
              </div>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNav(link.to)}
                    className="text-foreground hover:text-primary font-medium text-sm py-1 text-left"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              {/* Mobile Auth Section */}
              <div className="mt-6 pt-6 border-t space-y-3">
                {user ? (
                  <>
                    <div className="px-2 py-2">
                      <p className="text-sm font-semibold">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        handleNav("/profile");
                      }}
                      className="w-full text-left px-2 py-2 text-sm hover:text-primary"
                    >
                      My Profile
                    </button>
                    <button
                      onClick={() => {
                        handleNav("/orders");
                      }}
                      className="w-full text-left px-2 py-2 text-sm hover:text-primary"
                    >
                      My Orders
                    </button>
                    {user.role === "admin" && (
                      <button
                        onClick={() => {
                          handleNav("/admin");
                        }}
                        className="w-full text-left px-2 py-2 text-sm hover:text-primary"
                      >
                        Admin Dashboard
                      </button>
                    )}
                    <button
                      onClick={() => {
                        signOut();
                        setMobileOpen(false);
                        navigate("/");
                      }}
                      className="w-full text-left px-2 py-2 text-sm text-red-600 hover:text-red-700 flex items-center gap-2"
                    >
                      <LogOut size={16} />
                      Log Out
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleNav("/auth/login")}
                      className="w-full py-2 text-center text-primary font-semibold"
                    >
                      Log In
                    </button>
                    <button
                      onClick={() => handleNav("/auth/signup")}
                      className="w-full py-2 text-center bg-primary text-white font-semibold rounded-lg"
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
