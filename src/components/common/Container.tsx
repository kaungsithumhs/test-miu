import { cn } from "@/lib/utils/cn";
import { type ReactNode } from "react";

function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(" max-w-7xl  mx-auto  p-5", className)}>{children}</div>
  );
}

export default Container;
