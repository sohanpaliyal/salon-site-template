import { business } from "@/config/business";

export function Footer() {
  return (
    <footer className="bg-ink px-6 py-9 text-sm text-[#d4d8e0]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4">
        <span className="font-display text-2xl text-white">
          {business.name}
          {business.nameSuffix && <span className="text-base">{business.nameSuffix}</span>}
        </span>
        <div className="flex flex-wrap gap-6">
          {business.instagram && (
            <a href={business.instagram} target="_blank" rel="noopener" className="hover:text-white">
              Instagram
            </a>
          )}
          <a href={business.googleReviewsUrl} target="_blank" rel="noopener" className="hover:text-white">
            Google reviews
          </a>
          <span>
            © {new Date().getFullYear()} {business.name} · {business.city}
          </span>
        </div>
      </div>
    </footer>
  );
}
