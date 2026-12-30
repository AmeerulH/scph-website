"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import styles from "./coast.module.css";

type Destination = { label: string; href: string };
const groups: { label: string; links: Destination[] }[] = [
  {
    label: "About us",
    links: [
      { label: "About the centre", href: "/about-us" },
      { label: "Our foundation", href: "/about-us#foundation" },
      { label: "Our strategy", href: "/about-us#strategy" },
      { label: "Meet the team", href: "/about-us#team" },
    ],
  },
  {
    label: "Research",
    links: [
      { label: "Research roadmap", href: "/research" },
      { label: "Projects", href: "/projects" },
      { label: "Planetary Health Assessment", href: "/planetary-health" },
    ],
  },
  {
    label: "Programmes",
    links: [{ label: "Programmes", href: "/programmes" }],
  },
  {
    label: "Community",
    links: [
      { label: "Networks", href: "/network" },
      { label: "Community hub", href: "/network/community-hub" },
      { label: "Journalist workshops", href: "/network/journalist-workshops" },
    ],
  },
  { label: "Media", links: [{ label: "Media", href: "/media" }] },
  {
    label: "Events",
    links: [
      { label: "All events", href: "/events" },
      { label: "Global Tipping Points 2026", href: "/events/gtp-2026/about" },
      { label: "PHAM 2024", href: "https://www.pham2024.com/" },
    ],
  },
];

function destinationLink(item: Destination, current: string) {
  const external = item.href.startsWith("https://");
  return (
    <Link
      href={item.href}
      aria-current={current === item.href ? "page" : undefined}
      prefetch={false}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex items-center gap-1 rounded-md px-3 py-3 text-sm font-medium hover:bg-emerald-50 focus-visible:bg-emerald-50 aria-[current=page]:text-scph-dark-green"
    >
      {item.label}
      {external && <ArrowUpRight size={16} />}
    </Link>
  );
}

export function ScphNavbar({ email }: { email: string }) {
  const pathname = usePathname();
  const contact = (
    <a
      href={`mailto:${email}`}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-scph-blue/50 px-5 py-3 text-sm font-medium hover:bg-scph-blue-dark hover:text-white"
    >
      Get in touch <ArrowUpRight size={16} />
    </a>
  );
  return (
    <header
      className={`${styles.frame} sticky top-0 z-50 flex min-h-20 items-center justify-between gap-4 border-b border-scph-blue/10 bg-white py-3 xl:min-h-24`}
    >
      <Link href="/" className="shrink-0">
        <Image
          src="/images/scph/logo.png"
          alt="Sunway Centre for Planetary Health"
          width={220}
          height={61}
          className="h-auto w-44 xl:w-56"
          priority
        />
      </Link>
      <NavigationMenu
        viewport={false}
        aria-label="Main"
        className="hidden xl:flex"
      >
        <NavigationMenuList>
          {groups.map(({ label, links }) => (
            <NavigationMenuItem key={label}>
              {links.length === 1 ? (
                <NavigationMenuLink asChild>
                  <Link
                    href={links[0].href}
                    aria-current={
                      pathname === links[0].href ? "page" : undefined
                    }
                    className="px-4 py-3 font-medium aria-[current=page]:text-scph-dark-green"
                  >
                    {label}
                  </Link>
                </NavigationMenuLink>
              ) : (
                <>
                  <NavigationMenuTrigger
                    className={
                      links.some((item) => item.href === pathname)
                        ? "text-scph-dark-green"
                        : ""
                    }
                  >
                    {label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-60">
                      {links.map((item) => (
                        <NavigationMenuLink key={item.href} asChild>
                          {destinationLink(item, pathname)}
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </>
              )}
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <div className="hidden xl:block">{contact}</div>
      <Sheet>
        <SheetTrigger className="inline-flex items-center gap-2 py-3 text-sm font-semibold xl:hidden">
          Menu <Menu size={20} />
        </SheetTrigger>
        <SheetContent className="w-[min(90vw,24rem)] overflow-y-auto overscroll-contain p-6 text-scph-blue-dark data-[state=open]:duration-200 data-[state=closed]:duration-150 [animation-timing-function:var(--ease-out-strong)] motion-reduce:animate-none">
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Sunway Centre for Planetary Health
          </SheetDescription>
          <nav
            aria-label="Mobile"
            className="divide-y divide-scph-dark-green/20"
          >
            {groups.map(({ label, links }) => (
              <div key={label} className="py-2">
                {links.length > 1 && (
                  <h2 className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-scph-dark-green">
                    {label}
                  </h2>
                )}
                {links.map((item) => (
                  <SheetClose asChild key={item.href}>
                    {destinationLink(item, pathname)}
                  </SheetClose>
                ))}
              </div>
            ))}
          </nav>
          <SheetClose asChild>{contact}</SheetClose>
        </SheetContent>
      </Sheet>
    </header>
  );
}
