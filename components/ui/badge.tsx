import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-all duration-300",
  {
    variants: {
      variant: {
        default:
          "border-primary/20 bg-primary/10 text-primary hover:bg-primary/20",
        secondary:
          "border-border bg-background-secondary text-text-secondary hover:bg-border/30",
        outline:
          "border-border text-text-primary hover:border-primary/50",
        success:
          "border-success/20 bg-success/10 text-success hover:bg-success/20",
        warning:
          "border-warning/20 bg-warning/10 text-warning hover:bg-warning/20",
        error:
          "border-error/20 bg-error/10 text-error hover:bg-error/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }