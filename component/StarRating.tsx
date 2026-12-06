export default function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-yellow-400">
        {"★".repeat(Math.round(rating))}
        <span className="text-gray-300">{"★".repeat(5 - Math.round(rating))}</span>
      </span>
      <span className="text-xs text-gray-600">{rating.toFixed(1)}/5</span>
    </div>
  );
}