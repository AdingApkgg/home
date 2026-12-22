import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "@/lib/utils";

function RadioGroup<Value>({
  className,
  ...props
}: Omit<RadioGroupPrimitive.Props<Value>, "className"> & { className?: string }) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid gap-2", className)} {...props} />;
}

function RadioGroupItem({
  className,
  children,
  ...props
}: Omit<RadioPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/85 transition-colors hover:bg-white/10 data-checked:border-ring/70 data-checked:bg-ring/15 data-checked:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white/50 group-data-checked:border-ring"
      >
        <RadioPrimitive.Indicator
          data-slot="radio-group-indicator"
          className="block h-1.5 w-1.5 rounded-full bg-ring"
        />
      </span>
      <span>{children}</span>
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
