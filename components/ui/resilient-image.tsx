"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";

interface ResilientImageProps extends Omit<ImageProps, "src" | "onError"> {
  src: string;
  fallbackSrc: string;
}

/**
 * `next/image` wrapper that falls back to a local verified WebP whenever a
 * remote upload (Convex storage or avatar CDN) fails or returns 404, and serves
 * local `/images/` WebPs directly without optimizer roundtrip overhead.
 */
export function ResilientImage({
  src,
  fallbackSrc,
  unoptimized,
  alt,
  ...props
}: ResilientImageProps) {
  const [activeSrc, setActiveSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setActiveSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  const isLocal = activeSrc.startsWith("/");

  return (
    <Image
      {...props}
      src={activeSrc}
      alt={alt}
      unoptimized={unoptimized ?? isLocal}
      onError={() => {
        if (activeSrc !== fallbackSrc) {
          setActiveSrc(fallbackSrc);
        }
      }}
    />
  );
}
