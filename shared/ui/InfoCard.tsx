// shared/ui/MainCard.tsx
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/Button";
import { ReactNode } from "react";

type CardVariant = "horizontal" | "vertical" | "small";

interface MainCardProps {
  variant?: CardVariant;
  title: string;
  description?: string;
  subtitle?: string;
  pic?: ReactNode;      // картинка / иконка
  buttonText?: string;
  href?: string;
  className?: string;
}

export function MainCard({
  variant = "horizontal",
  title,
  description,
  subtitle,
  pic,
  buttonText = "Подробнее",
  href = "#",
  className,
}: MainCardProps) {
  return (  
    <div
      className={cn(
        "bg-gray-100 rounded-[20px] overflow-hidden flex relative min-h-[300px]",
        variant === "horizontal" && "flex flex-col md:flex-row items-center gap-6 p-6",
        variant === "vertical" && "flex-col p-6 text-center",
        variant === "small" && "flex-col p-4 text-sm",
        className
      )}
    >
      <div className={cn("flex-1", variant === "horizontal" ? "" : "")}>
        <h3 className="text-[28px] text-gray-400 font-bold mb-2">{title}</h3>
        {description && <p className="text-gray-300 text-[18px] mb-2">{description}</p>}
        {subtitle && <p className="text-gray-400 text-[36px] font-regular mb-4">{subtitle}</p>}
        {buttonText && <Button withArrow= {true} variant="green" href={href} className="w-[200px] text-[18px]">{buttonText}</Button>}
      </div>

      {pic && (
        <div className={cn(variant === "horizontal" ? "flex-1 md:max-w-1/2" : "mb-4")}>
          {pic}
        </div>
      )}
    </div>
  );
}
