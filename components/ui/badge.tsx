import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold font-mono transition-colors focus:outline-none focus:ring-2 focus:ring-[#00ff41] focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-[#00ff41]/30 bg-[#00ff41]/10 text-[#00ff41]",
        secondary:
          "border-[#1a1a1a] bg-[#1a1a1a] text-[#666] hover:bg-[#222]",
        destructive:
          "border-[#ff4141]/30 bg-[#ff4141]/10 text-[#ff4141]",
        outline:
          "border-[#00ff41]/40 text-[#00ff41]",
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
