import { SignInForm } from "@/components/signin/SignInForm";
import { getSession } from "@/lib/auth-session";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function SignInPage() {
  const session = await getSession();
  if (session) redirect("/");

  return (
    <div
      style={{ height: "calc(100vh - 64px)" }}
      className="w-full flex flex-col justify-center items-center"
    >
      <SignInForm />
    </div>
  );
}
