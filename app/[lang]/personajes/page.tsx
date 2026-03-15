import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCharacters } from "@/lib/data";
import { getDictionary, hasLocale, Locale } from "../dictionaries";
import CardPersonaje from "./CardPersonaje";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    return {};
  }

  const dict = await getDictionary(lang as Locale);

  return {
    title: dict.characters.title,
    description: dict.characters.subtitle,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const characters = await getCharacters();

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <div className="rounded-2xl bg-white/70 p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">{dict.characters.title}</h1>
        <p className="mt-2 text-sm text-slate-600">{dict.characters.subtitle}</p>
      </div>

      <div className="grid justify-items-center gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
        {characters.map((personaje) => (
          <CardPersonaje
            key={personaje.id}
            personaje={personaje}
            lang={lang}
            imageFallbackLabel={dict.common.imageNotAvailable}
          />
        ))}
      </div>
    </section>
  );
}
