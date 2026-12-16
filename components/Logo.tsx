import Image from "next/image";
import Link from "next/link";

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="ALISA PR home" className={`inline-flex items-center ${className}`}>
      <Image
        src={light ? "/logo-alisa-pr-light.png" : "/logo-alisa-pr.png"}
        alt="ALISA PR"
        width={104}
        height={41}
        priority={!light}
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  );
}
