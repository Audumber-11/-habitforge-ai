"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  image?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeMap = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-lg",
};

function Avatar({
  className,
  name = "User",
  image,
  size = "md",
  ...props
}: AvatarProps) {
  if (image) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-full ring-2 ring-border/50",
          sizeMap[size],
          className
        )}
        {...props}
      >
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 font-semibold text-white ring-2 ring-border/50",
        sizeMap[size],
        className
      )}
      {...props}
    >
      {getInitials(name)}
    </div>
  );
}

export { Avatar };
