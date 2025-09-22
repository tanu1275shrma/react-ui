import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";
import type { Column } from "./DataTable.types";

interface User {
  id: number;
  name: string;
  email: string;
}

const sampleData: User[] = [
  { id: 1, name: "Tania Sharma", email: "tania@example.com" },
  { id: 2, name: "Aryan Sharma", email: "aryan@example.com" },
  { id: 3, name: "Rahul Kumar", email: "rahul@example.com" },
];

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email", sortable: true },
];

const meta: Meta<typeof DataTable<User>> = {
  title: "Components/DataTable",
  component: DataTable<User>,
  tags: ["autodocs"],
  parameters: {
    docs: {},
  },
};

export default meta;
type Story = StoryObj<typeof DataTable<User>>;

// ✅ Default table
export const Default: Story = {
  args: {
    data: sampleData,
    columns,
  },
};

// ✅ Empty state
export const Empty: Story = {
  args: {
    data: [],
    columns,
  },
};

// ✅ Loading state
export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true,
  },
};

// ✅ Selectable rows
export const Selectable: Story = {
  args: {
    data: sampleData,
    columns,
    selectable: true,
    onRowSelect: (rows: User[]) => {
      console.log("Selected rows:", rows);
    },
  },
};

// ✅ Sortable
export const Sortable: Story = {
  args: {
    data: sampleData,
    columns,
  },
};
