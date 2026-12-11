import { business } from "@/config/business";
import { Photo } from "./Photo";
import { SparkIcon } from "./icons";

export function Experience() {
  const { experience } = business;
  return (
    <section className="px-6 py-20 md:py-24">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-12 md:flex-row md:gap-16">
        <Photo
          src={experience.image}
          alt="Stylist at work"
          sizes="(max-width: 768px) 100vw, 480px"
          className="aspect-[4/5] w-full max-w-[480px] shrink-0 rounded-[50%/42%]"
        />
        <div className="w-full min-w-0">
          <h2 className="mb-7 text-[clamp(34px,4vw,54px)] leading-tight">{experience.heading}</h2>
          <ul>
            {experience.points.map((p) => (
              <li key={p} className="flex items-center gap-4 border-b border-greige py-[18px] text-[17px] font-light">
                <SparkIcon size={18} className="shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
