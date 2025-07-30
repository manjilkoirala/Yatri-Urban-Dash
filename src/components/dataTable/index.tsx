"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../ui/button";
import SearchInput from "@/hooks/debounce-search";

interface DataTableProps<TData extends object, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  showPagination?: boolean;
  pageCount?: number;
  pageSize?: number;
  pageIndex?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  setSearchQuery?: (query: string) => void;
  searchPlaceHolder?: string;
}

export function DataTable<TData extends object, TValue>({
  columns,
  data,
  showPagination = true,
  pageCount = 1,
  pageSize = 10,
  pageIndex = 0,
  totalItems = data.length,
  onPageChange = () => null,
  onPageSizeChange = () => null,
  setSearchQuery,
  searchPlaceHolder,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    pageCount: showPagination ? pageCount : 1,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    state: {
      pagination: {
        pageIndex: showPagination ? pageIndex : 0,
        pageSize: showPagination ? pageSize : data.length,
      },
      sorting,
    },
    onPaginationChange: (updater: any) => {
      if (typeof updater === "function") {
        const newPagination = updater({
          pageIndex,
          pageSize,
        });
        onPageChange(newPagination.pageIndex);
        onPageSizeChange(newPagination.pageSize);
      }
    },
    manualPagination: showPagination,
    getCoreRowModel: getCoreRowModel(),
  });

  // Generate page numbers to show
  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    const lastPage = pageCount;

    for (
      let i = Math.max(2, pageIndex - delta);
      i <= Math.min(lastPage - 1, pageIndex + delta);
      i++
    ) {
      range.push(i);
    }

    if (pageIndex - delta > 0) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (pageIndex + delta < lastPage - 1) {
      rangeWithDots.push("...", lastPage);
    } else if (lastPage > 1) {
      rangeWithDots.push(lastPage);
    }

    return rangeWithDots;
  };

  return (
    <div className="space-y-4">
      {setSearchQuery && (
        <SearchInput
          setSearchQuery={setSearchQuery}
          placeholder={searchPlaceHolder}
        />
      )}
      <div className="w-full overflow-x-auto rounded-md border">
        <Table className="min-w-full table-auto">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup: any) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header: any) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="bg-white">
            {table?.getRowModel()?.rows?.length ? (
              table.getRowModel().rows.map((row: any) => (
                <React.Fragment key={row.id}>
                  <TableRow>
                    {row.getVisibleCells().map((cell: any) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                  {"subRows" in row.original &&
                    Array.isArray(row.original.subRows) &&
                    row.original.subRows.map((subRow: any, subIdx: number) => (
                      <TableRow
                        key={`${row.id}-sub-${subIdx}`}
                        className="bg-muted/50 text-sm"
                      >
                        {columns.map((col, idx) => {
                          if (
                            "accessorKey" in col &&
                            typeof col.accessorKey === "string"
                          ) {
                            const value = subRow[col.accessorKey];
                            return (
                              <TableCell key={col.accessorKey}>
                                <span className="block">{value ?? "—"}</span>
                              </TableCell>
                            );
                          }
                          return (
                            <TableCell key={`col-${idx}`}>
                              <span className="block">—</span>
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    ))}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {showPagination && (
        <div className="flex flex-wrap items-center justify-between gap-4 px-2 pb-4">
          <div className="flex items-center space-x-6">
            <p className="text-sm text-gray-700">
              Showing {pageIndex * pageSize + 1} to{" "}
              {Math.min((pageIndex + 1) * pageSize, totalItems)} of {totalItems}{" "}
              results
            </p>
            <Select
              value={String(pageSize)}
              onValueChange={(value: any) => onPageSizeChange(Number(value))}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select rows per page" />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 30, 40, 50, 100].map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size} rows per page
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pageIndex - 1)}
              disabled={pageIndex === 0}
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </Button>

            <div className="md:flex hidden items-center space-x-2">
              {getPageNumbers().map((pageNum, idx) => (
                <div key={idx}>
                  {pageNum === "..." ? (
                    <span className="px-2">...</span>
                  ) : (
                    <Button
                      variant={
                        pageIndex + 1 === pageNum ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => onPageChange(Number(pageNum) - 1)}
                    >
                      {pageNum}
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pageIndex + 1)}
              disabled={pageIndex >= pageCount - 1}
            >
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
