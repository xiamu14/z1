// AlignUI Dropdown v0.0.0

"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { RiArrowRightSLine } from "@remixicon/react";
import * as React from "react";
import { cn } from "@/utils/cn";
import type { PolymorphicComponentProps } from "@/utils/polymorphic";

const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
const DropdownMenuPortal = DropdownMenuPrimitive.Portal;
const DropdownMenuSub = DropdownMenuPrimitive.Sub;
const DropdownMenuCheckboxItem = DropdownMenuPrimitive.CheckboxItem;
const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;
const DropdownMenuRadioItem = DropdownMenuPrimitive.RadioItem;
const DropdownMenuSeparator = DropdownMenuPrimitive.Separator;
const DropdownMenuArrow = DropdownMenuPrimitive.Arrow;

const DropdownMenuContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 8, ...rest }, forwardedRef) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      className={cn(
        "bg-bg-white-0 shadow-regular-md ring-stroke-soft-200 z-50 w-[300px] overflow-hidden rounded-2xl p-2 ring-1 ring-inset",
        "flex flex-col gap-1",
        // origin
        "data-[side=bottom]:origin-top data-[side=left]:origin-right data-[side=right]:origin-left data-[side=top]:origin-bottom",
        // animation
        "data-[state=open]:animate-in data-[state=open]:fade-in-0",
        "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
        "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
        "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
      ref={forwardedRef}
      sideOffset={sideOffset}
      {...rest}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = "DropdownMenuContent";

const DropdownMenuItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...rest }, forwardedRef) => (
  <DropdownMenuPrimitive.Item
    className={cn(
      // base
      "group/item text-paragraph-sm text-text-strong-950 relative cursor-pointer rounded-lg p-2 outline-none select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      // hover
      "data-[highlighted]:bg-bg-weak-50",
      // focus
      "focus:outline-none",
      // disabled
      "data-[disabled]:text-text-disabled-300",
      inset && "pl-9",
      className
    )}
    ref={forwardedRef}
    {...rest}
  />
));
DropdownMenuItem.displayName = "DropdownMenuItem";

function DropdownItemIcon<T extends React.ElementType>({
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
        // disabled
        "group-has-[[data-disabled]]:text-text-disabled-300",
        className
      )}
      {...rest}
    />
  );
}
DropdownItemIcon.displayName = "DropdownItemIcon";

const DropdownMenuGroup = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Group>
>(({ className, ...rest }, forwardedRef) => (
  <DropdownMenuPrimitive.Group
    className={cn("flex flex-col gap-1", className)}
    ref={forwardedRef}
    {...rest}
  />
));
DropdownMenuGroup.displayName = "DropdownMenuGroup";

const DropdownMenuLabel = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label>
>(({ className, ...rest }, forwardedRef) => (
  // biome-ignore lint/a11y/noLabelWithoutControl: Radix DropdownMenu.Label renders a non-form menu heading div
  <DropdownMenuPrimitive.Label
    className={cn(
      "text-subheading-xs text-text-soft-400 px-2 py-1 uppercase",
      className
    )}
    ref={forwardedRef}
    {...rest}
  />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

const DropdownMenuSubTrigger = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...rest }, forwardedRef) => (
  <DropdownMenuPrimitive.SubTrigger
    className={cn(
      // base
      "group/item text-paragraph-sm text-text-strong-950 relative cursor-pointer rounded-lg p-2 outline-0 select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      // hover
      "data-[highlighted]:bg-bg-weak-50",
      // disabled
      "data-[disabled]:text-text-disabled-300",
      inset && "pl-9",
      className
    )}
    ref={forwardedRef}
    {...rest}
  >
    {children}
    <span className="flex-1" />
    <DropdownItemIcon as={RiArrowRightSLine} />
  </DropdownMenuPrimitive.SubTrigger>
));
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

const DropdownMenuSubContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...rest }, forwardedRef) => (
  <DropdownMenuPrimitive.SubContent
    className={cn(
      "bg-bg-white-0 shadow-regular-md ring-stroke-soft-200 z-50 w-max overflow-hidden rounded-2xl p-2 ring-1 ring-inset",
      "flex flex-col gap-1",
      // animation
      "data-[state=open]:animate-in data-[state=open]:fade-in-0",
      "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
      "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
      "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    )}
    ref={forwardedRef}
    {...rest}
  />
));
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

export {
  DropdownItemIcon as ItemIcon,
  DropdownMenu as Root,
  DropdownMenuArrow as Arrow,
  DropdownMenuCheckboxItem as CheckboxItem,
  DropdownMenuContent as Content,
  DropdownMenuGroup as Group,
  DropdownMenuItem as Item,
  DropdownMenuLabel as Label,
  DropdownMenuPortal as Portal,
  DropdownMenuRadioGroup as RadioGroup,
  DropdownMenuRadioItem as RadioItem,
  DropdownMenuSeparator as Separator,
  DropdownMenuSub as MenuSub,
  DropdownMenuSubContent as MenuSubContent,
  DropdownMenuSubTrigger as MenuSubTrigger,
  DropdownMenuTrigger as Trigger,
};
