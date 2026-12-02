// AlignUI Modal v0.0.0

import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { RemixiconComponentType } from "@remixicon/react";
import { RiCloseLine } from "@remixicon/react";
import * as React from "react";
import * as CompactButton from "@/components/ui/compact-button";
import { cn } from "@/utils/cn";

const ModalRoot = DialogPrimitive.Root;
const ModalTrigger = DialogPrimitive.Trigger;
const ModalClose = DialogPrimitive.Close;
const ModalPortal = DialogPrimitive.Portal;

const ModalOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...rest }, forwardedRef) => {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        // base
        "bg-overlay fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto p-4 backdrop-blur-[10px]",
        // animation
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className
      )}
      ref={forwardedRef}
      {...rest}
    />
  );
});
ModalOverlay.displayName = "ModalOverlay";

const ModalContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    overlayClassName?: string;
    showClose?: boolean;
  }
>(
  (
    { className, overlayClassName, children, showClose = true, ...rest },
    forwardedRef
  ) => {
    return (
      <ModalPortal>
        <ModalOverlay className={overlayClassName}>
          <DialogPrimitive.Content
            className={cn(
              // base
              "relative w-full max-w-[400px]",
              "rounded-20 bg-bg-white-0 shadow-regular-md",
              // focus
              "focus:outline-none",
              // animation
              "data-[state=open]:animate-in data-[state=closed]:animate-out",
              "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
              "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
              className
            )}
            ref={forwardedRef}
            {...rest}
          >
            {children}
            {showClose ? (
              <ModalClose asChild>
                <CompactButton.Root
                  className="absolute top-4 right-4"
                  size="large"
                  variant="ghost"
                >
                  <CompactButton.Icon as={RiCloseLine} />
                </CompactButton.Root>
              </ModalClose>
            ) : null}
          </DialogPrimitive.Content>
        </ModalOverlay>
      </ModalPortal>
    );
  }
);
ModalContent.displayName = "ModalContent";

function ModalHeader({
  className,
  children,
  icon: Icon,
  title,
  description,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  icon?: RemixiconComponentType;
  title?: string;
  description?: string;
}) {
  return (
    <div
      className={cn(
        "before:border-stroke-soft-200 relative flex items-start gap-3.5 py-4 pr-14 pl-5 before:absolute before:inset-x-0 before:bottom-0 before:border-b",
        className
      )}
      {...rest}
    >
      {children || (
        <>
          {Icon ? (
            <div className="bg-bg-white-0 ring-stroke-soft-200 flex size-10 shrink-0 items-center justify-center rounded-full ring-1 ring-inset">
              <Icon className="text-text-sub-600 size-5" />
            </div>
          ) : null}
          {title || description ? (
            <div className="flex-1 space-y-1">
              {title ? <ModalTitle>{title}</ModalTitle> : null}
              {description ? (
                <ModalDescription>{description}</ModalDescription>
              ) : null}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
ModalHeader.displayName = "ModalHeader";

const ModalTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...rest }, forwardedRef) => (
  <DialogPrimitive.Title
    className={cn("text-label-sm text-text-strong-950", className)}
    ref={forwardedRef}
    {...rest}
  />
));
ModalTitle.displayName = "ModalTitle";

const ModalDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...rest }, forwardedRef) => (
  <DialogPrimitive.Description
    className={cn("text-paragraph-xs text-text-sub-600", className)}
    ref={forwardedRef}
    {...rest}
  />
));
ModalDescription.displayName = "ModalDescription";

function ModalBody({
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5", className)} {...rest} />;
}
ModalBody.displayName = "ModalBody";

function ModalFooter({
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "border-stroke-soft-200 flex items-center justify-between gap-3 border-t px-5 py-4",
        className
      )}
      {...rest}
    />
  );
}

ModalFooter.displayName = "ModalFooter";

export {
  ModalBody as Body,
  ModalClose as Close,
  ModalContent as Content,
  ModalDescription as Description,
  ModalFooter as Footer,
  ModalHeader as Header,
  ModalOverlay as Overlay,
  ModalPortal as Portal,
  ModalRoot as Root,
  ModalTitle as Title,
  ModalTrigger as Trigger,
};
