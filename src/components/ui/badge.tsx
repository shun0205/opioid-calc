import * as React from "react"
import { cn } from "@/lib/utils"

const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'outline' | 'destructive' | 'warning' | 'info' }>(
    ({ className, variant = 'default', ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    {
                        "border-transparent bg-primary text-primary-foreground": variant === 'default',
                        "text-foreground": variant === 'outline',
                        "border-transparent bg-red-500 text-white": variant === 'destructive',
                        "border-transparent bg-yellow-500 text-black": variant === 'warning',
                        "border-transparent bg-blue-500 text-white": variant === 'info',
                    },
                    className
                )}
                {...props}
            />
        )
    }
)
Badge.displayName = "Badge"

export { Badge }
