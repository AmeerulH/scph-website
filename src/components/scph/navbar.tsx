"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, ChevronDown, ChevronRight, Menu } from "lucide-react";
import { NavigationMenu as RadixNav } from "radix-ui";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import styles from "./coast.module.css";

const aboutLinks = [
  { label: "Who We Are", href: "/about-us#journey" },
  { label: "Our Strategy", href: "/about-us#strategy" },
  { label: "Meet The Team", href: "/about-us#team" },
];

const communityLinks = [
  { label: "Networks", href: "/network" },
  { label: "Community hub", href: "/network/community-hub" },
  { label: "Journalist workshops", href: "/network/journalist-workshops" },
];

const researchLinks = [
  { label: "Research", href: "/research" },
  { label: "Planetary Health Assessment", href: "/planetary-health" },
];

const navLinks = [
  { label: "Knowledge & Learning", href: "/research" },
  { label: "Programmes & Partnerships", href: "/programmes" },
  { label: "Impact & Influence", href: "/projects" },
  { label: "Resources", href: "/media" },
];

const conferenceLinks = [
  {
    label: "GTP 2026",
    href: "/events/gtp-2026/about",
    description: "Global Tipping Points Conference, Kuala Lumpur",
    external: false,
  },
  {
    label: "PHAM 2024",
    href: "https://www.pham2024.com/",
    description: "Planetary Health Annual Meeting 2024",
    external: true,
  },
  { label: "All events", href: "/events", external: false },
];

const keyboardFocus =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-scph-blue";
const navLink =
  "inline-flex h-9 items-center rounded-full px-2.5 text-sm font-medium hover:bg-gray-100 hover:text-scph-blue";

type SubmenuLink = {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

function DesktopSubmenu({
  label,
  active,
  href,
  links,
  singleLine,
  align = "start",
  onOpenChange,
}: {
  label: string;
  active: boolean;
  href: string;
  links: SubmenuLink[];
  singleLine?: boolean;
  align?: "start" | "end";
  onOpenChange: (value: string) => void;
}) {
  const pathname = usePathname();
  const content = React.useRef<HTMLDivElement>(null);

  return (
    <NavigationMenuItem value={href}>
      <RadixNav.Trigger asChild>
        <Link
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          onFocus={(event) => {
            // Radix restores focus to the trigger on Escape; don't reopen then.
            if (
              event.currentTarget.matches(":focus-visible") &&
              !content.current?.contains(event.relatedTarget)
            ) {
              onOpenChange(href);
            }
          }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowDown" || event.currentTarget.getAttribute("aria-expanded") === "true") return;
            event.preventDefault();
            flushSync(() => onOpenChange(href));
            content.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus();
          }}
          onNavigate={() => onOpenChange("")}
          className={cn(
            navLink,
            "gap-1.5 text-scph-blue-dark data-[state=open]:bg-scph-blue/10",
            singleLine && "whitespace-nowrap",
            active && "bg-scph-blue/10",
            keyboardFocus,
          )}
        >
          {label}
          <ChevronDown aria-hidden="true" size={16} />
        </Link>
      </RadixNav.Trigger>
      <RadixNav.Content
        ref={content}
        className={cn(
          "absolute top-full z-50 w-max max-w-72 rounded-xl border border-scph-blue/10 bg-white p-1.5 shadow-lg",
          align === "end" ? "right-0" : "left-0 min-w-56",
        )}
      >
        <ul>
          {links.map(({ label, href, description, external }) => (
            <li key={href}>
              <RadixNav.Link asChild active={pathname === href}>
                <Link
                  href={href}
                  prefetch={false}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-left text-sm font-medium text-scph-blue-dark hover:bg-scph-blue/5",
                    keyboardFocus,
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    {label}
                    {external && <ExternalLink aria-hidden="true" size={13} />}
                  </span>
                  {description && <span className="mt-0.5 block text-xs text-slate-600">{description}</span>}
                </Link>
              </RadixNav.Link>
            </li>
          ))}
        </ul>
      </RadixNav.Content>
    </NavigationMenuItem>
  );
}

