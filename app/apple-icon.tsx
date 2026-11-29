import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same mark as public/favicon.svg — iOS ignores SVG favicons, so it needs a PNG. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg xmlns="http://www.w3.org/2000/svg" width={size.width} height={size.height} viewBox="0 0 64 64">
        <rect width="64" height="64" fill="#243227" />
        <path d="M32 5 L37 24 L52 12 L40 27 L59 32 L40 37 L52 52 L37 40 L32 59 L27 40 L12 52 L24 37 L5 32 L24 27 L12 12 L27 24Z" fill="#d4ff3a" />
        <rect x="27" y="27" width="10" height="10" rx="1" fill="#e08a2c" transform="rotate(45 32 32)" />
      </svg>
    ),
    { ...size },
  );
}
