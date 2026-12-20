"use client";
import SafeImage from "./SafeImage";

function initials(name) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Photo de profil ronde. Si la photo est absente, affiche vos initiales.
export default function Avatar({ src, name, alt = "", position = "center", className = "" }) {
  const fallback = (
    <span
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-line font-display text-muted"
    >
      {initials(name)}
    </span>
  );

  return (
    <span className={`relative inline-block shrink-0 overflow-hidden rounded-full border border-line bg-line ${className}`}>
      <SafeImage
        src={src}
        alt={alt}
        eager
        style={{ objectPosition: position }}
        className="h-full w-full object-cover"
        fallback={fallback}
      />
    </span>
  );
}
