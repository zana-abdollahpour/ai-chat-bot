import { useQuery } from '@tanstack/react-query';

import { apiClient } from '@/lib/api-client';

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

const getReviews = async (productId: number) => {
  return await apiClient
    .get(`/api/products/${productId}/reviews`)
    .json<GetReviewsResponse>();
};

export function useReviewsList(productId: number) {
  return useQuery<GetReviewsResponse>({
    queryKey: ['reviews', productId],
    queryFn: () => getReviews(productId),
  });
}
