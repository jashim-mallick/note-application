import { headers } from "next/headers";
import { auth } from "@/lib/betterAuth/auth";
import { AppShellClient } from "./AppShellClient";

export const AppShell = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return <AppShellClient user={session?.user ?? null}>{children}</AppShellClient>;
};