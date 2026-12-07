import { useMutation, useQueryClient } from '@tanstack/react-query';
import ky from 'ky';

interface GenerateSummaryResponse {
  summary: string | null;
}

const handleSummarize = async (productId: number) => {
  const res = await ky
    .post(`/api/products/${productId}/reviews/summarize`)
    .json<GenerateSummaryResponse>();

  return res.summary;
};

export function useGenerateSummary(productId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => handleSummarize(productId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['reviews', productId],
      });
    },
  });
}
