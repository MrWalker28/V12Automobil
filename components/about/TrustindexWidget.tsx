"use client";

import { useEffect, useRef } from "react";

const TRUSTINDEX_SRC =
  "https://cdn.trustindex.io/loader.js?d2253888013f336ab6763a5a997";

// Trustindex's loader locates itself via document.currentScript to decide
// where to inject the widget, so the <script> tag must be a real DOM child
// of this container — next/script relocates tags to <body>, which breaks
// that self-positioning and makes the widget render nowhere visible.
export default function TrustindexWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const script = document.createElement("script");
    script.src = TRUSTINDEX_SRC;
    script.async = true;
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return <div ref={containerRef} />;
}
