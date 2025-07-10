"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface FallbackImageProps {
  src?: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
}

export default function FallbackImage({
  src,
  alt,
  fallbackSrc = "/assets/images/p1.png",
  className,
  fill,
  width,
  height,
}: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(fallbackSrc);

  console.log("src", src);
  console.log("imgsrc", imgSrc);

  useEffect(() => {
    const isInvalid =
      !src ||
      typeof src !== "string" ||
      src.trim() === "" ||
      src.includes("undefined") ||
      src.includes("null") ||
      (!src.startsWith("/") && !src.startsWith("http"));
    if (isInvalid) {
      setImgSrc(fallbackSrc);
    } else {
      setImgSrc(src);
    }
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <Image
      src={imgSrc}
      alt={alt}
      onError={handleError}
      className={className}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
    />
  );
}
