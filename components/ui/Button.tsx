import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost";
}

export default function Button({
  children,
  className = "",
  variant = "default",
  ...props
}: ButtonProps) {
  const baseStyle =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition duration-200";

  const variants = {
    default: "bg-white text-black hover:bg-white/90",
    ghost: "bg-transparent border border-white/10 text-white hover:bg-white/10",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}