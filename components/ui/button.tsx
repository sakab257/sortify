import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-mono",
  {
    variants: {
      variant: {
        default:
          "bg-[#1a1a1a] text-[#00ff41] border border-[#333] hover:bg-[#222] hover:border-[#00ff41]/40 active:bg-[#111]",
        primary:
          "bg-[#00ff41] text-[#0a0a0a] font-semibold hover:bg-[#00cc33] active:bg-[#00aa2a]",
        destructive:
          "bg-[#1a1a1a] text-[#ff4141] border border-[#ff4141]/30 hover:bg-[#ff4141]/10 hover:border-[#ff4141]/50",
        outline:
          "border border-[#333] bg-transparent text-[#00ff41] hover:bg-[#00ff41]/10 hover:border-[#00ff41]/50",
        secondary:
          "bg-[#1a1a1a] text-[#888] border border-[#333] hover:bg-[#222] hover:text-[#00ff41]",
        ghost:
          "text-[#00ff41] hover:bg-[#00ff41]/10",
        link:
          "text-[#00ff41] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-lg px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
