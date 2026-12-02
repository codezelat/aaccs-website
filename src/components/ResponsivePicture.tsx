import React from "react";

interface ResponsivePictureProps {
  slug: string;
  alt: string;
  widths?: number[];
  sizes?: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

export function ResponsivePicture({
  slug,
  alt,
  widths = [480, 768, 1200],
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px",
  width,
  height,
  priority = false,
  className = "",
  imgClassName = "",
}: ResponsivePictureProps) {
  const srcSet = widths.map((w) => `/media/${slug}-${w}.webp ${w}w`).join(", ");
  const fallbackWidth = widths[widths.length - 1];

  return (
    <div className={`relative overflow-hidden rounded-[12px] bg-[#0B1427]/5 ${className}`}>
      <picture>
        <source type="image/webp" srcSet={srcSet} sizes={sizes} />
        <img
          src={`/media/${slug}-${fallbackWidth}.webp`}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className={`block h-auto w-full object-cover ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
