"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import "./navbar.css";

const NAV_LINKS = [
  { href: "/services/architecture-interior", label: "Architecture" },
  { href: "/services/construction-equipment", label: "Equipment" },
  { href: "/services/branding", label: "Branding" },
  { href: "/services/ai-websites", label: "Websites" },
  { href: "/team", label: "Team" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [isWide, setIsWide] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const isSolid = pathname !== "/" || scrolledPastHero;

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastWide: boolean | null = null;
    let lastWidth = 0;

    const measure = () => {
      const currentWidth = header.clientWidth;
      if (lastWide === false && currentWidth <= lastWidth) {
        return;
      }
      lastWidth = currentWidth;

      const wasOpen = menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");

      const fits = inner.scrollWidth <= inner.clientWidth;
      lastWide = fits;

      if (fits) {
        menu.removeAttribute("popover");
        setIsWide(true);
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        setIsWide(false);
        if (wasOpen && typeof menu.showPopover === "function") {
          menu.showPopover();
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    measure();

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(header);
    observer.observe(menu);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const updateTone = () => {
      const hero = document.querySelector("section[aria-labelledby='hero-heading']");
      if (!hero) {
        setScrolledPastHero(true);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setScrolledPastHero(rect.bottom <= 72);
    };

    const rafId = requestAnimationFrame(updateTone);
    window.addEventListener("scroll", updateTone, { passive: true });
    window.addEventListener("resize", updateTone, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTone);
      window.removeEventListener("resize", updateTone);
    };
  }, [pathname]);

  const closeMenuOnNav = () => {
    const menu = menuRef.current;
    if (
      menu &&
      menu.matches(":popover-open") &&
      typeof menu.hidePopover === "function"
    ) {
      menu.hidePopover();
    }
  };

  return (
    <header
      ref={headerRef}
      className={`denta-header${isWide ? " is-wide" : ""}${
        isSolid ? " is-solid" : ""
      }`}
    >
      <div className="denta-header-shell">
        <div ref={innerRef} className="denta-header-inner">
          <div className="denta-brand-group">
            <Link href="/" className="denta-logo" aria-label="Denta home">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M12 7.2L16.2 9.6V14.4L12 16.8L7.8 14.4V9.6L12 7.2Z"
                  fill="#0B2224"
                />
              </svg>
              <span>Denta</span>
            </Link>
            <span className="denta-divider" aria-hidden="true" />
          </div>

          <nav className="denta-nav" aria-label="Primary">
            <button
              className="denta-menu-button"
              type="button"
              popoverTarget="denta-site-menu"
              popoverTargetAction="toggle"
              aria-controls="denta-site-menu"
              aria-label="Menu"
            >
              <Menu className="size-[22px]" aria-hidden="true" />
              <span className="sr-only">Menu</span>
            </button>

            <ul
              ref={menuRef}
              id="denta-site-menu"
              className="denta-menu"
              popover="auto"
            >
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeMenuOnNav}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="denta-actions">
            <a href="tel:+15550194820" className="denta-cta">
              <Phone className="size-[22px]" aria-hidden="true" />
              <span>Call now</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
