import Link from "next/link";

export function Logo({ light = false, size = "md" }: { light?: boolean; size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-7 w-7 text-[10px] rounded-lg" : "h-8 w-8 text-xs rounded-[9px]";
  return (
    <Link href="/" className="inline-flex items-center gap-2.5">
      <span className={`inline-flex items-center justify-center bg-primary font-display font-extrabold text-white ${box}`}>
        사
      </span>
      <span className={`font-display font-extrabold tracking-tight ${light ? "text-white" : "text-ink"} ${size === "sm" ? "text-[15px]" : "text-lg"}`}>
        사장로그
      </span>
    </Link>
  );
}

export const Brand = Logo;
export const BrandMark = Logo;
export const BrandLink = Logo;
