export function ErrorIndicator({ error }: { error: string }) {
  return error.trim() && <p className="text-red-500">{error}</p>;
}
