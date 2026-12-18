import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutMoreLink({ className }: { className?: string }) {
  return (
    <Link
      href="/about"
      className={`group inline-flex min-h-11 touch-manipulation items-center gap-1.5 pl-0.5 font-medium underline decoration-current/40 decoration-[0.09em] underline-offset-[0.2em] transition-[color,text-decoration-color,transform] duration-150 ease-out hover:decoration-current focus-ring-site motion-safe:active:scale-[0.97] ${className ?? ""}`}
    >
      More about me
      <ArrowUpRight
        aria-hidden
        size={18}
        strokeWidth={1.5}
        className="-mr-0.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
    </Link>
  );
}