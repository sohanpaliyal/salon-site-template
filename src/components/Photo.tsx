import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  /** Classes for the picture inside the frame, e.g. to undo a slant on the frame. */
  innerClassName?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Shows the photo when `src` is set in the config, otherwise a soft
 * placeholder with a label, so the layout looks finished before photos arrive.
 */
export function Photo({
  src,
  alt,
  className = "",
  innerClassName = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority,
}: Props) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <div className={`absolute inset-0 ${innerClassName}`}>
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#e6ded8] to-[#cfc2b8] p-4 text-center text-sm text-[#5a4e46]">
            {alt}
          </div>
        )}
      </div>
    </div>
  );
}
