export type Product = {
  id: number
  name: string
  category: string
  price: string
  rating: number
  image: string
  description: string
  pros: string[]
  cons: string[]
  affiliateLink: string
}

export const products: Product[] = [
  {
    id: 1,
    name: "Apple Watch Series 9",
    category: "tech",
    price: "$399",
    rating: 4.8,
    image: "/apple-watch-series-9.jpg",
    description:
      "The Apple Watch Series 9 offers advanced health tracking and seamless iOS integration with always-on display.",
    pros: ["Brilliant display", "Accurate fitness tracking", "Fast processor", "Excellent design"],
    cons: ["Expensive", "Short battery life", "Requires iPhone"],
    affiliateLink: "https://apple.com/apple-watch",
  },
  {
    id: 2,
    name: "Sony WH-1000XM5 Headphones",
    category: "tech",
    price: "$399",
    rating: 4.7,
    image: "/sony-wh-1000xm5-headphones.png",
    description: "Premium noise-canceling headphones with exceptional sound quality and 30-hour battery life.",
    pros: ["Best-in-class noise cancellation", "30-hour battery", "Premium sound", "Comfortable fit"],
    cons: ["Expensive", "Heavy", "Complex controls"],
    affiliateLink: "https://sony.com/headphones",
  },
  {
    id: 3,
    name: "Fitbit Charge 6",
    category: "health",
    price: "$159",
    rating: 4.5,
    image: "/fitbit-charge-6.jpg",
    description: "A budget-friendly fitness tracker with reliable health monitoring and long battery life.",
    pros: ["Affordable", "Long battery life", "Reliable tracking", "Simple interface"],
    cons: ["Basic display", "Limited customization", "No GPS"],
    affiliateLink: "https://fitbit.com/charge6",
  },
  {
    id: 4,
    name: "Nike Air Max 270",
    category: "fashion",
    price: "$130",
    rating: 4.6,
    image: "/nike-air-max-270.png",
    description: "Iconic cushioned sneakers combining style with comfort for everyday wear.",
    pros: ["Stylish design", "Very comfortable", "Durable", "Good for all-day wear"],
    cons: ["Can run small", "Heavier than other shoes", "Expensive"],
    affiliateLink: "https://nike.com/air-max-270",
  },
  {
    id: 5,
    name: "Dyson V15 Vacuum",
    category: "home",
    price: "$749",
    rating: 4.7,
    image: "/dyson-v15-cordless-vacuum.jpg",
    description: "Powerful cordless vacuum with laser detection and real-time air quality monitoring.",
    pros: ["Powerful suction", "Laser detection", "Long runtime", "Smart features"],
    cons: ["Very expensive", "Heavy", "Overkill for small homes"],
    affiliateLink: "https://dyson.com/v15",
  },
  {
    id: 6,
    name: "Apple AirPods Pro",
    category: "tech",
    price: "$249",
    rating: 4.6,
    image: "/apple-airpods-pro.png",
    description: "Premium wireless earbuds with active noise cancellation and spatial audio.",
    pros: ["Excellent ANC", "Spatial audio", "Seamless integration", "Portable charging case"],
    cons: ["Expensive", "No right-click in bud", "Need Apple device"],
    affiliateLink: "https://apple.com/airpods-pro",
  },
]

export const categories = [
  { slug: "tech", name: "Technology", icon: "Zap" },
  { slug: "health", name: "Health & Fitness", icon: "Heart" },
  { slug: "fashion", name: "Fashion", icon: "ShoppingBag" },
  { slug: "home", name: "Home & Garden", icon: "Home" },
  { slug: "finance", name: "Finance", icon: "DollarSign" },
]
