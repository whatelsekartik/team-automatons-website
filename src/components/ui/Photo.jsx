"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCloudinaryUrl } from "@/lib/cloudinary";

/** Original file under /public, used when the Cloudinary copy is unavailable. */
function publicPath(src) {
  if (src.startsWith("http") || src.startsWith("//")) return null;
  return encodeURI(src.startsWith("/") ? src : `/${src}`);
}

/**
 * Optimised photograph that fills its (positioned) parent.
 * Failure chain: Cloudinary transform -> original file in /public -> glass placeholder.
 * Blank paths degrade to the placeholder. `fallback={null}` renders an empty surface.
 */
export default function Photo({
  src,
  alt = "",
  sizes = "100vw",
  priority = false,
  transform = "w_1200",
  className,
  imgClassName,
  fit = "cover",
  position = "center",
  fallback,
  fallbackLabel = "Photograph not available",
}) {
  const [failures, setFailures] = useState({ src: null, count: 0 });
  const cleaned = typeof src === "string" ? src.trim() : "";
  const failCount = failures.src === cleaned ? failures.count : 0;

  let url = null;
  if (cleaned && failCount === 0) url = getCloudinaryUrl(cleaned, transform);
  else if (cleaned && failCount === 1) url = publicPath(cleaned);

  function handleError() {
    setFailures((previous) => ({
      src: cleaned,
      count: (previous.src === cleaned ? previous.count : 0) + 1,
    }));
  }

  if (!url) {
    if (fallback === null) {
      return <div aria-hidden="true" className={cn("relative h-full w-full overflow-hidden", className)} />;
    }
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel}
        className={cn(
          "relative flex h-full w-full items-center justify-center overflow-hidden bg-graphite-2/80",
          className,
        )}
      >
        {fallback ?? (
          <div className="flex flex-col items-center gap-3 px-6 text-center text-mist">
            <ImageOff className="size-6 opacity-70" strokeWidth={1.5} aria-hidden="true" />
            <span className="t-meta">{fallbackLabel}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <Image
        key={url}
        src={url}
        alt={alt}
        fill
        unoptimized
        priority={priority}
        sizes={sizes}
        onError={handleError}
        className={cn("transition-[transform,opacity] duration-[1.4s] ease-expo", imgClassName)}
        style={{ objectFit: fit, objectPosition: position }}
      />
    </div>
  );
}
