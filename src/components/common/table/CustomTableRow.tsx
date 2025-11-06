import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { Action, Column } from "@/types/Table";

type CustomTableRowProps<T extends Record<string, any>> = {
  columns: Column<T>[];
  row: T;
  actions: Action<T>[];
};

function CustomTableRow<T extends Record<string, any>>({
  columns,
  row,
  actions,
}: CustomTableRowProps<T>) {
  return (
    <TableRow className="">
      {columns.map((col) => (
        <TableCell
          key={col.key.toString()}
          className={cn("py-5 max-w-[200px] whitespace-normal", col.className)}
        >
          {col.cell ? col.cell(row[col.key], row) : row[col.key]}
        </TableCell>
      ))}
    </TableRow>
  );
}

export default CustomTableRow;
