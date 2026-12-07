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
  const {
    data: reviewsData,
    isLoading: areReviewsLoading,
    error: reviewsError,
  } = useReviewsList(productId);

  const {
    mutate: handleSummarize,
    data: newSummary,
    isPending: isGenerating,
    error: generatingError,
  } = useGenerateSummary(productId);

  const currentSummary = reviewsData?.summary || newSummary;

  if (areReviewsLoading) {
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

  if (reviewsError) {
    return <ErrorIndicator error={reviewsError.message} />;
  }

  if (reviewsData?.reviews.length === 0) {
    return <p>No reviews for this product yet...</p>;
  }

  return (
    <div>
      <div className="mb-5">
        {currentSummary ? (
          <p>{currentSummary}</p>
        ) : (
          <div>
            <Button disabled={isGenerating} onClick={() => handleSummarize()}>
              <WandSparkles /> Summarize
            </Button>

            {isGenerating && (
              <div className="py-3">
                <ReviewSkeleton />
              </div>
            )}

            {generatingError && (
              <ErrorIndicator error={generatingError.message} />
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5">
        {reviewsData?.reviews.map((review) => (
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
