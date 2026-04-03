import honeyJar1 from "@/assets/honey-jar-1.png";
import honeyMustard from "@/assets/honey-mustard.png";
import honeyLitchi from "@/assets/honey-litchi.png";
import honeyBlackseed from "@/assets/honey-blackseed.png";
import honeyMultiflora from "@/assets/honey-multiflora.png";
import honeyTurmeric from "@/assets/honey-turmeric.png";
import honeyForest from "@/assets/honey-forest.png";
import giftPack from "@/assets/gift-pack.png";

export interface Product {
  id: number;
  name: string;
  nameBn: string;
  price: number;
  originalPrice: number;
  weight: string;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  discount: number;
  description: string;
}

export const products: Product[] = [
  { id: 1, name: "Sundarban Wildflower Honey", nameBn: "সুন্দরবন ওয়াইল্ডফ্লাওয়ার মধু", price: 760, originalPrice: 1520, weight: "500g", rating: 4.8, reviews: 124, category: "Wildflower", image: honeyJar1, discount: 50, description: "Pure wildflower honey from deep Sundarbans forest." },
  { id: 2, name: "Mustard Flower Honey", nameBn: "সরিষা ফুলের মধু", price: 660, originalPrice: 1320, weight: "500g", rating: 4.7, reviews: 98, category: "Mustard", image: honeyMustard, discount: 50, description: "Golden mustard honey with rich, sweet flavor." },
  { id: 3, name: "Litchi Flower Honey", nameBn: "লিচু ফুলের মধু", price: 560, originalPrice: 1120, weight: "500g", rating: 4.9, reviews: 156, category: "Litchi", image: honeyLitchi, discount: 50, description: "Delicate litchi blossom honey, light and aromatic." },
  { id: 4, name: "Black Seed Honey", nameBn: "কালোজিরা মধু", price: 560, originalPrice: 1120, weight: "500g", rating: 4.8, reviews: 210, category: "BlackSeed", image: honeyBlackseed, discount: 50, description: "Powerful black seed honey with medicinal properties." },
  { id: 5, name: "Multiflora Honey", nameBn: "মাল্টিফ্লোরা মধু", price: 660, originalPrice: 880, weight: "500g", rating: 4.6, reviews: 67, category: "Multiflora", image: honeyMultiflora, discount: 25, description: "A blend of multiple flower nectars." },
  { id: 6, name: "Turmeric Honey", nameBn: "হলুদ মধু", price: 580, originalPrice: 830, weight: "500g", rating: 4.7, reviews: 89, category: "Special", image: honeyTurmeric, discount: 30, description: "Honey infused with natural turmeric — immunity booster." },
  { id: 7, name: "Forest Raw Honey", nameBn: "ফরেস্ট রিপাবলিক মধু", price: 700, originalPrice: 1000, weight: "500g", rating: 4.9, reviews: 178, category: "Forest", image: honeyForest, discount: 30, description: "Unprocessed raw honey straight from forest hives." },
  { id: 8, name: "Premium Gift Pack", nameBn: "প্রিমিয়াম গিফট প্যাক", price: 1200, originalPrice: 2400, weight: "3×250g", rating: 4.9, reviews: 45, category: "GiftPack", image: giftPack, discount: 50, description: "3 premium honey varieties in a beautiful gift box." },
];

export const categories = [
  { name: "Wildflower", nameBn: "ওয়াইল্ডফ্লাওয়ার", emoji: "🌸", count: 52 },
  { name: "Mustard", nameBn: "সরিষা", emoji: "🌻", count: 48 },
  { name: "Litchi", nameBn: "লিচু", emoji: "🌺", count: 12 },
  { name: "BlackSeed", nameBn: "কালোজিরা", emoji: "🖤", count: 62 },
  { name: "Forest", nameBn: "ফরেস্ট", emoji: "🌿", count: 25 },
  { name: "Multiflora", nameBn: "মাল্টিফ্লোরা", emoji: "💛", count: 8 },
  { name: "GiftPack", nameBn: "গিফট প্যাক", emoji: "🎁", count: 20 },
];
