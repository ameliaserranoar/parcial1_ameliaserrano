import { getDictionary, Locale } from "../dictionaries";

export default async function Footer({ lang }: { lang: Locale }) {
  const dict = await getDictionary(lang);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-[#BBCCBB] px-6 py-3 text-slate-900 shadow-[0_-1px_0_rgba(0,0,0,0.08)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 text-sm font-semibold">
        <p>
          &copy; 2026 {dict.footer.rights}
        </p>
        <p>{dict.footer.developedFor}</p>
      </div>
    </footer>
  );
}
