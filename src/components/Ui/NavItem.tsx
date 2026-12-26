"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const variants = {
  open: {
    x: 0,
    opacity: 1,
    transition: { x: { stiffness: 1000, velocity: -100 } },
  },
  closed: {
    x: -20,
    opacity: 0,
    transition: { x: { stiffness: 100 } },
  },
};

type NavItemProps = {
  href: Route<string>;
  label: string;
  isCollapsed: boolean;
  renderIcon: (isHovered: boolean) => React.ReactNode;
};

const NavItem = ({ href, label, isCollapsed, renderIcon }: NavItemProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const pathname = usePathname();
  const iconSlot = "flex size-4 shrink-0 items-center justify-center";
  const isActive = (path: string) => pathname === path;

  const navItemClass = cn(
    "flex h-8 w-full flex-row items-center gap-2 rounded-md px-2 py-1.5 transition",
    isActive(href) ?
      "bg-muted text-primary font-medium"
    : "text-muted-foreground hover:bg-primary hover:text-accent-foreground",
  );

  return (
    <Link
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-current={isActive(href) ? "page" : undefined}
      aria-label={isCollapsed ? label : undefined}
      title={isCollapsed ? label : undefined}
      className={navItemClass}>
      <div className={iconSlot}>{renderIcon(isHovered)}</div>

      <motion.span
        variants={variants}
        initial={false}
        animate={isCollapsed ? "closed" : "open"}
        className="overflow-hidden text-sm font-medium whitespace-nowrap"
        style={{ display: isCollapsed ? "none" : "inline-block" }}>
        {label}
      </motion.span>
    </Link>
  );
};

export default NavItem;
