import { Skeleton } from '@/components/ui/skeleton';

export function ReviewSkeleton() {
  return (
    <>
      <Skeleton className="me-auto h-5 w-20" />
      <Skeleton className="me-auto h-7 w-40" />
      <Skeleton className="mx-auto h-36 w-full" />
    </>
  );
}
