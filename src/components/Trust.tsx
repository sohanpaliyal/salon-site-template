import { business } from "@/config/business";
import { AwardIcon, ClockIcon, HeartIcon, ShieldIcon, StarIcon } from "./icons";

const items = [
  { label: "Certified stylists", Icon: AwardIcon },
  { label: "Sterilised tools", Icon: ShieldIcon },
  { label: "Premium brands", Icon: StarIcon },
  { label: "On-time appointments", Icon: ClockIcon },
  { label: "Personal care", Icon: HeartIcon },
];

export function Trust() {
  return (
    <section id="about" className="bg-cream px-6 py-20 md:py-24">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="mx-auto max-w-[900px] text-center text-[clamp(28px,3.4vw,46px)] leading-snug">
          {business.trustStatement}
        </h2>
        <ul className="mt-12 flex flex-wrap justify-center gap-6">
          {items.map(({ label, Icon }) => (
            <li key={label} className="flex w-[140px] flex-col items-center gap-3 text-center">
              <span className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(31,42,60,0.07)]">
                <Icon size={30} />
              </span>
              <span className="text-sm">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
