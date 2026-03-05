"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from 'next/image'


function redirectedPathname(locale: string, pathname: string) {
  const segments = pathname.split("/");
  segments[1] = locale;
  return segments.join("/");
}

export default function Header({ lang, title }: { lang: string; title: string }) {
  const pathname = usePathname();

  return (
    <header className="header">
      <Image
      src="https://www.clipartmax.com/png/full/71-713336_harry-potter-logo-harry-potter-logo-png.png"
      alt="Picture of the author"
      width={500}
      height={500}
    />

      <nav className="lang-switch" >
        <Link href={redirectedPathname("en", pathname)}>EN</Link>
        <Link href={redirectedPathname("es", pathname)}>ES</Link>
      </nav>
    </header>
  );
}