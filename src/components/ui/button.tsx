import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-[0.375rem] border border-transparent bg-clip-padding text-[0.8125rem] font-semibold tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2 active:not-aria-[haspopup]:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-foreground text-white hover:-translate-y-0.5 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold-dark/20",
        accent: "bg-gold text-foreground hover:-translate-y-0.5 hover:bg-gold-dark hover:text-white hover:shadow-lg hover:shadow-gold-dark/20",
        outline:
          "border-foreground/20 bg-transparent text-foreground hover:-translate-y-0.5 hover:border-gold-dark hover:bg-white hover:text-gold-dark",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        destructive:
          "bg-red-50 text-red-800 hover:bg-red-100 focus-visible:border-red-700/40 focus-visible:ring-red-700/20",
        link: "h-auto rounded-none border-0 p-0 text-foreground underline decoration-gold decoration-1 underline-offset-4 hover:text-gold-dark hover:decoration-2 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1",
      },
      size: {
        default: "h-11 gap-2 px-4",
        xs: "h-8 gap-1.5 px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-10 gap-1.5 px-4 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2.5 px-5 sm:px-6",
        xl: "h-13 gap-2.5 px-6 sm:px-7",
        icon: "size-11",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
);
}

export { Button, buttonVariants };
