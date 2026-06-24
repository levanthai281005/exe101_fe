import type { InputHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-400 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
