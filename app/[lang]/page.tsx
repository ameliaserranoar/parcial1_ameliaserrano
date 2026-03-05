import { notFound, redirect } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import Header from "./components/Header";

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
      <>
    <Header lang={lang} title={dict.welcome} />
    <main className="p-6">
      <h1>{dict.home}</h1>
        <p>{dict.welcome}</p>
        <p>{dict.language}: {lang}</p>
    </main>
  </>
  );
}