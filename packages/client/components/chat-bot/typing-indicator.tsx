import { cn } from '@/lib/utils';

function PulsingDot({ className }: { className: string }) {
  return (
    <div
      className={cn('size-2 animate-pulse rounded-full bg-gray-800', className)}
    />
  );
}

export function TypingIndicator({ show }: { show: boolean }) {
  return (
    show && (
      <div className="flex gap-1 self-start rounded-xl bg-gray-200 px-3 py-3">
        <PulsingDot className="delay-0" />
        <PulsingDot className="delay-200" />
        <PulsingDot className="delay-400" />
      </div>
    )
  );
}
