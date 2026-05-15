// ─── Reusable Input Component ──────────────────────────────────────────────────
// Concept #11: Reusable Input Component
// Concept #2 : Functional Components with Props
// Concept #4 : Event Handling with Types

import type { InputProps } from "../../types/input";

const Input = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  helperText,
  disabled = false,
  required = false,
  id,
}: InputProps) => {

  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-bold uppercase tracking-widest text-[#94a3b8] flex items-center gap-1"
        >
          {label}
          {required && <span className="text-red-400 text-lg leading-[0]">*</span>}
        </label>
      )}

      {/* Input Field */}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`w-full bg-[#020617] border border-white/10 text-white p-4 rounded-xl outline-none transition-all duration-300 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 placeholder:text-[#475569] ${
          error ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/10" : ""
        } disabled:opacity-50 disabled:cursor-not-allowed`}
      />

      {/* Error Message */}
      {error && (
        <span className="text-xs font-bold text-red-400 flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
          <span className="text-sm">⚠</span> {error}
        </span>
      )}

      {/* Helper Text */}
      {!error && helperText && (
        <span className="text-xs text-[#475569] font-medium">
          {helperText}
        </span>
      )}
    </div>
  );
};

export default Input;
