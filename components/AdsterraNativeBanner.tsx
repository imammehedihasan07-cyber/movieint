"use client";

import { useEffect, useRef } from "react";

export default function AdsterraNativeBanner() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const adDiv = document.createElement("div");
    adDiv.id = "container-fdf6a85627e23ab4ac497f0e64b6be8a";

    const script = document.createElement("script");
    script.async = true;
    script.fetchPriority = "high";
    script.setAttribute("data-cfasync", "false");
    script.src = "https://bancadeltempoidea.org/21/fdf6a85627e23ab4ac497f0e64b6be8a";

    container.appendChild(adDiv);
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <div className="my-6 w-full flex justify-center">
      <div ref={containerRef} className="w-full" />
    </div>
  );
}
