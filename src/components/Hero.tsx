import Image from "next/image";
import { business, fill, whatsappLink } from "@/config/business";
import { Photo } from "./Photo";
import { ScissorsIcon } from "./icons";


export function Hero() {
  const { hero } = business;
  return (
    <section id="top" className="overflow-hidden bg-gradient-to-b from-greige via-greige-light to-white px-6 pb-14 md:pb-20">
      <div className="mx-auto max-w-[1240px] pt-4 text-center md:pt-6">
        <h1 className="mx-auto max-w-[700px] text-[clamp(38px,5vw,72px)] leading-[1.06] tracking-[-0.01em] text-ink">
          {hero.heading}
        </h1>
        <p className="mx-auto mt-4 max-w-[560px] text-base font-light leading-relaxed text-ink-soft md:text-[17px]">
          {fill(hero.subheading)}
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-block rounded-full bg-ink px-10 py-4 text-base text-white transition hover:bg-[#2c3a52]"
        >
          Book Appointment
        </a>

        <div className="mt-8 flex items-start justify-around gap-4 px-0 md:-mt-16 md:justify-between md:px-4">
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex" aria-hidden="true">
              {hero.avatars.map((src, i) => (
                <span
                  key={src}
                  className={`relative h-11 w-11 overflow-hidden rounded-full border-[3px] border-greige-light bg-sand ${i ? "-ml-3" : ""}`}
                >
                  <Image src={src} alt="" fill sizes="44px" className="object-cover" />
                </span>
              ))}
            </div>
            <a href="#reviews" className="text-[15px] underline underline-offset-4">
              {business.rating}★ · {business.reviewCount}+ reviews
            </a>
          </div>
          <div className="flex max-w-[170px] flex-col items-center gap-2.5">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream">
              <ScissorsIcon size={26} />
            </span>
            <span className="text-[15px] leading-normal">{hero.badge}</span>
          </div>
        </div>

        {/* Photo trio: slanted side cards (vertical edges, sloped top/bottom),
            tilted centre card, right card overlapping the centre. */}
        <div className="mt-6 flex items-center justify-center md:mt-2">
          <Photo
            src={hero.images.left}
            alt="Styling close-up"
            sizes="260px"
            className="relative z-0 mr-2 hidden aspect-[1.13/1] w-[clamp(180px,19vw,270px)] rounded-[32px] [transform:translateY(2.5rem)_skewY(14deg)] md:block"
            innerClassName="[transform:skewY(-14deg)_scale(1.3)]"
          />
          <Photo
            src={hero.images.center}
            alt={`Client at ${business.name}`}
            priority
            sizes="(max-width: 768px) 85vw, 400px"
            className="relative z-10 aspect-[1/1.05] w-[min(380px,85vw)] -rotate-[8deg] rounded-[36px] shadow-[0_30px_60px_rgba(31,42,60,0.14)] md:w-[clamp(280px,28vw,400px)]"
          />
          <Photo
            src={hero.images.right}
            alt={`Inside ${business.name}`}
            sizes="260px"
            className="relative z-20 -ml-10 hidden aspect-[1.13/1] w-[clamp(180px,19vw,270px)] rounded-[32px] border-[5px] border-white [transform:translateY(-1.5rem)_skewY(-14deg)] md:block"
            innerClassName="[transform:skewY(14deg)_scale(1.3)]"
          />
        </div>
      </div>
    </section>
  );
}
