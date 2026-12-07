import { WandSparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ErrorIndicator } from '@/components/common/error-indicator';

import { StarRating } from './star-rating';
import { ReviewSkeleton } from './review-skeleton';
import { useReviewsList } from './use-reviews-list';
import { useGenerateSummary } from './use-generate-summary';

interface ReviewListProps {
  productId: number;
}

export function ReviewList({ productId }: ReviewListProps) {
  const reviewsQuery = useReviewsList(productId);
  const summaryMutation = useGenerateSummary(productId);

  const currentSummary = reviewsQuery.data?.summary || summaryMutation.data;

  if (reviewsQuery.isLoading) {
    return (
      <div className="flex flex-col gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="mx-auto flex w-full max-w-4xl flex-col gap-2">
            <ReviewSkeleton />
          </div>
        ))}
      </div>
    );
  }

  if (reviewsQuery.error) {
    return <ErrorIndicator error={reviewsQuery.error.message} />;
  }

  if (reviewsQuery.data?.reviews.length === 0) {
    return <p>No reviews for this product yet...</p>;
  }

  return (
    <div>
      <div className="mb-5">
        {currentSummary ? (
          <p>{currentSummary}</p>
        ) : (
          <div>
            <Button
              disabled={summaryMutation.isPending}
              onClick={() => summaryMutation.mutate()}
            >
              <WandSparkles /> Summarize
            </Button>

            {summaryMutation.isPending && (
              <div className="py-3">
                <ReviewSkeleton />
              </div>
            )}

            {summaryMutation.error && (
              <ErrorIndicator error={summaryMutation.error.message} />
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5">
        {reviewsQuery.data?.reviews.map((review) => (
          <div key={review.id}>
            <div className="font-semibold">{review.author}</div>
            <div>
              <StarRating value={review.rating} />
            </div>
            <p className="mx-auto max-w-4xl py-2">{review.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
