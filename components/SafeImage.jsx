"use client";
import { useEffect, useRef, useState } from "react";

// Image qui ne casse pas la page si le fichier est absent.
export default function SafeImage({ src, alt, className, style, eager = false, fallback = null, onFail }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  function fail() {
    setFailed(true);
    if (onFail) onFail();
  }

  // Cas où l'erreur survient avant l'hydratation de React
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) fail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  if (failed) return fallback;
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      style={style}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
      onError={fail}
    />
  );
}


