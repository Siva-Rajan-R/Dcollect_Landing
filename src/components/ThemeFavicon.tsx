"use client";

import { useEffect } from "react";
import darkIcon from "../../public/dcollect-icon-dark.png";

export function ThemeFavicon() {
  useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const lightHref = favicon?.getAttribute("href");
    if (!favicon || !lightHref) return;

    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const updateFavicon = () => {
      favicon.setAttribute("href", preference.matches ? darkIcon.src : lightHref);
    };

    updateFavicon();
    preference.addEventListener("change", updateFavicon);
    return () => {
      preference.removeEventListener("change", updateFavicon);
      favicon.setAttribute("href", lightHref);
    };
  }, []);

  return null;
}
