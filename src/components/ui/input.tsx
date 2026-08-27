import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-[42px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-placeholder focus:border-primary",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-3 text-sm text-ink outline-none placeholder:text-ink-placeholder focus:border-primary",
        className,
      )}
      {...props}
    />
  );
}

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label className={cn("mb-1.5 block text-[13px] font-medium text-ink-sub", className)} {...props} />
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
    </div>
  );
}
