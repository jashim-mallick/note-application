"use client";

import PrivateHeader from "@/components/Header/PrivateHeader";
import { SessionNavBar } from "@/components/Ui/SideBar";
import { useState } from "react";

type AppShellClientProps = {
  children: React.ReactNode;
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
};

export const AppClientShell = ({ children, user }: AppShellClientProps) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);

  return (
    <div className="flex h-screen">
      <SessionNavBar
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        user={user}
      />

      {!isSidebarCollapsed && (
        <div
          className="fixed inset-0 z-30 bg-black/40 sm:hidden"
          onClick={() => setIsSidebarCollapsed(true)}
          aria-hidden="true"
        />
      )}

      <div className="flex flex-1 flex-col overflow-auto">
        <PrivateHeader
          onMenuClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        <main className="mx-auto w-full max-w-7xl px-1 py-3 sm:px-3 md:px-6">
          {children}
        </main>
      </div>
    </div>
  );
};
