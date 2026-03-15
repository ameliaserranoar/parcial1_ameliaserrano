import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CardPersonaje from "./personajes/CardPersonaje";
import { getDictionary, hasLocale, Locale } from "./dictionaries";
import { getCharacters } from "@/lib/data";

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
    title: dict.metadata.homeTitle,
    description: dict.metadata.homeDescription,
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
  const firstCharacters = characters.slice(0, 12);

  return (
    <section className="mx-auto max-w-6xl space-y-8">
      <div className="space-y-4 py-1 text-center">
        <h1 className="text-3xl font-bold text-amber-400">
          {dict.home.title}
        </h1>
        <p className="mx-auto max-w-4xl text-sm text-slate-900">
          {dict.home.subtitle}
        </p>
      </div>

      <div className="grid justify-items-center gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
        {firstCharacters.map((personaje) => (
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
