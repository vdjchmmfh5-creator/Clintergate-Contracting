// This hook is deprecated — reviews are now loaded via tRPC (trpc.reviews.listApproved)
// Kept as a stub to avoid breaking any remaining imports.

export interface Review {
  id: string;
  name: string;
  location: string | null;
  text: string;
  stars: number;
  created_at: string;
}

export function useReviews() {
  return {
    reviews: [] as Review[],
    addReview: async () => {},
    loading: false,
  };
}
