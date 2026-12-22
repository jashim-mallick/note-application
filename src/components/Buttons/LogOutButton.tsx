"use client";

import { authClient } from "@/lib/betterAuth/auth-client";
import { useRouter } from "next/navigation";
import { forwardRef, useState } from "react";
import { toast } from "react-toastify";

import { Button } from "../shadcnui/button";
import LogoutIcon from "../shadcnui/logout-icon";

type LogOutButtonProps = React.ComponentPropsWithoutRef<"button">;

const LogOutButton = forwardRef<HTMLButtonElement, LogOutButtonProps>(
  ({ onClick, ...props }, ref) => {
    const [isHovered, setIsHovered] = useState(false);
    const router = useRouter();

    const handleLogOut = async (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);

      if (event.defaultPrevented) return;

      try {
        const { error } = await authClient.signOut();

        if (error) {
          toast.error("Logout failed 👾");
          return;
        }

        router.push("/auth/login?loggedOut=true");
      } catch (error) {
        console.error(error);
        toast.error("Logout failed 👾");
      }
    };

    return (
      <Button
        ref={ref}
        {...props}
        onClick={handleLogOut}
        onMouseEnter={(event) => {
          props.onMouseEnter?.(event);
          setIsHovered(true);
        }}
        onMouseLeave={(event) => {
          props.onMouseLeave?.(event);
          setIsHovered(false);
        }}
        variant="ghost"
        size="sm"
        className="hover: flex items-center gap-2 px-3 py-1 text-sm font-medium hover:text-red-600 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none disabled:pointer-events-none disabled:opacity-50">
        LogOut
        <LogoutIcon isHovered={isHovered} />
      </Button>
    );
  },
);

LogOutButton.displayName = "LogOutButton";

export default LogOutButton;
