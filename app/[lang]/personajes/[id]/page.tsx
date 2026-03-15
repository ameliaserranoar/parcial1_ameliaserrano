import type { Metadata } from "next";
import { getCharacterById } from "@/lib/data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, Locale } from "../../dictionaries";

const houseBorders: Record<string, string> = {
  Gryffindor: "border-[#740001]",
  Slytherin: "border-[#1A472A]",
  Ravenclaw: "border-[#0E1A40]",
  Hufflepuff: "border-[#FFD800]",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;

  if (!hasLocale(lang)) {
    return {};
  }

  const dict = await getDictionary(lang as Locale);
  const character = await getCharacterById(id);

  return {
    title: character
      ? `${character.name} | ${dict.detail.metaTitle}`
      : dict.detail.metaTitle,
    description: character
      ? `${dict.detail.metaDescription} ${character.name}.`
      : dict.detail.metaDescription,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang as Locale);
  const character = await getCharacterById(id);

  if (!character) notFound();

  const detailBorder = houseBorders[character.house] ?? "border-slate-400";
  const imageSrc = character.image.trim();
  const wandWood = character.wand.wood || dict.common.notAvailable;
  const wandCore = character.wand.core || dict.common.notAvailable;
  const wandLength =
    character.wand.length !== null ? character.wand.length : dict.common.notAvailable;
  const house = character.house || dict.common.notAvailable;
  const gender = character.gender || dict.common.notAvailable;

  return (
    <section className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-center text-2xl font-bold text-amber-400 md:text-3xl">
        {character.name || dict.detail.untitled}
      </h1>

      <article
        className={`mx-auto w-full max-w-[640px] overflow-hidden rounded-xl border-2 bg-white/20 shadow-sm ${detailBorder}`}
      >
        <div className="grid md:grid-cols-[0.95fr_1.05fr]">
          <div className="flex min-h-[420px] flex-col justify-center px-6 py-6 text-sm text-slate-900 md:px-8">
            <div className="space-y-2.5">
              <p>
                <span className="font-bold">{dict.detail.house}:</span> {house}
              </p>
              <p>
                <span className="font-bold">{dict.detail.gender}:</span> {gender}
              </p>
              <p>
                <span className="font-bold">{dict.detail.wand}:</span> {wandCore}
              </p>
              <p>
                <span className="font-bold">{dict.detail.wood}:</span> {wandWood}
              </p>
              <p>
                <span className="font-bold">{dict.detail.length}:</span> {wandLength}
              </p>
            </div>
          </div>

          <div className="relative min-h-[420px] bg-slate-100">
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={character.name}
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-6 text-center text-base font-semibold text-slate-500">
                {dict.common.imageNotAvailable}
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
