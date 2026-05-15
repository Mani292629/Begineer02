// ─── Reusable Button Component ────────────────────────────────────────────────
// Concept #10: Reusable Button Component
// Concept #2 : Functional Components with Props
// Concept #4 : Event Handling with Types

import type { ButtonProps } from "../../types/button";

const Button = ({
  label,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  fullWidth = false,
  onClick,
}: ButtonProps) => {

  const baseStyles = "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 hover:brightness-110",
    secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
    danger: "bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const finalClasses = `
    ${baseStyles} 
    ${variants[variant]} 
    ${sizes[size]} 
    ${fullWidth ? "w-full" : ""}
  `.trim();

  return (
    <button
      type={type}
      className={finalClasses}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
