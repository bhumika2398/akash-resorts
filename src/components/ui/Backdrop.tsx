import Image from "next/image";
import { media, type MediaId } from "@/data/media";
import { cn } from "@/lib/utils";

/** Decorative background picture; the parent supplies the tonal overlay. */
export default function Backdrop({
  id,
  eager,
  shade,
}: {
  id: MediaId;
  eager?: boolean;
  shade?: boolean;
}) {
  const asset = media(id);
  return (
    <div className={cn("backdrop", shade && "backdrop-shade")} aria-hidden="true">
      <Image
        preload={eager}
        src={asset.src}
        alt=""
        fill
        sizes="100vw"
        quality={45}
        fetchPriority={eager ? "high" : "auto"}
      />
    </div>
  );
}
