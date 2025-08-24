import React from "react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  noPadding?: boolean;
}

const BentoCard: React.FC<BentoCardProps> = ({
  children,
  className,
  onClick,
  noPadding,
}) => {
  return (
    <div
      className={cn(
        "bg-white/80 dark:bg-[#1D1D1D] backdrop-blur-sm",
        "border border-zinc-200/60 dark:border-zinc-800/60",
        "rounded-4xl h-full transition-all duration-300",
        "hover:border-zinc-400 hover:bg-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-900",
        "group",
        !noPadding && "p-6",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default BentoCard;
