// AlignUI Table v0.0.0

import * as React from "react";

import { Divider } from "@/components/ui/divider";
import { cn } from "@/utils/cn";

const Table = React.forwardRef<
  HTMLTableElement,
  React.TableHTMLAttributes<HTMLTableElement>
>(({ className, ...rest }, forwardedRef) => (
  <div className={cn("w-full overflow-x-auto", className)}>
    <table className="w-full" ref={forwardedRef} {...rest} />
  </div>
));
Table.displayName = "Table";

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ ...rest }, forwardedRef) => <thead ref={forwardedRef} {...rest} />);
TableHeader.displayName = "TableHeader";

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...rest }, forwardedRef) => (
  <th
    className={cn(
      "bg-bg-weak-50 text-paragraph-sm text-text-sub-600 px-3 py-2 text-left first:rounded-l-lg last:rounded-r-lg",
      className
    )}
    ref={forwardedRef}
    {...rest}
  />
));
TableHead.displayName = "TableHead";

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement> & {
    spacing?: number;
  }
>(({ spacing = 8, ...rest }, forwardedRef) => {
  return (
    <>
      {/* to have space between thead and tbody */}
      <tbody
        aria-hidden="true"
        className="table-row"
        style={{
          height: spacing,
        }}
      />

      <tbody ref={forwardedRef} {...rest} />
    </>
  );
});
TableBody.displayName = "TableBody";

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...rest }, forwardedRef) => (
  <tr className={cn("group/row", className)} ref={forwardedRef} {...rest} />
));
TableRow.displayName = "TableRow";

function TableRowDivider({
  className,
  dividerClassName,
  ...rest
}: React.ComponentPropsWithoutRef<typeof Divider> & {
  dividerClassName?: string;
}) {
  return (
    <tr className={className}>
      <td className="py-1" colSpan={999}>
        <Divider
          className={dividerClassName}
          variant="line-spacing"
          {...rest}
        />
      </td>
    </tr>
  );
}
TableRowDivider.displayName = "TableRowDivider";

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...rest }, forwardedRef) => (
  <td
    className={cn(
      "group-hover/row:bg-bg-weak-50 h-16 px-3 transition duration-200 ease-out first:rounded-l-xl last:rounded-r-xl",
      className
    )}
    ref={forwardedRef}
    {...rest}
  />
));
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...rest }, forwardedRef) => (
  <caption
    className={cn("text-paragraph-sm text-text-sub-600 mt-4", className)}
    ref={forwardedRef}
    {...rest}
  />
));
TableCaption.displayName = "TableCaption";

export {
  Table as Root,
  TableBody as Body,
  TableCaption as Caption,
  TableCell as Cell,
  TableHead as Head,
  TableHeader as Header,
  TableRow as Row,
  TableRowDivider as RowDivider,
};
