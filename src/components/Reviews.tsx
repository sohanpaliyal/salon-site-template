import { business } from "@/config/business";

export function Reviews() {
  const review = business.reviews[0];
  return (
    <section id="reviews" className="bg-ink px-6 py-20 text-white md:py-24">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-14 md:flex-row">
        <div className="flex shrink-0 flex-col items-center gap-3.5 text-center md:w-[280px]">
          <span className="font-display text-8xl leading-none">{business.rating}</span>
          <span className="text-[26px] tracking-[4px] text-gold" aria-label={`${business.rating} out of 5 stars`}>
            ★★★★★
          </span>
          <a href={business.googleReviewsUrl} target="_blank" rel="noopener" className="text-base font-light text-[#d4d8e0] underline-offset-4 hover:underline">
            from {business.reviewCount}+ Google reviews
          </a>
        </div>

        <div className="min-w-0 flex-1">
          {review ? (
            <figure>
              <svg aria-hidden="true" width="48" height="40" viewBox="0 0 48 40" fill="#e9c9a8">
                <path d="M0 40V22C0 10 6 2 18 0l2 5c-6 2-9 6-9 12h9v23zm28 0V22c0-12 6-20 18-22l2 5c-6 2-9 6-9 12h9v23z" />
              </svg>
              <blockquote className="mb-6 mt-5 font-display text-[clamp(22px,2.4vw,30px)] leading-snug">
                {review.quote}
              </blockquote>
              <figcaption className="text-[15px] text-[#d4d8e0]">{review.author} · Google review</figcaption>
            </figure>
          ) : (
            <div>
              <p className="font-display text-[clamp(26px,3vw,38px)] leading-snug">
                Loved by {business.reviewCount}+ clients in {business.city}.
              </p>
              <a href={business.googleReviewsUrl} target="_blank" rel="noopener" className="mt-6 inline-block rounded-full border border-white/40 px-7 py-3.5 text-[15px] hover:bg-white/10">
                Read our Google reviews
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
