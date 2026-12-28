"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  Building2,
  Calendar,
  ChevronDown,
  Globe,
  LayoutDashboard,
  Palette,
  Smartphone,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { normalizePath } from "@/lib/home-sections";
import { BOOK_A_CALL_URL } from "@/lib/site";

type NavLink = {
  label: string;
  href: string;
  description: string;
  Icon: LucideIcon;
  /** A small photo shown in place of the icon. */
  image?: string;
  external?: boolean;
};
type NavCase = { label: string; kicker: string; href: string; image: string };
type GroupId = "services" | "work" | "company";

const SERVICES: NavLink[] = [
  {
    label: "AI Customer Support",
    href: "/services/ai-development",
    description: "Instant answers, day and night",
    Icon: Bot,
    image: "/images/nav/ai-customer-support.webp",
  },
  {
    label: "3D Product Animation",
    href: "/services/animation",
    description: "Show what a photo can’t",
    Icon: Box,
    image: "/images/nav/3d-product-animation.webp",
  },
  {
    label: "Web Development",
    href: "/services/web-development",
    description: "Fast sites that bring inquiries",
    Icon: Globe,
    image: "/images/nav/web-development.webp",
  },
  {
    label: "Mobile Apps",
    href: "/services/mobile-app-development",
    description: "iPhone and Android apps",
    Icon: Smartphone,
    image: "/images/nav/mobile-app-development.webp",
  },
  {
    label: "Branding",
    href: "/services/branding",
    description: "An identity people remember",
    Icon: Palette,
    image: "/images/nav/branding.webp",
  },
  {
    label: "UX/UI Design",
    href: "/services/ux-ui-design",
    description: "Screens that feel easy",
    Icon: LayoutDashboard,
    image: "/images/nav/ux-ui-design.webp",
  },
];

const SERVICE_EXTRAS: NavLink[] = [
  {
    label: "All services",
    href: "/services",
    description: "Everything we build, in one place",
    Icon: ArrowRight,
  },
  {
    label: "Not sure? Book a call",
    href: BOOK_A_CALL_URL,
    description: "We’ll help you pick the right fit",
    Icon: Calendar,
    external: true,
  },
];

const CASES: NavCase[] = [
  {
    label: "A club site as sharp as its courts",
    kicker: "PB(973) · Website",
    href: "/case-studies/pb973-website-redesign",
    image: "/images/case-studies/pb973-website-after-redesign.webp",
  },
  {
    label: "None of this was filmed",
    kicker: "Studio reel · 3D animation",
    href: "/case-studies/3d-product-animation-reel",
    image: "/images/case-studies/3d-scene-red-car.webp",
  },
];

const WORK_LINKS: NavLink[] = [
  {
    label: "All case studies",
    href: "/case-studies",
    description: "Our work, shown rather than told",
    Icon: ArrowRight,
  },
  {
    label: "Client reviews",
    href: "/reviews",
    description: "Rated 4.9 by our clients",
    Icon: Star,
  },
];

const COMPANY: NavLink[] = [
  {
    label: "About us",
    href: "/about",
    description: "Who we are and how we work",
    Icon: Building2,
  },
  {
    label: "Why choose us",
    href: "/why-choose-us",
    description: "What makes working with us different",
    Icon: Sparkles,
  },
  {
    label: "Team",
    href: "/team",
    description: "The team of 8 behind your project",
    Icon: Users,
  },
];

const GROUPS: { id: GroupId; label: string }[] = [
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "company", label: "About" },
];

const MOBILE_LINKS: Record<GroupId, NavLink[]> = {
  services: [...SERVICES, SERVICE_EXTRAS[0]],
  work: WORK_LINKS,
  company: COMPANY,
};

function groupForPath(path: string): GroupId | null {
  if (path === "/services" || path.startsWith("/services/")) return "services";
  if (path === "/case-studies" || path.startsWith("/case-studies/") || path === "/reviews")
    return "work";
  if (["/about", "/why-choose-us", "/team"].includes(path))
    return "company";
  return null;
}

