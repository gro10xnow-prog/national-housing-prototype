"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  wrapperClassName?: string;
}

export default function SafeImage({
  src,
  alt,
  fallbackSrc = "/assets/hero-dhaka-dusk.webp",
  className = "",
  wrapperClassName = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  fill = false,
  width,
  height,
  ...props
}: SafeImageProps) {
  const isLocalPhoto = typeof src === "string" && (src.startsWith("/images/") || src.startsWith("/assets/"));
  const [imgSrc, setImgSrc] = useState(src);
  const [loading, setLoading] = useState(!isLocalPhoto);

  return (
    <div
      className={`relative overflow-hidden ${fill ? "w-full h-full" : "inline-block"} ${wrapperClassName}`}
    >
      {loading && (
        <div className="absolute inset-0 bg-slate-200/70 animate-pulse z-10 pointer-events-none" />
      )}
      <Image
        {...props}
        src={imgSrc}
        alt={alt || "National Housing Finance PLC"}
        sizes={sizes}
        priority={priority || isLocalPhoto}
        loading="eager"
        unoptimized
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        className={`${className} ${loading ? "opacity-90" : "opacity-100"} transition-opacity duration-300`}
        onLoad={() => setLoading(false)}
        onError={() => {
          if (imgSrc !== fallbackSrc) {
            setImgSrc(fallbackSrc);
          }
          setLoading(false);
        }}
      />
    </div>
  );
}
