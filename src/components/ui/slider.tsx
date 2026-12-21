import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import type { Ref } from "react";
import { cn } from "@/lib/utils";

type SliderProps = Omit<SliderPrimitive.Root.Props<number>, "className"> & {
  className?: string;
  ref?: Ref<HTMLDivElement>;
};

function Slider({ className, "aria-label": label, ...props }: SliderProps) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("w-full", className)}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex min-h-4 w-full touch-none select-none items-center data-disabled:opacity-50">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-white/20"
        >
          <SliderPrimitive.Indicator data-slot="slider-range" className="absolute h-full bg-ring" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          getAriaLabel={label ? () => label : undefined}
          className="block h-4 w-4 rounded-full border border-ring bg-ring shadow transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/70 data-disabled:pointer-events-none"
        />
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
