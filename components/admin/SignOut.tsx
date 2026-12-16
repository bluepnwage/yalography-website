"use client";
import { Button } from "@aomdev/ui";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignOut() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const onSignOut = async () => {
    setPending(true);
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="w-full flex justify-center">
      <Button variant={"neutral"} onClick={onSignOut} loading={pending}>
        Sign out
      </Button>
    </div>
  );
}
