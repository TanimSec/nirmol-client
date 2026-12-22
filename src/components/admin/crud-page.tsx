"use client";

import { EllipsisIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ListToolbar, type Filter } from "@/components/dashboard/list-toolbar";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { Pager } from "@/components/dashboard/pager";
import { ActiveBadge } from "@/components/dashboard/status-badge";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useApi, useSend } from "@/lib/use-api";
import { useListParams } from "@/lib/use-list-params";
import type { PageMeta } from "@/types/list";

export interface CrudFormProps<T> {
  item?: T;
  onSaved: () => void;
}

interface Row {
  id: string;
  name: string;
}

interface CrudPageProps<T extends Row> {
  title: string;
  text: string;
  /** Lower case, for sentences: "Add area", "Delete this area". */
  noun: string;
  path: string;
  search: string;
  sorts: Filter["options"];
  columns: Column<T>[];
  /** How this list stores "active", for the filter, the badge and the switch. */
  active: { param: string; on: string; off: string; is: (item: T) => boolean; body: (isActive: boolean) => object };
  deactivateText: (item: T) => string;
  Form: React.ComponentType<CrudFormProps<T>>;
  /** Shown in a dialog, or a page of its own. */
  view: { Details: React.ComponentType<{ item: T }> } | { href: (item: T) => string };
  afterChange?: () => Promise<void>;
}

type Open<T> = { kind: "create" } | { kind: "view" | "edit" | "status" | "delete"; item: T };

/** List, create, read, edit, deactivate and delete, shared by everything an admin manages. */
export function CrudPage<T extends Row>(props: CrudPageProps<T>) {
  const { noun, path, columns, active, view, Form } = props;
  const params = useListParams();
  const send = useSend();
  const query = useApi<T[], PageMeta>(`${path}${params.query()}`);
  const [open, setOpen] = useState<Open<T>>();
  const close = () => setOpen(undefined);
  const changed = () => props.afterChange?.() ?? Promise.resolve();
  const label = noun[0].toUpperCase() + noun.slice(1);

  const all: Column<T>[] = [
    ...columns,
    { head: "Status", cell: (item) => <ActiveBadge isActive={active.is(item)} /> },
    {
      head: "Actions",
      hideHead: true,
      align: "right",
      cell: (item) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label={`Actions for ${item.name}`}>
              <EllipsisIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {"href" in view ? (
              <DropdownMenuItem asChild className="h-11">
                <Link href={view.href(item)}>View details</Link>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem className="h-11" onSelect={() => setOpen({ kind: "view", item })}>
                View details
              </DropdownMenuItem>
            )}
            <DropdownMenuItem className="h-11" onSelect={() => setOpen({ kind: "edit", item })}>
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem className="h-11" onSelect={() => setOpen({ kind: "status", item })}>
              {active.is(item) ? "Deactivate" : "Activate"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" className="h-11" onSelect={() => setOpen({ kind: "delete", item })}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const item = open && "item" in open ? open.item : undefined;
  const isActive = item ? active.is(item) : false;
  const addButton = (
    <Button onClick={() => setOpen({ kind: "create" })}>
      <PlusIcon /> Add {noun}
    </Button>
  );

  return (
    <>
      <PageHeader title={props.title} text={props.text}>
        {addButton}
      </PageHeader>

      <div className="overflow-hidden rounded-lg border bg-card">
        <ListToolbar
          search={props.search}
          params={params}
          filters={[
            {
              param: active.param,
              label: "Status",
              all: "Active and inactive",
              options: [
                { value: active.on, label: "Active only" },
                { value: active.off, label: "Inactive only" },
              ],
            },
            { param: "sort", label: "Sort by", fallback: props.sorts[0].value, options: props.sorts },
          ]}
        />
        <Loaded query={query} skeleton={<TableSkeleton />}>
          {({ data, meta }) => (
            <div aria-busy={query.isPlaceholderData} className={query.isPlaceholderData ? "opacity-60 transition-opacity" : ""}>
              {data.length > 0 ? (
                <DataTable label={props.title} columns={all} rows={data} />
              ) : params.hasFilters || meta.page > 1 ? (
                <EmptyState title="Nothing matches" text="Change the search or the filters to see more." />
              ) : (
                <EmptyState title="Nothing here yet" text={props.text}>
                  {addButton}
                </EmptyState>
              )}
              <Pager meta={meta} onPage={(page) => params.set({ page: String(page) })} />
            </div>
          )}
        </Loaded>
      </div>

      <Dialog open={open?.kind === "create" || open?.kind === "edit" || open?.kind === "view"} onOpenChange={(next) => !next && close()}>
        <DialogContent className="max-h-[calc(100svh-2rem)] gap-6 overflow-y-auto sm:max-w-xl">
          <DialogHeader className="pr-12 text-left">
            <DialogTitle className="text-2xl">
              {open?.kind === "create" ? `Add ${noun}` : open?.kind === "edit" ? `Edit ${item?.name}` : item?.name}
            </DialogTitle>
            <DialogDescription className="sr-only">{label} form or details</DialogDescription>
          </DialogHeader>
          {open?.kind === "view" && item && "Details" in view && <view.Details item={item} />}
          {(open?.kind === "create" || open?.kind === "edit") && (
            <Form
              item={item}
              onSaved={() => {
                void changed();
                close();
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {item && (
        <ConfirmDialog
          open={open?.kind === "status"}
          onOpenChange={(next) => !next && close()}
          title={`${isActive ? "Deactivate" : "Activate"} ${item.name}?`}
          text={isActive ? props.deactivateText(item) : `This ${noun} can be used again right away.`}
          confirm={isActive ? "Deactivate" : "Activate"}
          busyLabel="Saving…"
          isDestructive={isActive}
          onConfirm={async () => {
            await send("PATCH", `${path}/${item.id}`, active.body(!isActive));
            await changed();
          }}
        />
      )}
      {item && (
        <ConfirmDialog
          open={open?.kind === "delete"}
          onOpenChange={(next) => !next && close()}
          title={`Delete ${item.name}?`}
          text={`This cannot be undone. Anything that appears in collection records cannot be deleted, only deactivated.`}
          confirm="Delete"
          busyLabel="Deleting…"
          isDestructive
          onConfirm={async () => {
            await send("DELETE", `${path}/${item.id}`);
            await changed();
          }}
        />
      )}
    </>
  );
}
