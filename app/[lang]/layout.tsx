import Header from "./components/Header";
import Footer from "./components/Footer";
import { hasLocale } from "./dictionaries";
import { notFound } from "next/navigation";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-[#e0e0e0] text-slate-900">
      <Header lang={lang} />
      <main className="flex-1 px-6 py-8 pb-24">{children}</main>
      <Footer lang={lang} />
    </div>
  );
}
