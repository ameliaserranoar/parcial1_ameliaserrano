import Image from "next/image";
import Link from "next/link";

import type { HarryPotterCharacter } from "@/types/harry-potter";

const houseStyles: Record<string, string> = {
  Gryffindor: "bg-[#740001]",
  Slytherin: "bg-[#1A472A]",
  Ravenclaw: "bg-[#0E1A40]",
  Hufflepuff: "bg-[#FFD800]",
};

export default function CardPersonaje({
  personaje,
  lang,
  imageFallbackLabel,
}: {
  personaje: HarryPotterCharacter;
  lang: string;
  imageFallbackLabel: string;
}) {
  const imageSrc = personaje.image.trim();
  const bannerClass = houseStyles[personaje.house] ?? "bg-[#D1D5DB]";

  return (
    <Link
      href={`/${lang}/personajes/${personaje.id}`}
      className="group block w-full max-w-[210px] overflow-hidden rounded-md border border-slate-500/40 bg-white shadow-sm transition"
    >
      <div
        className={`flex min-h-8 items-center justify-center px-3 py-2 text-center text-[11px] font-bold leading-tight ${bannerClass} text-white`}
      >
        {personaje.name}
      </div>

      <div className="relative h-[276px] w-full bg-slate-300">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={personaje.name}
            fill
            sizes="210px"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-slate-200 px-4 text-center text-sm font-semibold text-slate-500">
            {imageFallbackLabel}
          </div>
        )}
      </div>
    </Link>
  );
}
