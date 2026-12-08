import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
        lime: "bg-[#C4F56B]/25 text-[#365314] dark:bg-[#C4F56B]/20 dark:text-[#C4F56B]",
        violet:
          "bg-[#A78BFA]/20 text-[#5B21B6] dark:bg-[#A78BFA]/20 dark:text-[#C4B5FD]",
        coral:
          "bg-[#FF8FA3]/20 text-[#9F1239] dark:bg-[#FF8FA3]/20 dark:text-[#FF8FA3]",
        outline:
          "border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}
