import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand-mark.png"
      alt=""
      width={128}
      height={128}
      aria-hidden="true"
      className={cn("select-none object-contain", className)}
    />
  );
}