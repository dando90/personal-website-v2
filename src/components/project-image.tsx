"use client";

import Image, { type ImageLoader } from "next/image";

const availableWidths = [480, 800, 1200] as const;

const projectImageLoader: ImageLoader = ({ src, width }) => {
  const basePath = src.replace(/\.(?:avif|jpe?g|png|webp)$/i, "");
  const widthVariant = availableWidths.find((size) => size >= width) ?? 1200;

  return `${basePath}-${widthVariant}.webp`;
};

export default function ProjectImage({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  const isSvg = src.endsWith(".svg");

  return (
    <Image
      alt={alt}
      className="object-contain"
      fill
      loader={isSvg ? undefined : projectImageLoader}
      sizes={sizes}
      src={src}
      unoptimized={isSvg}
    />
  );
}