function NavThumb({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      width={160}
      height={160}
      loading="lazy"
      decoding="async"
    />
  );
}

function RichLink({
  item,
  compact = false,
}: {
  item: NavLink;
  compact?: boolean;
}) {
  const { Icon, image } = item;
  const className = compact
    ? "aot-mega__link aot-mega__link--compact"
    : "aot-mega__link";
  const body = (
    <>
      <span
        className={image ? "aot-mega__icon aot-mega__icon--image" : "aot-mega__icon"}
        aria-hidden="true"
      >
        {image ? <NavThumb src={image} /> : <Icon />}
      </span>
      <span className="aot-mega__text">
        <span className="aot-mega__label">{item.label}</span>
        <span className="aot-mega__desc">{item.description}</span>
      </span>
    </>
  );
  if (item.external) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noopener">
        {body}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className}>
      {body}
    </Link>
  );
}

function ServicesPanel() {
  return (
    <>
      <p className="aot-mega__eyebrow">What we build</p>
      <ul className="aot-mega__grid">
        {SERVICES.map((item) => (
          <li key={item.href}>
            <RichLink item={item} />
          </li>
        ))}
      </ul>
      <ul className="aot-mega__foot">
        {SERVICE_EXTRAS.map((item) => (
          <li key={item.href}>
            <RichLink item={item} compact />
          </li>
        ))}
      </ul>
    </>
  );
}

