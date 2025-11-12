import { Star } from "lucide-react"

interface RatingStarsProps {
  rating: number
  size?: number
}

export function RatingStars({ rating, size = 16 }: RatingStarsProps) {
  const stars = Array.from({ length: 5 }, (_, i) => ({
    index: i,
    filled: i < Math.floor(rating),
    partial: i === Math.floor(rating) && rating % 1 !== 0,
  }))

  return (
    <div className="flex gap-1">
      {stars.map((star) => (
        <div key={star.index} className="relative inline-block">
          <Star size={size} className="text-gray-300 fill-gray-300" />
          <div
            className="absolute top-0 left-0 overflow-hidden"
            style={{
              width: star.filled ? "100%" : star.partial ? "50%" : "0%",
            }}
          >
            <Star size={size} className="text-yellow-400 fill-yellow-400" />
          </div>
        </div>
      ))}
      <span className="ml-2 text-sm font-semibold">{rating}</span>
    </div>
  )
}
