import { auth } from "@/lib/betterAuth/auth";
import { headers } from "next/headers";
import { AppClientShell } from "./AppClientShell";

export const AppShell = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <AppClientShell user={session?.user ?? null}>{children}</AppClientShell>
  );
};
