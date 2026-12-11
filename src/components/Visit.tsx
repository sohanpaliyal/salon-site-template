import { business, telLink, whatsappLink } from "@/config/business";
import { ChatIcon } from "./icons";

export function Visit() {
  const mapQuery = encodeURIComponent(`${business.address}, ${business.city} ${business.postalCode}`);
  return (
    <section id="visit" className="bg-gradient-to-b from-white to-greige-light px-6 py-20 md:py-24">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 lg:flex-row">
        <div className="min-w-0 flex-1">
          <h2 className="mb-5 text-[clamp(36px,4.4vw,60px)] leading-tight">Book your visit</h2>
          <p className="mb-8 text-lg font-light leading-relaxed text-ink-soft">
            Message us on WhatsApp and we&apos;ll confirm your slot within minutes.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href={whatsappLink()} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-[18px] text-base text-white transition hover:bg-[#2c3a52]">
              <ChatIcon size={20} />
              Book on WhatsApp
            </a>
            <a href={telLink()} className="inline-flex items-center rounded-full border-[1.5px] border-ink px-8 py-[18px] text-base transition hover:bg-white">
              Call {business.phone}
            </a>
          </div>

          <dl className="mt-11 grid grid-cols-1 gap-7 text-base sm:grid-cols-2">
            <div>
              <dt className="text-[13px] uppercase tracking-[1.5px] text-muted">Hours</dt>
              {business.hours.map((h) => (
                <dd key={h.days} className="mt-2 leading-relaxed">
                  {h.days}: {h.time}
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-[13px] uppercase tracking-[1.5px] text-muted">Address</dt>
              <dd className="mt-2 leading-relaxed">
                {business.address}
                <br />
                {business.city} {business.postalCode}
              </dd>
            </div>
          </dl>
        </div>

        <div className="min-h-[380px] flex-1 overflow-hidden rounded-[28px] bg-sand">
          <iframe
            title={`Map to ${business.name}`}
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="h-full min-h-[380px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
