"use client";

import { LogIn, UserRoundPlus } from "lucide-react";
import Link from "next/link";
import ThemeToggleButton from "../Buttons/ThemeToggleButton";
import PublicDrawer from "../Drawer/PublicDrawer";

const PublicHeader = () => {
  return (
    <header
      className="sticky top-0 z-50 border-b bg-black/30 text-white shadow backdrop-blur-md"
      aria-label="app-header">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        <Link
          className="flex items-center gap-2"
          href={"/"}>
          <h1
            className="text-primary text-2xl font-semibold dark:text-white"
            aria-label="App Name">
            Notifo
          </h1>
        </Link>

        <nav className="hidden items-center gap-4 text-xl sm:flex">
          <Link
            href="/auth/register"
            className="hover:bg-muted hover:text-foreground flex items-center gap-1 rounded-md px-2 py-2">
            <UserRoundPlus size={18} />
            <span>Register</span>
          </Link>

          <Link
            href="/auth/login"
            className="hover:bg-muted hover:text-foreground flex items-center gap-1 rounded-md px-2 py-2">
            <LogIn size={18} />
            <span>Login</span>
          </Link>
          <ThemeToggleButton />
        </nav>

        <div
          className="sm:hidden"
          aria-hidden="true">
          <PublicDrawer />
        </div>
      </div>
    </header>
  );
};

export default PublicHeader;