export function ScphNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [desktopOpen, setDesktopOpen] = React.useState("");
  const [conferencesOpen, setConferencesOpen] = React.useState(false);
  const [aboutOpen, setAboutOpen] = React.useState(false);
  const [communityOpen, setCommunityOpen] = React.useState(false);
  const [researchOpen, setResearchOpen] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/about-us") return pathname.startsWith("/about-us");
    if (href === "/network") return pathname.startsWith("/network");
    if (href === "/research") {
      return pathname === href || researchLinks.some((link) => pathname === link.href);
    }
    return pathname === href;
  };
  const closeSheet = () => setSheetOpen(false);

  return (
    <header className="fixed inset-x-2 top-4 z-50 flex justify-center md:inset-x-4">
      <div
        data-scrolled={scrolled}
        className={cn(
          styles.navbarGlass,
          "flex w-full max-w-7xl items-center justify-between gap-6 rounded-full px-4 py-2 motion-safe:transition-[background-color,box-shadow] motion-safe:duration-200",
        )}
      >
        {/* Logo */}
        <Link href="/" className={cn("shrink-0 rounded-sm", keyboardFocus)}>
          <Image
            src="/images/scph/logo.png"
            alt="Sunway Centre for Planetary Health"
            width={116}
            height={32}
            className="h-8 w-[116px] object-contain"
            priority
            fetchPriority="high"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 xl:[@media(hover:hover)]:flex">
          <NavigationMenu viewport={false} aria-label="Main" value={desktopOpen} onValueChange={setDesktopOpen}>
            <NavigationMenuList>
              <NavigationMenuItem>
                <RadixNav.Link asChild active={isActive("/")}>
                  <Link href="/" className={cn(navLink, "text-scph-blue-dark", keyboardFocus, isActive("/") && "bg-scph-blue/10")}>Home</Link>
                </RadixNav.Link>
              </NavigationMenuItem>
              <DesktopSubmenu label="About Us" href="/about-us" links={aboutLinks} active={isActive("/about-us")} onOpenChange={setDesktopOpen} singleLine />

              {navLinks.map(({ label, href }) => href === "/research" ? (
                <DesktopSubmenu key={href} label={label} href={href} links={researchLinks} active={isActive(href)} onOpenChange={setDesktopOpen} />
              ) : (
                <NavigationMenuItem key={label}>
                  <RadixNav.Link asChild active={isActive(href)}>
                    <Link
                      href={href}
                      className={cn(
                        navLink,
                        keyboardFocus,
                        isActive(href)
                          ? "bg-scph-blue/10 text-scph-blue-dark"
                          : "text-scph-blue-dark"
                      )}
                    >
                      {label}
                    </Link>
                  </RadixNav.Link>
                </NavigationMenuItem>
              ))}

              <DesktopSubmenu label="Community" href="/network" links={communityLinks} active={isActive("/network")} onOpenChange={setDesktopOpen} />
              <DesktopSubmenu label="Conferences" href={conferenceLinks[0].href} links={conferenceLinks} active={pathname.startsWith("/events")} align="end" onOpenChange={setDesktopOpen} />
              <NavigationMenuItem>
                <RadixNav.Link asChild>
                  <Link href="/about-us#contact" className={cn(navLink, "whitespace-nowrap text-scph-blue-dark", keyboardFocus)}>Contact Us</Link>
                </RadixNav.Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile hamburger */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <button
              className={cn("flex size-11 items-center justify-center rounded-full border border-scph-blue/15 bg-white/35 text-scph-blue-dark hover:bg-white/70 xl:[@media(hover:hover)]:hidden", keyboardFocus)}
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </SheetTrigger>

          <SheetContent side="right" className="w-[min(100vw,20rem)] overflow-y-auto overscroll-contain p-0 motion-reduce:animate-none">
            {/* Sheet header */}
            <div className="shrink-0 border-b border-gray-100 px-6 py-5">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Sunway Centre for Planetary Health site navigation
              </SheetDescription>
              <Image
                src="/images/scph/logo.png"
                alt="Sunway Centre for Planetary Health"
                width={102}
                height={28}
                className="h-7 w-[102px] object-contain"
              />
            </div>

            {/* Sheet nav links */}
            <nav aria-label="Mobile" className="flex flex-col px-4 py-4 [&_:is(a,button):focus-visible]:outline-2 [&_:is(a,button):focus-visible]:-outline-offset-2 [&_:is(a,button):focus-visible]:outline-scph-blue">
              <SheetClose asChild>
                <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50">Home</Link>
              </SheetClose>
              {/* About Us: clickable link + expandable sub-items */}
              <div
                className={cn(
                  "flex items-center rounded-xl transition-colors",
                  pathname.startsWith("/about-us")
                    ? "bg-scph-blue/8"
                    : "hover:bg-gray-50"
                )}
              >
                <SheetClose asChild>
                  <Link
                    href="/about-us"
                    aria-current={pathname === "/about-us" ? "page" : undefined}
                    onClick={closeSheet}
                    className={cn(
                      "flex-1 px-4 py-3 text-sm font-medium",
                      pathname.startsWith("/about-us")
                        ? "text-scph-blue"
                        : "text-gray-700 hover:text-scph-blue"
                    )}
                  >
                    About Us
                  </Link>
                </SheetClose>
                <button
                  onClick={() => setAboutOpen((p) => !p)}
                  className="p-3 text-gray-500 hover:text-scph-blue"
                  aria-label={aboutOpen ? "Collapse About Us menu" : "Expand About Us menu"}
                  aria-expanded={aboutOpen}
                >
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 motion-safe:transition-transform motion-safe:duration-200",
                      aboutOpen && "rotate-90"
                    )}
                  />
                </button>
              </div>
              {aboutOpen && (
                <div className="ml-4 flex flex-col gap-1 border-l-2 border-scph-blue/15 pl-4">
                  {aboutLinks.map(({ label, href }) => (
                    <SheetClose asChild key={label}>
                      <Link
                        href={href}
                        onClick={closeSheet}
                        className="rounded-lg px-3 py-2.5 text-sm text-gray-600 transition-colors hover:text-scph-blue"
                      >
                        {label}
                      </Link>
                    </SheetClose>
                  ))}
                </div>
              )}

              {navLinks.map(({ label, href }) => href === "/research" ? (
                <React.Fragment key={href}>
                  <div className="flex items-center rounded-xl hover:bg-gray-50">
                    <SheetClose asChild>
                      <Link href={href} aria-current={pathname === href ? "page" : undefined} className={cn("flex-1 px-4 py-3 text-sm font-medium", isActive(href) ? "text-scph-blue" : "text-gray-700")}>
                        {label}
                      </Link>
                    </SheetClose>
                    <button
                      type="button"
                      onClick={() => setResearchOpen((open) => !open)}
                      aria-label="Knowledge & Learning links"
                      aria-expanded={researchOpen}
                      className="p-3 text-gray-500 hover:text-scph-blue"
                    >
                      <ChevronRight className={cn("size-4 motion-safe:transition-transform motion-safe:duration-200", researchOpen && "rotate-90")} />
                    </button>
                  </div>
                  {researchOpen && (
                    <div className="ml-4 flex flex-col gap-1 border-l-2 border-scph-blue/15 pl-4">
                      {researchLinks.map((link) => (
                        <SheetClose asChild key={link.href}>
                          <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} className="rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:text-scph-blue">{link.label}</Link>
                        </SheetClose>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ) : (
                <SheetClose asChild key={label}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={closeSheet}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive(href)
                        ? "bg-scph-blue/8 text-scph-blue"
                        : "text-gray-700 hover:bg-gray-50 hover:text-scph-blue"
                    )}
                  >
                    {label}
                  </Link>
                </SheetClose>
              ))}

              {/* Community: link + expandable sub-items (after Media, as before) */}
              <div
                className={cn(
                  "flex items-center rounded-xl transition-colors",
                  pathname.startsWith("/network")
                    ? "bg-scph-blue/8"
                    : "hover:bg-gray-50"
                )}
              >
                <SheetClose asChild>
                  <Link
                    href="/network"
                    aria-current={pathname === "/network" ? "page" : undefined}
                    onClick={closeSheet}
                    className={cn(
                      "flex-1 px-4 py-3 text-sm font-medium",
                      pathname.startsWith("/network")
                        ? "text-scph-blue"
                        : "text-gray-700 hover:text-scph-blue"
                    )}
                  >
                    Community
                  </Link>
                </SheetClose>
                <button
                  onClick={() => setCommunityOpen((p) => !p)}
                  className="p-3 text-gray-500 hover:text-scph-blue"
                  aria-label={communityOpen ? "Collapse Community menu" : "Expand Community menu"}
                  aria-expanded={communityOpen}
                >
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 motion-safe:transition-transform motion-safe:duration-200",
                      communityOpen && "rotate-90"
                    )}
                  />
                </button>
              </div>
              {communityOpen && (
                <div className="ml-4 flex flex-col gap-1 border-l-2 border-scph-blue/15 pl-4">
                  {communityLinks.map(({ label, href }) => (
                    <SheetClose asChild key={label}>
                      <Link
                        href={href}
                        aria-current={href !== "/network" && pathname === href ? "page" : undefined}
                        onClick={closeSheet}
                        className="rounded-lg px-3 py-2.5 text-sm text-gray-600 transition-colors hover:text-scph-blue"
                      >
                        {label}
                      </Link>
                    </SheetClose>
                  ))}
                </div>
              )}

              {/* Conferences expandable */}
              <button
                onClick={() => setConferencesOpen((p) => !p)}
                aria-expanded={conferencesOpen}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                  pathname.startsWith("/events")
                    ? "bg-scph-blue/8 text-scph-blue"
                    : "text-gray-700 hover:bg-gray-50 hover:text-scph-blue"
                )}
              >
                Conferences
                <ChevronRight
                  className={cn(
                    "h-4 w-4 motion-safe:transition-transform motion-safe:duration-200",
                    conferencesOpen && "rotate-90"
                  )}
                />
              </button>

              {conferencesOpen && (
                <div className="ml-4 flex flex-col gap-1 border-l-2 border-scph-blue/15 pl-4">
                  {conferenceLinks.map(({ label, href, external }) =>
                    external ? (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeSheet}
                        className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition-colors hover:text-scph-blue"
                      >
                        {label}
                        <ExternalLink className="h-3 w-3 opacity-50" />
                      </a>
                    ) : (
                      <SheetClose asChild key={label}>
                        <Link
                          href={href}
                          aria-current={pathname === href ? "page" : undefined}
                          prefetch={false}
                          onClick={closeSheet}
                          className="rounded-lg px-3 py-2.5 text-sm text-gray-600 transition-colors hover:text-scph-blue"
                        >
                          {label}
                        </Link>
                      </SheetClose>
                    )
                  )}
                </div>
              )}
              <SheetClose asChild>
                <Link href="/about-us#contact" className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50">Contact Us</Link>
              </SheetClose>
            </nav>

            <div className="px-4"><Separator /></div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
