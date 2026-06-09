// components/Button.tsx
import Link from "next/link";
import { ReactNode, MouseEvent } from "react";

interface ButtonProps {
  href?: string;
  text: string | ReactNode;
  variant?: "primary" | "secondary" | "outline";
  fullWidth?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  type?: "link" | "button" | "submit";
}

export default function Button({
  href,
  text,
  variant = "primary",
  fullWidth = false,
  onClick,
  type = "link",
}: ButtonProps) {
  const baseClasses = `inline-flex items-center justify-center px-6 py-3 rounded-md font-medium transition-colors ${
    fullWidth ? "w-full" : ""
  }`;

  const variantClasses = {
    primary: "bg-orange-500 hover:bg-orange-600 text-white",
    secondary: "bg-blue-800 hover:bg-blue-900 text-white",
    outline:
      "bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white",
  };

  const buttonClasses = `${baseClasses} ${
    variantClasses[variant] || variantClasses.primary
  }`;

  if (type === "button" || type === "submit") {
    return (
      <button onClick={onClick} className={buttonClasses} type={type}>
        {text}
      </button>
    );
  }

  return (
    <Link href={href || "#"} className={buttonClasses}>
      {text}
    </Link>
  );
}
