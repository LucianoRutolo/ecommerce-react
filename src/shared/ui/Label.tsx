import { forwardRef, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

export const Label = forwardRef<
  HTMLLabelElement,
  ComponentPropsWithRef<"label">
>(({ className, ...props }, ref) => {
  return (
    <label
      ref={ref}
      className={cn("text-sm font-medium leading-none", className)}
      {...props}
    />
  );
});

Label.displayName = "Label";
