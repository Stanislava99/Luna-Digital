import Link from "next/link";
import { LogoMark, Wordmark } from "@/components/Logo";

/** Logo header for simple text pages. */
export function PageTop({ href = "/" }: { href?: string }) {
  return (
    <header className="container page__top">
      <Link href={href} className="logo" aria-label="Luna Digital home"><LogoMark /><Wordmark /></Link>
    </header>
  );
}
