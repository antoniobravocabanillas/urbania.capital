import { cn } from "@/lib/utils";

export function UrbaniaLogo({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="urbania-mark" aria-hidden="true">
        <span className="urbania-mark-left" />
        <span className="urbania-mark-center" />
        <span className="urbania-mark-right" />
      </div>
      {!compact ? (
        <div className="leading-none">
          <p className="urbania-wordmark">URBANIA</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="h-px w-8 bg-[#E6AA35]" />
            <p className="urbania-submark">CAPITAL</p>
            <span className="h-px w-8 bg-[#E6AA35]" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
