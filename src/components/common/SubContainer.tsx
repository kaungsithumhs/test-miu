import { cn } from "@/lib/utils/cn";
import { type ReactNode } from "react";

function SubContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "  bg-white  rounded-3xl  shadow-xs  border  border-gray-100  p-6  py-8",
        className
      )}
    >
      {children}
    </div>
  );
}

export default SubContainer;
