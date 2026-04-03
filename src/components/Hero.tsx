import { Link } from "react-router-dom";
import heroHoneyBag from "@/assets/hero-honey-bag.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #e8fce8 0%, #f0fff0 50%, #fffde8 100%)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <div>
          <p className="text-primary font-medium text-sm mb-3">
            Fresh 100% pure honey
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-foreground leading-[1.1] mb-5">
            Fresh & Healthy
            <br />
            Pure Honey
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-sm">
            Pure, natural honey from the Sundarbans forest. Delivered fresh to your doorstep for your better health and wellness.
          </p>
          <Link
            to="/shop"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold text-sm rounded-full hover:opacity-90 transition-opacity"
          >
            Shop Now
          </Link>
        </div>

        {/* Right - hero image */}
        <div className="flex justify-center items-center">
          <img
            src={heroHoneyBag}
            alt="Bag full of premium honey products"
            className="w-full max-w-md relative z-10"
            width={800}
            height={800}
          />
        </div>
      </div>
    </section>
  );
}
