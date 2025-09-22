import React, { useState } from "react";
import type { InputFieldProps } from "./InputField.types";

export function InputField({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
}: InputFieldProps) {
  const [internalValue, setInternalValue] = useState(value ?? "");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(e.target.value);
    onChange?.(e);
  };

  const variantClasses = {
    filled: "bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-blue-400",
    outlined: "border border-gray-400 focus:ring-2 focus:ring-blue-400",
    ghost: "border-b border-gray-400 focus:ring-1 focus:ring-blue-400 rounded-none",
  };

  const sizeClasses = {
    sm: "text-sm px-2 py-1",
    md: "text-base px-3 py-2",
    lg: "text-lg px-4 py-3",
  };

  return (
    <div className="flex flex-col space-y-1 w-full max-w-sm">
      {label && <label className="font-medium text-gray-700">{label}</label>}
      <div className="relative flex items-center">
        <input
          type={label?.toLowerCase().includes("password") && !showPassword ? "password" : "text"}
          value={internalValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full rounded-md outline-none transition duration-200
            ${variantClasses[variant]}
            ${sizeClasses[size]}
            ${disabled ? "bg-gray-200 cursor-not-allowed text-gray-500" : ""}
            ${invalid ? "border-red-500 focus:ring-red-300" : ""}
          `}
        />

        {/* Clear button */}
        {internalValue && !disabled && (
          <button
            type="button"
            className="absolute right-9 text-gray-400 hover:text-gray-600 text-sm"
            onClick={() => setInternalValue("")}
          >
            ✕
          </button>
        )}

        {/* Password toggle */}
        {label?.toLowerCase().includes("password") && (
          <button
            type="button"
            className="absolute right-2 text-gray-500 hover:text-gray-700 text-sm"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        )}
      </div>

      {invalid && errorMessage ? (
        <p className="text-sm text-red-500">{errorMessage}</p>
      ) : helperText ? (
        <p className="text-sm text-gray-500">{helperText}</p>
      ) : null}
    </div>
  );
}
