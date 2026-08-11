"use client";

import Image from "next/image";

const clients = [
  { src: "/clients/client-1.png", alt: "Client partner 1" },
  { src: "/clients/client-3.png", alt: "Client partner 3" },
  { src: "/clients/client-4.png", alt: "Client partner 4" },
  { src: "/clients/client-5.png", alt: "Client partner 5" },
  { src: "/clients/client-6.png", alt: "Client partner 6" },
  { src: "/clients/client-7.png", alt: "Client partner 7" },
  { src: "/clients/client-8.png", alt: "Client partner 8" },
];

function LogoTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      className="clients-marquee-track flex shrink-0 items-center gap-16 px-8 md:gap-24 md:px-14"
      aria-hidden={ariaHidden || undefined}
    >
      {clients.map((client) => (
        <li
          key={`${ariaHidden ? "b" : "a"}-${client.src}`}
          className="flex h-20 w-[200px] shrink-0 items-center justify-center md:h-24 md:w-[240px]"
        >
          <Image
            src={client.src}
            alt={ariaHidden ? "" : client.alt}
            width={240}
            height={96}
            className="client-logo h-14 w-auto max-w-full object-contain md:h-16"
          />
        </li>
      ))}
    </ul>
  );
}

export default function ClientsSection() {
  return (
    <section
      id="clients"
      className="clients-marquee relative scroll-mt-20 overflow-hidden bg-[var(--section-solid)] py-10 md:py-14"
      aria-label="Our clients"
    >
      <div className="pointer-events-none clients-fade-left absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--section-solid)] to-transparent md:w-28" />
      <div className="pointer-events-none clients-fade-right absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--section-solid)] to-transparent md:w-28" />

      <div className="clients-marquee-viewport flex w-max">
        <LogoTrack />
        <LogoTrack ariaHidden />
      </div>
    </section>
  );
}
