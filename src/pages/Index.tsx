import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PromoBanners from "@/components/PromoBanners";
import FeaturedCategories from "@/components/FeaturedCategories";
import FeaturedProducts from "@/components/FeaturedProducts";
import CountdownBanner from "@/components/CountdownBanner";
import DealsOfDay from "@/components/DealsOfDay";
import WeeklySpecials from "@/components/WeeklySpecials";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <PromoBanners />
      <FeaturedCategories />
      <FeaturedProducts />
      <CountdownBanner />
      <DealsOfDay />
      <WeeklySpecials />
      <Testimonials />
      <Footer />
    </div>
  );
}
