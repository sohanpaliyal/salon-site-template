import { business } from "@/config/business";
import { Photo } from "./Photo";

export function Services() {
  return (
    <section id="services" className="px-6 py-20 text-center md:py-24">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="text-[clamp(40px,5vw,72px)] leading-tight">Our Most Loved</h2>
        <p className="mb-14 mt-4 text-lg font-light text-ink-soft">
          Premium products, expert hands and a calm, hygienic space.
        </p>
        <div className="grid gap-7 text-left sm:grid-cols-2 lg:grid-cols-4">
          {business.services.map((s) => (
            <article key={s.title} className="group flex flex-col gap-3.5">
              <Photo
                src={s.image}
                alt={s.title}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="aspect-[3/4] w-full rounded-md transition-transform duration-500 group-hover:-translate-y-1"
              />
              <h3 className="text-[28px] leading-tight">{s.title}</h3>
              <p className="text-[15px] font-light leading-relaxed text-ink-soft">{s.description}</p>
              {s.price && <span className="text-base">{s.price}</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
