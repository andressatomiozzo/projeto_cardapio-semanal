import type { LucideIcon } from "lucide-react";
import React from "react";

type IButton = React.ComponentProps<"button"> & {
  icon: LucideIcon;
  text: string;
  className?: string;
};

const Button = ({ icon: Icon, text, className, ...props }: IButton) => {
  return (
    <button className={`flex items-center gap-2 py-2 px-4 rounded-xl border cursor-pointer ${className}`} {...props}>
      <Icon className="size-4" />
      {text}
    </button>
  );
};

export default Button;
