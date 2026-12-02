// AlignUI VerticalStepper v0.0.0

import { Slot } from "@radix-ui/react-slot";
import { RiArrowRightSLine } from "@remixicon/react";
import * as React from "react";
import { cn } from "@/utils/cn";
import type { PolymorphicComponentProps } from "@/utils/polymorphic";
import { recursiveCloneChildren } from "@/utils/recursive-clone-children";
import type { VariantProps } from "@/utils/tv";
import { tv } from "@/utils/tv";

const VERTICAL_STEPPER_ROOT_NAME = "VerticalStepperRoot";
const VERTICAL_STEPPER_ARROW_NAME = "VerticalStepperArrow";
const VERTICAL_STEPPER_ITEM_NAME = "VerticalStepperItem";
const VERTICAL_STEPPER_ITEM_INDICATOR_NAME = "VerticalStepperItemIndicator";

function VerticalStepperRoot({
  asChild,
  children,
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  asChild?: boolean;
}) {
  const Component = asChild ? Slot : "div";
  return (
    <Component className={cn("w-full space-y-2", className)} {...rest}>
      {children}
    </Component>
  );
}
VerticalStepperRoot.displayName = VERTICAL_STEPPER_ROOT_NAME;

function VerticalStepperArrow<T extends React.ElementType>({
  className,
  as,
  ...rest
}: PolymorphicComponentProps<T>) {
  const Component = as || RiArrowRightSLine;

  return (
    <Component
      className={cn("text-text-sub-600 size-5 shrink-0", className)}
      {...rest}
    />
  );
}
VerticalStepperArrow.displayName = VERTICAL_STEPPER_ARROW_NAME;

const verticalStepperItemVariants = tv({
  slots: {
    root: [
      // base
      "rounded-10 text-paragraph-sm grid w-full auto-cols-auto grid-flow-col grid-cols-[auto,minmax(0,1fr)] items-center gap-2.5 p-2 text-left",
    ],
    indicator: [
      // base
      "text-label-xs flex size-5 shrink-0 items-center justify-center rounded-full",
    ],
  },
  variants: {
    state: {
      completed: {
        root: "bg-bg-weak-50 text-text-sub-600",
        indicator: "bg-success-base text-static-white",
      },
      active: {
        root: "bg-bg-white-0 text-text-strong-950 shadow-regular-xs",
        indicator: "bg-primary-base text-static-white",
      },
      default: {
        root: "bg-bg-weak-50 text-text-sub-600",
        indicator: "bg-bg-white-0 text-text-sub-600 shadow-regular-xs",
      },
    },
  },
  defaultVariants: {
    state: "default",
  },
});

type VerticalStepperItemSharedProps = VariantProps<
  typeof verticalStepperItemVariants
>;

type VerticalStepperItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof verticalStepperItemVariants> & {
    asChild?: boolean;
  };

const VerticalStepperItem = React.forwardRef<
  HTMLButtonElement,
  VerticalStepperItemProps
>(({ asChild, children, state, className, ...rest }, forwardedRef) => {
  const uniqueId = React.useId();
  const Component = asChild ? Slot : "button";
  const { root } = verticalStepperItemVariants({ state });

  const sharedProps: VerticalStepperItemSharedProps = {
    state,
  };

  const extendedChildren = recursiveCloneChildren(
    children as React.ReactElement[],
    sharedProps,
    [VERTICAL_STEPPER_ITEM_INDICATOR_NAME],
    uniqueId,
    asChild
  );

  return (
    <Component
      className={root({ class: className })}
      ref={forwardedRef}
      {...rest}
    >
      {extendedChildren}
    </Component>
  );
});
VerticalStepperItem.displayName = VERTICAL_STEPPER_ITEM_NAME;

function VerticalStepperItemIndicator({
  state,
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & VerticalStepperItemSharedProps) {
  const { indicator } = verticalStepperItemVariants({ state });

  if (state === "completed") {
    return (
      <div className={indicator({ class: className })} {...rest}>
        <svg
          aria-hidden="true"
          fill="none"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15.1 7.453 8.726 13.82 4.9 10l1.275-1.274 2.55 2.548 5.1-5.094L15.1 7.453Z"
            fill="currentColor"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className={indicator({ class: className })} {...rest}>
      {children}
    </div>
  );
}
VerticalStepperItemIndicator.displayName = VERTICAL_STEPPER_ITEM_INDICATOR_NAME;

export {
  VerticalStepperArrow as Arrow,
  VerticalStepperItem as Item,
  VerticalStepperItemIndicator as ItemIndicator,
  VerticalStepperRoot as Root,
};
