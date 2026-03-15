"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

function redirectedPathname(locale: string, pathname: string) {
  const segments = pathname.split("/");
  segments[1] = locale;
  return segments.join("/");
}

export default function Header({ lang }: { lang: string }) {
  const pathname = usePathname();

  return (
    <header className="bg-[#FDB608] px-6 py-3 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2">
        <Link href={`/${lang}`} className="shrink-0">
          <Image
            src="https://www.clipartmax.com/png/full/71-713336_harry-potter-logo-harry-potter-logo-png.png"
            alt="Harry Potter"
            width={220}
            height={88}
            className="h-auto w-40 sm:w-52"
            priority
          />
        </Link>

        <nav className="flex items-center gap-2 text-sm font-semibold tracking-wide">
          <Link href={redirectedPathname("en", pathname)}>EN</Link>
          <Link href={redirectedPathname("es", pathname)}>ES</Link>
        </nav>
      </div>
    </header>
  );
}
