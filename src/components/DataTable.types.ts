// src/components/DataTable/DataTable.types.ts
export interface Column<T> {
  key: string; // Unique key for column
  title: string; // Column header
  dataIndex: keyof T; // Which field of T to show
  sortable?: boolean; // Optional: is column sortable
}

export interface DataTableProps<T extends { id: string | number }> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}
