"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AnchorNavigation() {

  const pathname = usePathname();

  useEffect(() => {

    let timer: number | undefined;

    function navigateToHash(hash: string) {

      if (!hash || hash === "#") return;

      let id: string;

      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }

      window.clearTimeout(timer);

      timer = window.setTimeout(() => {

        const target = document.getElementById(id);

        if (!target) return;

        const header = document.querySelector("header");

        const offset = header
          ? header.getBoundingClientRect().height + 16
          : 100;

        const top =
          target.getBoundingClientRect().top +
          window.scrollY -
          offset;

        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
          top: Math.max(0, top),
          behavior: reduced ? "instant" : "smooth",
        });

      }, 450);

    }

    function handleClick(event: MouseEvent) {

      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");

      if (!(link instanceof HTMLAnchorElement)) return;

      if (
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
      ) return;

      const url = new URL(link.href);

      const normalize = (path: string) =>
        path.replace(/\/+$/, "") || "/";

      if (
        url.origin !== window.location.origin ||
        normalize(url.pathname) !==
          normalize(window.location.pathname) ||
        url.search !== window.location.search ||
        !url.hash
      ) return;

      if (!document.getElementById(
        decodeURIComponent(url.hash.slice(1))
      )) return;

      event.preventDefault();

      if (window.location.hash !== url.hash) {
        window.history.pushState(null, "", url.hash);
      }

      navigateToHash(url.hash);

    }

    function handleHashChange() {
      navigateToHash(window.location.hash);
    }

    document.addEventListener(
      "click",
      handleClick,
      true
    );

    window.addEventListener(
      "hashchange",
      handleHashChange
    );

    if (window.location.hash) {
      navigateToHash(window.location.hash);
    }

    return () => {

      window.clearTimeout(timer);

      document.removeEventListener(
        "click",
        handleClick,
        true
      );

      window.removeEventListener(
        "hashchange",
        handleHashChange
      );

    };

  }, [pathname]);

  return null;
}
