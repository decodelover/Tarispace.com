import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-[46rem]", align === "center" && "mx-auto text-center")}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-balance font-sans text-[clamp(2rem,3.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-[42rem] text-[0.95rem] leading-7 text-muted-foreground sm:text-base sm:leading-7",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
