/** In-page scroll that works even when the hash is already active. */

const HEADER_OFFSET = 80;

type LenisLike = {
  scrollTo: (
    target: HTMLElement | number | string,
    options?: { offset?: number; immediate?: boolean },
  ) => void;
};

declare global {
  interface Window {
    __lenis?: LenisLike | null;
  }
}

export function getHashId(href: string): string | null {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  const id = href.slice(hashIndex + 1).split("?")[0]?.trim();
  return id || null;
}

export function scrollToId(id: string, behavior: ScrollBehavior = "smooth") {
  if (typeof window === "undefined") return;

  if (id === "home" || id === "top") {
    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(0, { offset: 0 });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
    history.replaceState(null, "", id === "home" ? "#home" : window.location.pathname);
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset: -HEADER_OFFSET });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior });
  }

  history.replaceState(null, "", `#${id}`);
}

/** Handle click on same-page hash links so they always scroll. */
export function handleHashLinkClick(
  event: { preventDefault: () => void },
  href: string,
) {
  const id = getHashId(href);
  if (!id) return;

  const path = href.split("#")[0] || "/";
  const onHome =
    window.location.pathname === "/" || window.location.pathname === "";
  const targetsHome = path === "" || path === "/";

  if (targetsHome && onHome) {
    event.preventDefault();
    scrollToId(id);
  }
}
