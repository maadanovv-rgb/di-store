export type Product = {
  id: string;
  brand: string;
  title: string;
  price: number;
  rating: number; // 0..5
  reviews: number;
  category: "makeup" | "skincare" | "fragrance" | "hair" | "bath-body" | "tools";
  badge?: "NEW" | "BESTSELLER" | "SALE";
  image: string
};

export const PRODUCTS: Product[] = [
  { id: "p1", brand: "Rare Beauty", title: "Soft Pinch Liquid Blush", price: 1500, rating: 4.8, reviews: 11234, category: "makeup", badge: "BESTSELLER", image: "/products/Soft-Pinch-Liquid-Blush.webp"},
  { id: "p2", brand: "Fenty Beauty", title: "Gloss Bomb Lip Luminizer", price: 2500, rating: 4.7, reviews: 8932, category: "makeup", image: "/products/gloss_bomb_lip_luminizer.webp" },
  { id: "p3", brand: "The Ordinary", title: "Niacinamide 10% + Zinc 1%", price: 3000, rating: 4.6, reviews: 24510, category: "skincare", badge: "SALE", image: "/products/niacinamide.webp" },
  { id: "p4", brand: "Dior", title: "Diorshow Mascara", price: 1800, rating: 4.4, reviews: 6021, category: "makeup", badge: "NEW", image: "/products/diorshow_mascara.webp" },
  { id: "p5", brand: "Sol de Janeiro", title: "Cheirosa Body Mist", price: 2600, rating: 4.7, reviews: 15880, category: "fragrance", badge: "BESTSELLER", image: '/products/cheirosa_body_mist.webp' },
  { id: "p6", brand: "Kérastase", title: "Nutritive Shampoo", price: 3800, rating: 4.4, reviews: 2140, category: "hair", image: "/products/nutritive_shampoo.webp" },
  { id: "p7", brand: "Sephora Collection", title: "Pro Brush #56", price: 2200, rating: 4.3, reviews: 980, category: "tools", image: "/products/pro_brush.webp" },
  { id: "p8", brand: "Paula’s Choice", title: "SPF 50 Daily Moisturizer", price: 3500, rating: 4.6, reviews: 5210, category: "skincare", image: "/products/spf_daily_moisturizer.webp" },
  { id: "p9", brand: "Ouai", title: "Scalp & Body Scrub", price: 320, rating: 4.7, reviews: 1780, category: "bath-body", image: "/products/scalp_body_scrub.webp" },
  { id: "p10", brand: "YSL", title: "Libre Eau de Parfum", price: 2580, rating: 4.7, reviews: 7311, category: "fragrance", image: "/products/libre_eau_de_parfum.webp" },
];