function WorkPanel() {
  return (
    <>
      <p className="aot-mega__eyebrow">Recent work</p>
      <ul className="aot-mega__cases">
        {CASES.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="aot-mega__case">
              <span className="aot-mega__case-media">
                <img
                  src={item.image}
                  alt=""
                  width={480}
                  height={270}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="aot-mega__case-kicker">{item.kicker}</span>
              <span className="aot-mega__case-title">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="aot-mega__foot">
        {WORK_LINKS.map((item) => (
          <li key={item.href}>
            <RichLink item={item} compact />
          </li>
        ))}
      </ul>
    </>
  );
}

function CompanyPanel() {
  return (
    <div className="aot-mega__split">
      <div>
        <p className="aot-mega__eyebrow">AllOfTech</p>
        <ul className="aot-mega__list">
          {COMPANY.map((item) => (
            <li key={item.href}>
              <RichLink item={item} />
            </li>
          ))}
        </ul>
      </div>
      <a
        className="aot-mega__promo"
        href={BOOK_A_CALL_URL}
        target="_blank"
        rel="noopener"
      >
        <img
          src="/images/orbital-earth.webp"
          alt=""
          width={512}
          height={512}
          loading="lazy"
          decoding="async"
        />
        <span className="aot-mega__promo-title">
          Based in Dhaka. Working worldwide.
        </span>
        <span className="aot-mega__promo-cta">
          Book a call <ArrowUpRight aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}

const PANELS: Record<GroupId, () => React.JSX.Element> = {
  services: ServicesPanel,
  work: WorkPanel,
  company: CompanyPanel,
};

const OPEN_DELAY = 70;
const CLOSE_DELAY = 220;

/** Desktop: three triggers that share one panel, which morphs between them. */
export function DesktopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<GroupId | null>(null);
  const [layout, setLayout] = useState({ x: 0, w: 0, h: 0, caret: 0 });
  const [instant, setInstant] = useState(true);
  const wasOpen = useRef(false);
  const openTimer = useRef(0);
  const closeTimer = useRef(0);
  const listRef = useRef<HTMLUListElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<
    Partial<Record<GroupId, HTMLButtonElement | null>>
  >({});
  const contentRefs = useRef<Partial<Record<GroupId, HTMLDivElement | null>>>(
    {},
  );

  const clearTimers = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  };

  const close = useCallback((returnFocus = false) => {
    clearTimers();
    setOpen((current) => {
      if (returnFocus && current) triggerRefs.current[current]?.focus();
      return null;
    });
  }, []);

  const measure = useCallback(() => {
    if (!open) return;
    const trigger = triggerRefs.current[open];
    const content = contentRefs.current[open];
    const bar = megaRef.current?.parentElement;
    if (!trigger || !content || !bar) return;
    const barBox = bar.getBoundingClientRect();
    const box = trigger.getBoundingClientRect();
    const w = Math.min(content.offsetWidth, barBox.width - 16);
    const h = content.offsetHeight;
    const center = box.left + box.width / 2 - barBox.left;
    const x = Math.min(Math.max(center - w / 2, 8), barBox.width - w - 8);
    setLayout({ x, w, h, caret: center - x });
  }, [open]);

  useLayoutEffect(() => {
    if (!open) {
      wasOpen.current = false;
      return;
    }
    // Opening from closed places the panel without sliding; switching glides.
    const first = !wasOpen.current;
    wasOpen.current = true;
    setInstant(first);
    measure();
    if (first) {
      const frame = requestAnimationFrame(() =>
        requestAnimationFrame(() => setInstant(false)),
      );
      return () => cancelAnimationFrame(frame);
    }
  }, [open, measure]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => measure();
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        listRef.current?.contains(target) ||
        megaRef.current?.contains(target)
      )
        return;
      close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, measure, close]);

  useEffect(() => close(), [pathname, close]);
  useEffect(() => clearTimers, []);

  const isMouse = (event: ReactPointerEvent) => event.pointerType === "mouse";

  const onTriggerEnter = (id: GroupId) => (event: ReactPointerEvent) => {
    if (!isMouse(event)) return;
    clearTimers();
    if (open) setOpen(id);
    else openTimer.current = window.setTimeout(() => setOpen(id), OPEN_DELAY);
  };

  const keepOpen = () => window.clearTimeout(closeTimer.current);

  const scheduleClose = (event: ReactPointerEvent) => {
    if (!isMouse(event)) return;
    window.clearTimeout(openTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY);
  };

  const focusFirst = (id: GroupId) => {
    requestAnimationFrame(() => {
      contentRefs.current[id]?.querySelector<HTMLAnchorElement>("a")?.focus();
    });
  };

  const onTriggerKey = (id: GroupId) => (event: ReactKeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(id);
      focusFirst(id);
    }
  };

  const onPanelKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!open || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
    const links = [
      ...(contentRefs.current[open]?.querySelectorAll<HTMLAnchorElement>("a") ??
        []),
    ];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (index < 0) return;
    event.preventDefault();
    const next = event.key === "ArrowDown" ? index + 1 : index - 1;
    links[(next + links.length) % links.length]?.focus();
  };

  const onBlurWithin = (event: React.FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (
      next &&
      (listRef.current?.contains(next) || megaRef.current?.contains(next))
    )
      return;
    if (open) close();
  };

  const onSpotlight = (event: ReactPointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - box.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - box.top}px`,
    );
  };

  const activeIndex = open
    ? GROUPS.findIndex((group) => group.id === open)
    : -1;
  const style = {
    "--mega-x": `${layout.x}px`,
    "--mega-w": `${layout.w}px`,
    "--mega-h": `${layout.h}px`,
    "--mega-caret": `${layout.caret}px`,
  } as CSSProperties;
  const groupNow = groupForPath(normalizePath(pathname));

  return (
    <>
      <ul
        className="nav-links"
        ref={listRef}
        onBlur={onBlurWithin}
        onPointerLeave={scheduleClose}
        onPointerEnter={keepOpen}
      >
        {GROUPS.map((group) => (
          <Fragment key={group.id}>
            {group.id === "company" ? (
              <li>
                <Link href="/packages">Packages</Link>
              </li>
            ) : null}
            <li>
              <button
                type="button"
                className="aot-nav-trigger"
                data-nav-trigger={group.id}
                data-current={groupNow === group.id ? "" : undefined}
                aria-expanded={open === group.id}
                aria-controls={`aot-mega-${group.id}`}
                ref={(node) => {
                  triggerRefs.current[group.id] = node;
                }}
                onPointerEnter={onTriggerEnter(group.id)}
                onClick={() => {
                  clearTimers();
                  setOpen((current) =>
                    current === group.id ? null : group.id,
                  );
                }}
                onKeyDown={onTriggerKey(group.id)}
              >
                {group.label}
                <ChevronDown
                  className="aot-nav-trigger__chevron"
                  aria-hidden="true"
                />
              </button>
            </li>
          </Fragment>
        ))}
        <li>
          <Link href="/contact">Contact</Link>
        </li>
        <li>
          <Link href="/free-website-audit">Free Audit</Link>
        </li>
      </ul>

      <div
        className="aot-mega"
        ref={megaRef}
        style={style}
        data-open={open ? "" : undefined}
        data-instant={instant ? "" : undefined}
        onPointerEnter={keepOpen}
        onPointerLeave={scheduleClose}
        onPointerMove={onSpotlight}
        onBlur={onBlurWithin}
        onKeyDown={onPanelKey}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) close();
        }}
      >
        <span className="aot-mega__caret" aria-hidden="true" />
        <div className="aot-mega__viewport">
          {GROUPS.map((group, index) => {
            const Panel = PANELS[group.id];
            const offset = activeIndex < 0 ? 0 : Math.sign(index - activeIndex);
            return (
              <div
                key={group.id}
                id={`aot-mega-${group.id}`}
                role="region"
                aria-label={group.label}
                className={`aot-mega__content aot-mega__content--${group.id}`}
                data-nav-group={group.id}
                data-offset={offset}
                data-active={open === group.id ? "" : undefined}
                inert={open !== group.id}
                ref={(node) => {
                  contentRefs.current[group.id] = node;
                }}
              >
                <Panel />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

/** Phone and tablet: the same groups as an accordion inside the drawer. */
export function MobileNav() {
  const pathname = usePathname();
  const path = normalizePath(pathname);
  const [open, setOpen] = useState<GroupId | null>(() => groupForPath(path));

  useEffect(() => {
    setOpen(groupForPath(path));
  }, [path]);

  return (
    <nav className="mobile-menu-nav aot-acc" aria-label="Mobile">
      <ul>
        {GROUPS.map((group) => {
          const expanded = open === group.id;
          return (
            <Fragment key={group.id}>
              {group.id === "company" ? (
                <li className="aot-acc__item">
                  <Link href="/packages" className="aot-acc__single">
                    Packages
                  </Link>
                </li>
              ) : null}
              <li className="aot-acc__item" data-nav-group={group.id}>
                <button
                  type="button"
                  className="aot-acc__trigger"
                  data-nav-trigger={group.id}
                  aria-expanded={expanded}
                  aria-controls={`aot-acc-${group.id}`}
                  onClick={() => setOpen(expanded ? null : group.id)}
                >
                  {group.label}
                  <ChevronDown
                    className="aot-acc__chevron"
                    aria-hidden="true"
                  />
                </button>
                <div
                  className="aot-acc__panel"
                  id={`aot-acc-${group.id}`}
                  inert={!expanded}
                >
                  <ul className="aot-acc__inner">
                    {MOBILE_LINKS[group.id].map(
                      ({ href, label, description, Icon, image }) => (
                        <li key={href}>
                          <Link href={href} className="aot-acc__link">
                            <span
                              className={
                                image
                                  ? "aot-acc__icon aot-acc__icon--image"
                                  : "aot-acc__icon"
                              }
                              aria-hidden="true"
                            >
                              {image ? <NavThumb src={image} /> : <Icon />}
                            </span>
                            <span className="aot-acc__text">
                              <span className="aot-acc__label">{label}</span>
                              <span className="aot-acc__desc">
                                {description}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </li>
            </Fragment>
          );
        })}
        <li className="aot-acc__item">
          <Link href="/contact" className="aot-acc__single">
            Contact
          </Link>
        </li>
        <li className="aot-acc__item">
          <Link href="/free-website-audit" className="aot-acc__single">
            Free Audit
          </Link>
        </li>
      </ul>
    </nav>
  );
}
