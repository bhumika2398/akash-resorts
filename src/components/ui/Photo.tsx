import Image from "next/image";
import { media, type MediaId } from "@/data/media";
import { cn } from "@/lib/utils";

interface PhotoProps {
  id: MediaId;
  sizes: string;
  className?: string;
  /** Above the fold: load immediately with high priority. */
  eager?: boolean;
  parallax?: boolean;
  decorative?: boolean;
  quality?: 60 | 90;
}

/** A cropped photograph that fills its own frame. */
export default function Photo({ id, sizes, className, eager, parallax, decorative, quality = 60 }: PhotoProps) {
  const asset = media(id);
  const image = (
    <Image
      src={asset.src}
      alt={decorative ? "" : asset.alt}
      fill
      sizes={sizes}
      quality={quality}
      placeholder="blur"
      blurDataURL={asset.blur}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
  return (
    <div className={cn("frame", className)}>
      {parallax ? <div className="parallax">{image}</div> : image}
    </div>
  );
}
