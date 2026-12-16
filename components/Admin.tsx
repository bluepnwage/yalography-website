"use client";
import { buttonStyles } from "@aomdev/ui/src/button/styles";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";

export function Admin() {
  const { data: session } = authClient.useSession();

  if (!session) return null;

  return (
    <Link
      className={buttonStyles({
        variant: "neutral",
        className: "hidden md:inline-flex items-center justify-center",
        size: "sm"
      })}
      href={"/admin"}
    >
      Dashboard
    </Link>
  );
}
