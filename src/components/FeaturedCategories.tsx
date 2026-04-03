import { Link } from "react-router-dom";
import catWildflower from "@/assets/cat-wildflower.jpg";
import catMustard from "@/assets/cat-mustard.jpg";
import catForest from "@/assets/cat-forest.jpg";
import catBlackseed from "@/assets/cat-blackseed.jpg";
import catLitchi from "@/assets/cat-litchi.jpg";
import catHoney from "@/assets/cat-honey.jpg";

const categories = [
  { name: "Wildflower", icon: "🌸", image: catWildflower },
  { name: "Mustard", icon: "🌻", image: catMustard },
  { name: "Forest", icon: "🌿", image: catForest },
  { name: "Black Seed", icon: "🖤", image: catBlackseed },
  { name: "Litchi", icon: "🍈", image: catLitchi },
  { name: "Honey", icon: "🍯", image: catHoney },
];

export default function FeaturedCategories() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-foreground mb-8">Product Categories</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {categories.map((cat) => (
            <Link key={cat.name} to={`/shop?cat=${cat.name}`} className="flex flex-col items-center gap-2 group">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary group-hover:scale-110 transition-all">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" loading="lazy" width={96} height={96} />
              </div>
              <span className="text-sm font-medium text-foreground/70 group-hover:text-primary transition-colors">{cat.icon} {cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
