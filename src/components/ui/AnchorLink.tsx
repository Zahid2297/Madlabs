"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { handleHashLinkClick } from "@/lib/scroll";

type Props = ComponentProps<typeof Link> & {
  onNavigate?: () => void;
};

/** Next Link that always scrolls to hash targets on the home page. */
export default function AnchorLink({ href, onClick, onNavigate, ...rest }: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (typeof href === "string" && href.includes("#")) {
      handleHashLinkClick(event, href);
    }
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}
