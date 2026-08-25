import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimatedIconProps {
  icon: LucideIcon;
  className?: string;
  containerClassName?: string;
  size?: number;
}

export const AnimatedIcon = ({
  icon: Icon,
  className,
  containerClassName,
  size = 24,
}: AnimatedIconProps) => {
  return (
    <div
      className={cn(
        "h-12 w-12 rounded-xl bg-[#301E5F]/10 dark:bg-[#FFE55B]/10 border border-[#301E5F]/20 dark:border-[#FFE55B]/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#301E5F]/20 dark:group-hover:bg-[#FFE55B]/20 transition-all duration-300",
        containerClassName
      )}
    >
      <Icon
        size={size}
        className={cn("text-[#301E5F] dark:text-[#FFE55B]", className)}
      />
    </div>
  );
};
