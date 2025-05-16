import React from "react";

interface ImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Custom Image component that works as a replacement for Next.js Image
 * in a Vite environment
 */
const Image: React.FC<ImageProps> = ({
  src,
  alt,
  width,
  height,
  className,
  ...props
}) => {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={{
        maxWidth: "100%",
        height: "auto",
        objectFit: "contain",
      }}
      {...props}
    />
  );
};

export default Image;
