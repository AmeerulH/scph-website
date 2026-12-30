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

const keyboardFocus =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-scph-blue";
const navLink =
  "inline-flex h-10 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap text-scph-blue-dark hover:bg-gray-100 hover:text-scph-blue";

type SubmenuLink = {
  label: string;
  href: string;
  section?: string;
  description?: string;
  external?: boolean;
};

type NavItem = SubmenuLink & {
  links?: SubmenuLink[];
  align?: "end";
};

const navigation: NavItem[] = [
  {
    label: "About Us",
    href: "/about-us",
    links: [
      { label: "Who We Are", href: "/about-us#journey" },
      { label: "Our Strategy", href: "/about-us#strategy" },
      { label: "Meet The Team", href: "/about-us#team" },
    ],
  },
  {
    label: "Our Work",
    href: "/programmes",
    links: [
      { label: "Programmes & Partnerships", href: "/programmes" },
      { label: "Knowledge & Learning", href: "/research" },
      { label: "Planetary Health Assessment", href: "/planetary-health" },
      { label: "Impact & Influence", href: "/projects" },
    ],
  },
  { label: "Resources", href: "/media" },
  {
    label: "Get Involved",
    href: "/network",
    align: "end",
    links: [
      { section: "Community", label: "Networks", href: "/network" },
      { label: "Community hub", href: "/network/community-hub" },
      { label: "Journalist workshops", href: "/network/journalist-workshops" },
      {
        section: "Conferences",
        label: "GTP 2026",
        href: "/events/gtp-2026/about",
        description: "Global Tipping Points Conference, Kuala Lumpur",
      },
      {
        label: "PHAM 2024",
        href: "https://www.pham2024.com/",
        description: "Planetary Health Annual Meeting 2024",
        external: true,
      },
      { label: "All events", href: "/events" },
    ],
  },
  { label: "Contact Us", href: "/about-us#contact" },
];

function isNavActive(item: NavItem, pathname: string) {
  return [item, ...(item.links ?? [])].some(({ href }) =>
    href.startsWith("/") && !href.includes("#") &&
    (pathname === href || pathname.startsWith(`${href}/`)),
  );
}

function DesktopSubmenu({
  label,
  active,
  href,
  links,
  align = "start",
  onOpenChange,
}: {
  label: string;
  active: boolean;
  href: string;
  links: SubmenuLink[];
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
            "gap-1 text-scph-blue-dark data-[state=open]:bg-scph-blue/10",
            active && "bg-scph-blue/10",
            keyboardFocus,
          )}
        >
          {label}
          <ChevronDown aria-hidden="true" size={14} className="shrink-0" />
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
          {links.map(({ label, href, section, description, external }) => (
            <li key={href}>
              {section && (
                <p className="mt-1 border-t border-scph-blue/10 px-3 pt-2 pb-1 text-xs font-semibold tracking-wide text-scph-dark-green">
                  {section}
                </p>
              )}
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
  const [mobileExpanded, setMobileExpanded] = React.useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-2 top-4 z-50 flex justify-center md:inset-x-4">
      <div
        data-scrolled={scrolled}
        className={cn(
          styles.navbarGlass,
          "flex w-full max-w-5xl items-center justify-between gap-4 rounded-full px-4 py-2 motion-safe:transition-[background-color,box-shadow] motion-safe:duration-200 md:px-6 lg:[@media(hover:hover)]:w-fit lg:[@media(hover:hover)]:gap-10",
        )}
      >
        {/* Logo */}
        <Link href="/" aria-label="SCPH home" aria-current={pathname === "/" ? "page" : undefined} className={cn("shrink-0 rounded-sm", keyboardFocus)}>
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
        <div className="hidden shrink-0 items-center lg:[@media(hover:hover)]:flex">
          <NavigationMenu viewport={false} aria-label="Main" value={desktopOpen} onValueChange={setDesktopOpen}>
            <NavigationMenuList className="gap-2">
              {navigation.map((item) => {
                const { label, href, links, align } = item;
                const active = isNavActive(item, pathname);
                return links ? (
                  <DesktopSubmenu key={href} {...{ label, href, links, align, active }} onOpenChange={setDesktopOpen} />
                ) : (
                  <NavigationMenuItem key={href}>
                    <RadixNav.Link asChild active={active}>
                      <Link href={href} className={cn(navLink, keyboardFocus, active && "bg-scph-blue/10")}>{label}</Link>
                    </RadixNav.Link>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile hamburger */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <button
              className={cn("flex size-11 items-center justify-center rounded-full border border-scph-blue/15 bg-white/35 text-scph-blue-dark hover:bg-white/70 lg:[@media(hover:hover)]:hidden", keyboardFocus)}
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
              {navigation.map((item) => {
                const { label, href, links } = item;
                const expanded = mobileExpanded === href;
                return (
                  <React.Fragment key={href}>
                    <div className={cn(
                      "flex items-center rounded-xl",
                      isNavActive(item, pathname) ? "bg-scph-blue/8 text-scph-blue" : "text-gray-700 hover:bg-gray-50",
                    )}>
                      <SheetClose asChild>
                        <Link href={href} aria-current={pathname === href ? "page" : undefined} className="flex-1 px-4 py-3 text-sm font-medium">
                          {label}
                        </Link>
                      </SheetClose>
                      {links && (
                        <button
                          type="button"
                          aria-label={`${expanded ? "Collapse" : "Expand"} ${label} menu`}
                          aria-expanded={expanded}
                          onClick={() => setMobileExpanded(expanded ? null : href)}
                          className="grid size-11 shrink-0 place-items-center rounded-lg hover:text-scph-blue"
                        >
                          <ChevronRight aria-hidden="true" className={cn("size-4 motion-safe:transition-transform motion-safe:duration-200", expanded && "rotate-90")} />
                        </button>
                      )}
                    </div>
                    {links && expanded && (
                      <ul className="ml-4 flex flex-col gap-1 border-l border-scph-blue/15 pl-3">
                        {links.map(({ label: childLabel, href: childHref, section, external }) => (
                          <li key={childHref}>
                            {section && <p className="px-3 pt-3 text-xs font-semibold text-scph-dark-green">{section}</p>}
                            <SheetClose asChild>
                              <Link
                                href={childHref}
                                prefetch={false}
                                aria-current={pathname === childHref && href !== childHref ? "page" : undefined}
                                target={external ? "_blank" : undefined}
                                rel={external ? "noopener noreferrer" : undefined}
                                className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:text-scph-blue"
                              >
                                {childLabel}
                                {external && <ExternalLink aria-hidden="true" className="size-3 shrink-0" />}
                              </Link>
                            </SheetClose>
                          </li>
                        ))}
                      </ul>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>

            <div className="px-4"><Separator /></div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
