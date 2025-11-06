import { cn } from "@/lib/utils/cn";

type TagProps = {
  label: string;
  variant?: "default" | "success" | "warning" | "info" | "danger";
  className?: string;
};

export function Tag({ label, variant = "default", className }: TagProps) {
  const variantClasses = {
    default: " bg-gray-100  text-gray-700",
    success: " bg-green-100  text-green-700",
    warning: " bg-yellow-100  text-yellow-700",
    info: " bg-blue-100  text-blue-700",
    danger: " bg-red-100  text-red-700",
  };

  return (
    <span
      className={cn(
        " px-2  py-1  text-xs  font-medium  rounded-md",
        variantClasses[variant],
        className
      )}
    >
      {label}
    </span>
  );
}

export default Tag;
