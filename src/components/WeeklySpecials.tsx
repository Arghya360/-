import { Truck, Leaf, Tag, Headphones } from "lucide-react";

const features = [
  { icon: Truck, title: "Free Shipping", desc: "Free on orders over ৳999" },
  { icon: Leaf, title: "100% Organic", desc: "Healthy & Fresh Honey" },
  { icon: Tag, title: "Great Deals", desc: "At lowest price" },
  { icon: Headphones, title: "24/7 Support", desc: "We're always here" },
];

export default function WeeklySpecials() {
  return (
    <section className="py-10 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <f.icon size={18} className="text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">{f.title}</h4>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
