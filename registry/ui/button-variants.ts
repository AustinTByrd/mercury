import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { focusBefore, focusRing } from "@/lib/theme"

/** Server-safe class helper — keep out of the client `button` module so RSCs can call it. */
export const buttonVariants = cva(
  cn(
    "group/button relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[background-color,color,box-shadow,transform,opacity,filter,padding] duration-(--duration-fast) ease-(--ease-standard) outline-none select-none before:pointer-events-none before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-hover before:opacity-0 before:transition-opacity before:duration-(--duration-fast) before:ease-(--ease-standard) hover:before:opacity-100 hover:text-[color-mix(in_oklab,currentColor_88%,transparent)] active:before:opacity-100 focus-visible:text-[color-mix(in_oklab,currentColor_88%,transparent)] motion-safe:active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 *:relative *:z-[1] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    focusBefore,
    focusRing,
  ),
  {
    variants: {
      variant: {
        default:
          "bg-surface-3 text-foreground shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08),0_0_0_0.5px_hsl(0_0%_0%/10%),0_4px_1px_-2px_hsl(0_0%_0%/8%)] active:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08),0_0_0_0.5px_hsl(0_0%_0%/10%),0_4px_1px_-2px_hsl(0_0%_0%/0%)] disabled:shadow-[0_0_0_0.5px_hsl(0_0%_0%/10%)]",
        primary:
          "border-(--button-primary-border) bg-(--button-primary) bg-(image:--button-primary-gradient) bg-clip-border text-(--button-primary-foreground) shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)] before:bg-[rgb(from_var(--background)_r_g_b_/_12%)] hover:text-(--button-primary-foreground) focus-visible:text-(--button-primary-foreground) active:brightness-95 disabled:shadow-none",
        outlined: "border-border bg-transparent text-foreground",
        ghost:
          "hover:text-foreground focus-visible:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive hover:text-destructive focus-visible:text-destructive in-data-[focus-style=ring]:focus-visible:border-destructive/40 in-data-[focus-style=ring]:focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:in-data-[focus-style=ring]:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 opacity-80 hover:before:opacity-0 hover:underline hover:opacity-100 focus-visible:before:opacity-0 focus-visible:underline focus-visible:opacity-100 in-data-[focus-style=ring]:focus-visible:no-underline in-data-[focus-style=ring]:focus-visible:opacity-80 in-data-[focus-style=ring]:hover:underline in-data-[focus-style=ring]:hover:opacity-100 active:before:opacity-0 active:opacity-100",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-[[data-icon=inline-end]:not([data-exiting]_*)]:pr-2 has-[[data-icon=inline-start]:not([data-exiting]_*)]:pl-2",
        xs: "h-6 gap-1 rounded-xs px-2 text-xs in-data-[slot=button-group]:rounded-sm has-[[data-icon=inline-end]:not([data-exiting]_*)]:pr-1.5 has-[[data-icon=inline-start]:not([data-exiting]_*)]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-xs px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-sm has-[[data-icon=inline-end]:not([data-exiting]_*)]:pr-1.5 has-[[data-icon=inline-start]:not([data-exiting]_*)]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-[[data-icon=inline-end]:not([data-exiting]_*)]:pr-2 has-[[data-icon=inline-start]:not([data-exiting]_*)]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-xs in-data-[slot=button-group]:rounded-sm [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 rounded-xs in-data-[slot=button-group]:rounded-sm",
        "icon-lg": "size-9",
      },
      pill: {
        true: "rounded-full in-data-[slot=button-group]:rounded-full",
        false: "",
      },
    },
    compoundVariants: [
      {
        pill: true,
        size: "xs",
        className:
          "px-2.5 has-[[data-icon=inline-end]:not([data-exiting]_*)]:pr-2 has-[[data-icon=inline-start]:not([data-exiting]_*)]:pl-2",
      },
      {
        pill: true,
        size: "sm",
        className:
          "px-3 has-[[data-icon=inline-end]:not([data-exiting]_*)]:pr-2.5 has-[[data-icon=inline-start]:not([data-exiting]_*)]:pl-2.5",
      },
      {
        pill: true,
        size: "default",
        className:
          "px-3 has-[[data-icon=inline-end]:not([data-exiting]_*)]:pr-2.5 has-[[data-icon=inline-start]:not([data-exiting]_*)]:pl-2.5",
      },
      {
        pill: true,
        size: "lg",
        className:
          "px-3 has-[[data-icon=inline-end]:not([data-exiting]_*)]:pr-2.5 has-[[data-icon=inline-start]:not([data-exiting]_*)]:pl-2.5",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      pill: false,
    },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
