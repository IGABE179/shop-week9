// Shows a product's reviews. `crash` exists only to test the error boundary:
// it throws while rendering, like a real bug (e.g. calling a method on undefined) would.
function ReviewsWidget({ reviews = [], crash = false }) {
  if (crash) throw new Error("boom")

  return (
    <div>
      <h3 className="h-5 text-sm font-semibold text-slate-800">Reviews</h3>
      {reviews.length === 0 ? (
        <p className="h-5 text-sm text-slate-500">No reviews yet.</p>
      ) : (
        <ul className="mt-1 space-y-1">
          {reviews.slice(0, 3).map((review, i) => (
            <li key={i} className="h-5 truncate text-sm text-slate-600">
              <span className="text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </span>{" "}
              {review.comment} <span className="text-slate-400">· {review.reviewerName}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ReviewsWidget
