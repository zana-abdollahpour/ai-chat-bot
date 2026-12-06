import { useEffect, useState } from 'react';

import { apiClient } from '@/lib/api-client';
import { Skeleton } from '@/components/ui/skeleton';

import { StarRating } from './star-rating';

interface GetReviewsResponse {
  summary: string | null;
  reviews: Review[];
}

interface Review {
  id: number;
  author: string;
  content: string;
  rating: number;
  createdAt: string;
}

interface ReviewListProps {
  productId: number;
}

export function ReviewList({ productId }: ReviewListProps) {
  const [reviewsData, setReviewsData] = useState<GetReviewsResponse>();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getReviews = async () => {
      try {
        setIsLoading(true);

        const response = await apiClient
          .get(`/api/products/${productId}/reviews`)
          .json<GetReviewsResponse>();

        setReviewsData(response);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    getReviews();
  }, [productId]);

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

  return (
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
  );
}
