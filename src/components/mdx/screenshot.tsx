import Image from "next/image";

type ScreenshotProps = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  variant?: "wide" | "phone";
};

export function Screenshot({
  src,
  alt,
  caption,
  width = 1536,
  height = 1024,
  priority = false,
  variant = "wide",
}: ScreenshotProps) {
  const isPhone = variant === "phone";

  return (
    <figure className="not-prose my-10 sm:my-12">
      <div
        className={
          isPhone
            ? "mx-auto max-w-sm overflow-hidden rounded-xl border border-line bg-card"
            : "overflow-hidden rounded-xl border border-line bg-card"
        }
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={
            isPhone
              ? "(max-width: 640px) 100vw, 384px"
              : "(max-width: 768px) 100vw, 720px"
          }
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-xs leading-5 text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
