"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

interface AppImageProps
  extends Omit<
    ImageProps,
    "src" | "alt" | "width" | "height" | "fill" | "className" | "priority"
  > {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  fallbackText?: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}
export default function AppImage({
  src,
  alt,
  width,
  height,
  fill = false,
  fallbackText,
  className = "",
  containerClassName = "",
  priority = false,
  ...props
}: AppImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    const initials = (fallbackText || alt || "EX")
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    return (
      <div
        role="img"
        aria-label={alt}
        style={!fill && width && height ? { width, height } : undefined}
        className={`flex items-center justify-center bg-indigo-100 text-xs font-semibold text-brand ${containerClassName} ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        priority={priority}
        onError={() => setHasError(true)}
        className={className}
        {...props}
      />
    </div>
  );
}