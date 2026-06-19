import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "blue" | "green" | "purple" | "amber";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-white/5 border-white/10 text-[#A1A1AA]",
    blue: "bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#3B82F6]",
    green: "bg-[#10B981]/10 border-[#10B981]/20 text-[#10B981]",
    purple: "bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]",
    amber: "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
