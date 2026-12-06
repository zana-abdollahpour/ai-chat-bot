import { useEffect, useState } from 'react';

import { apiClient } from '@/lib/api-client';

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

  useEffect(() => {
    const getReviews = async () => {
      const response = await apiClient
        .get(`/api/products/${productId}/reviews`)
        .json<GetReviewsResponse>();

      setReviewsData(response);
    };

    getReviews();
  }, []);

  return (
    <div className="flex flex-col gap-5">
      {reviewsData?.reviews.map((review) => (
        <div key={review.id}>
          <div className="font-semibold">{review.author}</div>
          <div>
            <StarRating value={review.rating} />
          </div>
          <p className="py-2">{review.content}</p>
        </div>
      ))}
    </div>
  );
}
