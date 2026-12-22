import { cn } from "cn";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface Column<T> {
  head: string;
  cell: (row: T) => React.ReactNode;
  align?: "right";
  wide?: boolean;
  /** For a column of buttons, whose heading only screen readers need. */
  hideHead?: boolean;
}

/** A table on wide screens and a list of cards on phones, so nothing scrolls sideways. */
export function DataTable<T extends { id: string }>({
  label,
  columns,
  rows,
}: {
  label: string;
  columns: Column<T>[];
  rows: T[];
}) {
  const [first, ...rest] = columns;
  return (
    <>
      <div className="hidden xl:block">
        <Table aria-label={label} className="text-[0.9375rem]">
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead
                  key={column.head}
                  className={cn(
                    "h-11 px-3 first:pl-5 last:pr-5",
                    column.align === "right" && "text-right",
                    column.wide && "w-[30%]",
                  )}
                >
                  <span className={column.hideHead ? "sr-only" : ""}>{column.head}</span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                {columns.map((column) => (
                  <TableCell
                    key={column.head}
                    className={cn(
                      "px-3 py-3.5 whitespace-normal first:pl-5 last:pr-5",
                      column.align === "right" && "text-right",
                    )}
                  >
                    {column.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul aria-label={label} className="divide-y xl:hidden">
        {rows.map((row) => (
          <li key={row.id} className="space-y-3 p-4 sm:px-5">
            <div>{first.cell(row)}</div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {rest.map((column) => (
                <div key={column.head} className={cn("min-w-0", column.wide && "col-span-2 sm:col-span-3")}>
                  <dt className={column.hideHead ? "sr-only" : "text-sm text-muted-foreground"}>{column.head}</dt>
                  <dd className="break-words">{column.cell(row)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
