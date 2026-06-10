import React from "react";
import { cn } from "../lib/cn";

export const Container = ({
    children,
    className,
}: {
    children?: React.ReactNode;
    className?: string;
}
) => {
    return (
      <div className={cn("w-full max-w-6xl mx-auto px-4 relative z-10", className)}>{children}</div>
    )
}