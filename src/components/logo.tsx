import Link from 'next/link';
import { ShieldHalf } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="Stealth Portal Home">
      <ShieldHalf className="text-primary size-7 transition-transform duration-300 group-hover:scale-110" />
      <span className="text-xl font-headline font-semibold text-foreground transition-colors group-hover:text-primary">
        Stealth Portal
      </span>
    </Link>
  );
}
