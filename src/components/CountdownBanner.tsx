import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import countdownHoney from "@/assets/countdown-honey.jpg";

export default function CountdownBanner() {
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 12, minutes: 39, seconds: 43 });

  useEffect(() => {
    const target = Date.now() + (2 * 86400 + 12 * 3600 + 39 * 60 + 43) * 1000;
    const timer = setInterval(() => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="py-10" style={{ backgroundColor: "#FFF5E6" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-2xl overflow-hidden grid md:grid-cols-2 bg-[#FFF5E6]">
          {/* Left - Image */}
          <div className="h-72 md:h-[420px] relative">
            <img src={countdownHoney} alt="Honey combo" className="w-full h-full object-cover rounded-2xl" loading="lazy" />
          </div>

          {/* Right - Content */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <p className="text-primary font-semibold text-sm mb-3 tracking-wide">Today Hot Deals</p>
            <h3 className="text-foreground text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              Original Stock Honey<br />Combo Package
            </h3>
            <p className="text-muted-foreground text-sm mb-8 leading-relaxed max-w-md">
              In anim ipsum minim aliqua nulla euismod minim in id anim proident sint. Nulla voluptate minim voluptate Lorem magna. Amet ipsum labore euismod laboram amet minim qui mollit incididunt ea non pariatur.
            </p>
            <div className="flex gap-3 mb-8">
              {[
                { val: timeLeft.days, label: "Days" },
                { val: timeLeft.hours, label: "Hours" },
                { val: timeLeft.minutes, label: "Minutes" },
                { val: timeLeft.seconds, label: "Seconds" },
              ].map((t) => (
                <div key={t.label} className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center mb-1">
                    <span className="text-primary-foreground text-2xl font-bold">{pad(t.val)}</span>
                  </div>
                  <span className="text-muted-foreground text-xs">{t.label}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <Link to="/shop" className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity text-sm">
                Shop Now
              </Link>
              <Link to="/shop" className="text-foreground font-medium text-sm underline underline-offset-4 hover:text-primary transition-colors">
                Deal of The Day
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
