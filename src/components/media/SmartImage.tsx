import { ImgHTMLAttributes, useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** classes for the wrapper element */
  wrapperClassName?: string;
  /** shown instead of the image when loading fails */
  fallbackLabel?: string;
  /** rounded style applied to skeleton/fallback so it matches the image */
  rounded?: string;
}

/**
 * Image with a loading skeleton and a graceful fallback placeholder
 * when the file cannot be fetched (missing asset, offline, blocked host).
 */
export function SmartImage({
  src,
  alt,
  className,
  wrapperClassName,
  fallbackLabel = "Image unavailable",
  rounded = "rounded-2xl",
  ...rest
}: SmartImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <div className={cn("relative overflow-hidden", rounded, wrapperClassName)}>
      {status === "loading" && (
        <div
          className={cn(
            "absolute inset-0 animate-pulse bg-[color:var(--muted,#EFEFEF)]",
            rounded
          )}
          aria-hidden="true"
        />
      )}

      {status === "error" ? (
        <div
          role="img"
          aria-label={alt}
          className={cn(
            "flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F0F0F0] text-[#4A4A4A] border border-[#D0D0D0]",
            rounded,
            className
          )}
        >
          <ImageOff className="h-6 w-6 opacity-60" />
          <span className="text-xs px-4 text-center">{fallbackLabel}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cn(
            "transition-opacity duration-500",
            status === "loaded" ? "opacity-100" : "opacity-0",
            className
          )}
          {...rest}
        />
      )}
    </div>
  );
}
