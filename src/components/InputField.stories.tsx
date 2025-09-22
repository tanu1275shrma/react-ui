import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
    helperText: "This is a helper text",
  },
};

export const Error: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    invalid: true,
    errorMessage: "Invalid email address",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled Input",
    placeholder: "Can't type here",
    disabled: true,
  },
};

export const Password: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
  },
};

export const Variants: Story = {
  render: () => (
    <div className="space-y-4">
      <InputField label="Filled" placeholder="Type here" variant="filled" />
      <InputField label="Outlined" placeholder="Type here" variant="outlined" />
      <InputField label="Ghost" placeholder="Type here" variant="ghost" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <InputField label="Small" placeholder="Small size" size="sm" />
      <InputField label="Medium" placeholder="Medium size" size="md" />
      <InputField label="Large" placeholder="Large size" size="lg" />
    </div>
  ),
};
