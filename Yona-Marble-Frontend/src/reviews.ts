import snapshot from "./reviews.json";

// Google reviews of the business. The page shows the saved copy at once (src/reviews.json), then swaps
// in the current list from the reviews feed. Only reviews written in Hebrew, 4 stars and up, are shown,
// and Google's machine translation is cut off.
export type Review = { id: string; name: string; photo: string; stars: number; date: string; text: string };
export type ReviewsData = { rating: number; count: number; reviews: Review[] };

const FEED = "https://api.featurable.com/v1/widgets/c457628c-37e9-4b4b-afdc-b4f7c747184e";
export const GOOGLE_REVIEWS_URL = "https://search.google.com/local/reviews?placeid=ChIJiYWVt9q0AhURH06WRUCeFvw";

export const savedReviews = snapshot as ReviewsData;

const clean = (comment = "") => {
  let text = comment;
  if (text.includes("(Original)")) text = text.split("(Original)")[1];
  text = text.split("(Translated by Google)")[0];
  return text.replace(/\s+/g, " ").replace(/^[\s\u200b"]+|[\s\u200b"]+$/g, "");
};

const isHebrew = (text: string) => {
  const letters = text.match(/[A-Za-z\u0590-\u05FF]/g) ?? [];
  const hebrew = letters.filter((c) => c >= "\u0590" && c <= "\u05FF").length;
  return letters.length > 0 && hebrew / letters.length > 0.8;
};

type FeedReview = {
  reviewId: string;
  reviewer?: { displayName?: string; profilePhotoUrl?: string };
  starRating?: number;
  comment?: string;
  createTime?: string;
};

export const loadReviews = async (signal: AbortSignal): Promise<ReviewsData | null> => {
  const res = await fetch(FEED, { signal });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data?.success || !Array.isArray(data.reviews)) return null;
  const hidden = new Set<string>(data.hiddenReviews ?? []);
  const reviews: Review[] = (data.reviews as FeedReview[])
    .filter((r) => !hidden.has(r.reviewId) && (r.starRating ?? 0) >= 4)
    .map((r) => ({
      id: r.reviewId.slice(0, 16),
      name: r.reviewer?.displayName ?? "",
      photo: r.reviewer?.profilePhotoUrl ?? "",
      stars: r.starRating ?? 5,
      date: (r.createTime ?? "").slice(0, 10),
      text: clean(r.comment),
    }))
    .filter((r) => r.text.length >= 40 && isHebrew(r.text));
  if (reviews.length < 4) return null;
  return { rating: Math.round(data.averageRating * 10) / 10, count: data.totalReviewCount, reviews };
};
