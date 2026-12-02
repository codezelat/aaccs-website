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
  caption?: string;
  captionVariant?: "below" | "overlay" | "below-dark";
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
  caption,
  captionVariant = "below",
}: ResponsivePictureProps) {
  const srcSet = widths.map((w) => `/media/${slug}-${w}.webp ${w}w`).join(", ");
  const fallbackWidth = widths[widths.length - 1];

  return (
    <figure className={`relative m-0 ${className}`}>
      <div className="relative overflow-hidden rounded-[12px] bg-[#0B1427]/5">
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
        {caption && captionVariant === "overlay" && (
          <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded bg-[#0B1427]/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/85 backdrop-blur-xs">
            {caption}
          </figcaption>
        )}
      </div>
      {caption && captionVariant === "below" && (
        <figcaption className="mt-2.5 text-[12px] leading-[1.45] text-[#50627A]">
          {caption}
        </figcaption>
      )}
      {caption && captionVariant === "below-dark" && (
        <figcaption className="mt-2.5 text-[12px] leading-[1.45] text-white/60">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
