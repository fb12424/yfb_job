type ScreenshotPlaceholderProps = {
  label: string;
  caption?: string;
  aspect?: "wide" | "phone";
};

export function ScreenshotPlaceholder({
  label,
  caption,
  aspect = "wide",
}: ScreenshotPlaceholderProps) {
  return (
    <figure className="not-prose my-10 sm:my-12">
      <div
        className={
          aspect === "phone"
            ? "mx-auto flex aspect-[3/4] w-full max-w-sm items-center justify-center rounded-xl border border-dashed border-line bg-card"
            : "flex aspect-[3/2] w-full items-center justify-center rounded-xl border border-dashed border-line bg-card"
        }
      >
        <div className="px-6 text-center">
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted"
            aria-hidden
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="8.5" cy="9.5" r="1.5" />
              <path d="m21 15-5-5L5 20" />
            </svg>
          </span>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Screenshot pending
          </p>
          <p className="mt-2 text-sm font-medium text-ink">{label}</p>
          <p className="mt-1 text-xs text-muted">待补充真实截图</p>
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-xs leading-5 text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
