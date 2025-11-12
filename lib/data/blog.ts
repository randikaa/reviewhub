export type BlogPost = {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  author: string
  date: string
  category: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "best-tech-gifts-2025",
    title: "The Best Tech Gifts for 2025",
    excerpt: "Our curated list of the top technology gifts that tech enthusiasts will love this year.",
    content:
      "This year's tech gifts range from affordable gadgets to premium devices. Whether you're shopping for a tech enthusiast or someone just getting started, we've got recommendations for every budget.",
    image: "/best-tech-gifts-2025.jpg",
    author: "Sarah Chen",
    date: "2025-11-01",
    category: "tech",
  },
  {
    id: 2,
    slug: "fitness-tracker-comparison",
    title: "Fitness Tracker Showdown: Which One is Right for You?",
    excerpt: "We compare the top fitness trackers to help you find the perfect match for your health goals.",
    content:
      "Choosing the right fitness tracker depends on your needs, budget, and lifestyle. In this guide, we break down the pros and cons of each major fitness tracker on the market.",
    image: "/fitness-tracker-comparison.jpg",
    author: "Mike Johnson",
    date: "2025-10-28",
    category: "health",
  },
  {
    id: 3,
    slug: "sustainable-fashion-guide",
    title: "Your Guide to Sustainable Fashion in 2025",
    excerpt: "Learn how to build an eco-friendly wardrobe without breaking the bank.",
    content:
      "Sustainable fashion doesn't have to be expensive or boring. In this guide, we share practical tips for shopping responsibly and building a wardrobe you'll love.",
    image: "/sustainable-fashion-guide.jpg",
    author: "Emma Wilson",
    date: "2025-10-22",
    category: "fashion",
  },
]
