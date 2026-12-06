import Image from "next/image";
import Link from "next/link";

/**
 * Brand logo (artwork in public/):
 *  - default: compact stacked logo — emblem above "ELITE / GLOBAL ENERGY" (header)
 *  - badge:   the full stacked logo on a white card (footer)
 */
export function Logo({ variant = "default" }: { variant?: "default" | "badge" }) {
  if (variant === "badge") {
    return (
      <Link href="/" className="logo-badge" aria-label="Elite Global Energy — home">
        <Image src="/logo-full.png" alt="Elite Global Energy" width={640} height={537} />
      </Link>
    );
  }
  return (
    <Link href="/" className="logo" aria-label="Elite Global Energy — home">
      <Image src="/logo-stacked.png" alt="Elite Global Energy" width={540} height={352} priority className="logo__stack" />
    </Link>
  );
}
