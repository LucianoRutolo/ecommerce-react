import { forwardRef, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";

interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "success"
    | "danger"
    | "link";

  size?: "sm" | "md" | "lg" | "icon";
  loading?: boolean;
  progress?: number;
}

const variants = {
  primary: "bg-black text-white hover:bg-neutral-800",

  secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-200",

  outline: "border border-neutral-300 bg-transparent hover:bg-neutral-100",

  ghost: "bg-transparent hover:bg-neutral-100",

  success: "bg-green-600 text-white hover:bg-green-700",

  danger: "bg-red-600 text-white hover:bg-red-700",

  link: "bg-transparent text-blue-600 hover:underline p-0",
};

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "h-10 w-10 p-0",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      progress,
      className,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          "relative inline-flex items-center justify-center rounded-md font-medium",
          "transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {loading && typeof progress === "number" && (
          <div
            className="absolute left-0 top-0 h-full bg-white/20 transition-all"
            style={{ width: `${progress}%` }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">
          {loading && !progress && (
            <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
          )}

          {children}
        </span>
      </button>
    );
  },
);

Button.displayName = "Button";
