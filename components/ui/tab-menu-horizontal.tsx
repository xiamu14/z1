// AlignUI TabMenuHorizontal v0.0.0

"use client";

import { Slottable } from "@radix-ui/react-slot";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import mergeRefs from "merge-refs";
import * as React from "react";
import { useTabObserver } from "@/hooks/use-tab-observer";
import { cn } from "@/utils/cn";
import type { PolymorphicComponentProps } from "@/utils/polymorphic";

const TabMenuHorizontalContent = TabsPrimitive.Content;
TabMenuHorizontalContent.displayName = "TabMenuHorizontalContent";

const TabMenuHorizontalRoot = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Root>,
  Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>, "orientation">
>(({ className, ...rest }, forwardedRef) => (
  <TabsPrimitive.Root
    className={cn("w-full", className)}
    orientation="horizontal"
    ref={forwardedRef}
    {...rest}
  />
));
TabMenuHorizontalRoot.displayName = "TabMenuHorizontalRoot";

const TabMenuHorizontalList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & {
    wrapperClassName?: string;
  }
>(({ children, className, wrapperClassName, ...rest }, forwardedRef) => {
  const [lineStyle, setLineStyle] = React.useState({ width: 0, left: 0 });
  const listWrapperRef = React.useRef<HTMLDivElement>(null);

  const { mounted, listRef } = useTabObserver({
    onActiveTabChange: (_, activeTab) => {
      const { offsetWidth: width, offsetLeft: left } = activeTab;
      setLineStyle({ width, left });

      const listWrapper = listWrapperRef.current;
      if (listWrapper) {
        const containerWidth = listWrapper.clientWidth;
        const scrollPosition = left - containerWidth / 2 + width / 2;

        listWrapper.scrollTo({
          left: scrollPosition,
          behavior: "smooth",
        });
      }
    },
  });

  return (
    <div
      className={cn(
        "relative grid overflow-x-auto overflow-y-hidden overscroll-contain",
        wrapperClassName
      )}
      ref={listWrapperRef}
    >
      <TabsPrimitive.List
        className={cn(
          "group/tab-list border-stroke-soft-200 relative flex h-12 items-center gap-6 border-y whitespace-nowrap",
          className
        )}
        ref={mergeRefs(forwardedRef, listRef)}
        {...rest}
      >
        <Slottable>{children}</Slottable>

        {/* Floating Bg */}
        <div
          aria-hidden="true"
          className={cn(
            "bg-primary-base absolute -bottom-px left-0 h-0.5 opacity-0 transition-all duration-300 group-has-[[data-state=active]]/tab-list:opacity-100",
            {
              hidden: !mounted,
            }
          )}
          style={{
            transform: `translate3d(${lineStyle.left}px, 0, 0)`,
            width: `${lineStyle.width}px`,
            transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)",
          }}
        />
      </TabsPrimitive.List>
    </div>
  );
});
TabMenuHorizontalList.displayName = "TabMenuHorizontalList";

const TabMenuHorizontalTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...rest }, forwardedRef) => {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        // base
        "group/tab-item text-label-sm text-text-sub-600 h-12 py-3.5 outline-none",
        "flex items-center justify-center gap-1.5",
        "transition duration-200 ease-out",
        // focus
        "focus:outline-none",
        // active
        "data-[state=active]:text-text-strong-950",
        className
      )}
      ref={forwardedRef}
      {...rest}
    />
  );
});
TabMenuHorizontalTrigger.displayName = "TabMenuHorizontalTrigger";

function TabMenuHorizontalIcon<T extends React.ElementType>({
  className,
  as,
  ...rest
}: PolymorphicComponentProps<T>) {
  const Component = as || "div";

  return (
    <Component
      className={cn(
        // base
        "text-text-sub-600 size-5",
        "transition duration-200 ease-out",
        // active
        "group-data-[state=active]/tab-item:text-primary-base",
        className
      )}
      {...rest}
    />
  );
}
TabMenuHorizontalIcon.displayName = "TabsHorizontalIcon";

function TabMenuHorizontalArrowIcon<T extends React.ElementType>({
  className,
  as,
  ...rest
}: PolymorphicComponentProps<T, React.HTMLAttributes<HTMLDivElement>>) {
  const Component = as || "div";

  return (
    <Component
      className={cn("text-text-sub-600 size-5", className)}
      {...rest}
    />
  );
}
TabMenuHorizontalArrowIcon.displayName = "TabsHorizontalArrow";

export {
  TabMenuHorizontalArrowIcon as ArrowIcon,
  TabMenuHorizontalContent as Content,
  TabMenuHorizontalIcon as Icon,
  TabMenuHorizontalList as List,
  TabMenuHorizontalRoot as Root,
  TabMenuHorizontalTrigger as Trigger,
};
