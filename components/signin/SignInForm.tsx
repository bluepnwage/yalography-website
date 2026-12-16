"use client";
import { Button, TextInput } from "@aomdev/ui";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const onSignIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = new FormData(e.currentTarget);
    const email = form.get("email") as string;
    const password = form.get("password") as string;
    const { error } = await authClient.signIn.email({
      email,
      password
    });
    setPending(false);
    if (error) {
      setError(error.message ?? "Could not sign in");
      return;
    }
    router.push("/");
    router.refresh();
  };

  return (
    <>
      <h1 className="font-bold text-4xl text-center mb-10 font-heading">Sign in to your account</h1>
      <form onSubmit={onSignIn} className="w-1/4 px-5 space-y-8">
        <TextInput
          label="Email"
          type={"email"}
          placeholder="hello@gmail.com"
          name="email"
          id="email"
          required
        />
        <TextInput
          autoComplete="current-password"
          label="Password"
          type={"password"}
          name="password"
          id="password"
          placeholder="Your password"
          required
        />
        {error ? <p className="text-error-600 dark:text-error-500 text-sm">{error}</p> : null}
        <Button type="submit" fullWidth loading={pending}>
          Sign in
        </Button>
      </form>
    </>
  );
}
