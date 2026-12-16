import { requireSession } from "@/lib/auth-session";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PropTypes = {
  children: React.ReactNode;
};

export default async function Layout({ children }: PropTypes) {
  await requireSession();

  return <>{children}</>;
}
