"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function redirectedPathname(locale: string, pathname: string) {
  const segments = pathname.split("/");
  segments[1] = locale;
  return segments.join("/");
}

export default function Header({ lang, title }: { lang: string; title: string }) {
  const pathname = usePathname();

  return (
    <header className="header">
      <Link href={`/${lang}`} className="logo">
        {title}
      </Link>

      <nav className="lang-switch">
        <Link href={redirectedPathname("en", pathname)}>EN</Link>
        <Link href={redirectedPathname("es", pathname)}>ES</Link>
      </nav>
    </header>
  );
}