import { Link } from "react-router-dom";
import bannerWildflower from "@/assets/banner-wildflower.jpg";
import bannerOrganic from "@/assets/banner-organic.jpg";
import bannerGiftpack from "@/assets/banner-giftpack.jpg";

const banners = [
  { title: "WILDFLOWER HONEY", image: bannerWildflower },
  { title: "PURE ORGANIC", image: bannerOrganic },
  { title: "GIFT PACKS", image: bannerGiftpack },
];

export default function PromoBanners() {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        {banners.map((b) => (
          <div key={b.title} className="relative rounded-xl overflow-hidden h-[200px] group cursor-pointer">
            <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-5">
              <h3 className="text-white font-bold text-lg mb-2">{b.title}</h3>
              <Link to="/shop" className="inline-block bg-primary text-white text-xs font-semibold px-4 py-1.5 rounded-full w-fit hover:opacity-90 transition-opacity">
                Shop Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
