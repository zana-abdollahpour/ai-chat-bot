import { WandSparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorIndicator } from '@/components/common/error-indicator';

import { StarRating } from './star-rating';
import { useReviewsList } from './use-reviews-list';

interface ReviewListProps {
  productId: number;
}

export function ReviewList({ productId }: ReviewListProps) {
  const { data: reviewsData, isLoading, error } = useReviewsList(productId);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="mx-auto flex w-full max-w-4xl flex-col gap-2">
            <Skeleton className="me-auto h-5 w-20" />
            <Skeleton className="me-auto h-7 w-40" />
            <Skeleton className="mx-auto h-36 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorIndicator error={error.message} />;
  }

  if (reviewsData?.reviews.length === 0) {
    return <p>No reviews for this product yet...</p>;
  }

  return (
    <div>
      <div className="mb-5">
        {reviewsData?.summary ? (
          <p>{reviewsData.summary}</p>
        ) : (
          <Button>
            <WandSparkles /> Summarize
          </Button>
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
