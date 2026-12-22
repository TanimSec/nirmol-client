"use client";

import { useState } from "react";
import { Panel } from "@/components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

/** A chart that can also be read as a table, for exact values and screen readers. */
export function ChartPanel({
  id,
  title,
  heads,
  rows,
  isEmpty,
  children,
}: {
  id: string;
  title: string;
  heads: string[];
  rows: string[][];
  isEmpty: boolean;
  children: React.ReactNode;
}) {
  const [asTable, setAsTable] = useState(false);
  return (
    <Panel
      id={id}
      title={title}
      aside={
        !isEmpty && (
          <Button variant="ghost" size="sm" aria-pressed={asTable} onClick={() => setAsTable(!asTable)}>
            {asTable ? "Show chart" : "Show table"}
          </Button>
        )
      }
    >
      {isEmpty ? (
        <p className="py-6 text-muted-foreground">Nothing to show yet. This fills in as pickups are completed.</p>
      ) : asTable ? (
        <div className="max-h-72 overflow-y-auto">
          <Table className="tnum text-[0.9375rem]" aria-label={title}>
            <TableHeader>
              <TableRow>
                {heads.map((head, index) => (
                  <TableHead key={head} className={index ? "text-right" : ""}>
                    {head}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row[0]}>
                  {row.map((cell, index) => (
                    <TableCell key={heads[index]} className={index ? "text-right" : "whitespace-normal"}>
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        children
      )}
    </Panel>
  );
}
