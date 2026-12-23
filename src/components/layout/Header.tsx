"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { capture } from "@/lib/analytics";
import { useGSAP, ScrollTrigger } from "@/lib/gsap";
import Button from "@/components/ui/Button";
import PhoneLink from "@/components/ui/PhoneLink";
import ThemeToggle from "@/components/ui/ThemeToggle";
import MobileNav from "@/components/layout/MobileNav";

const serviceLinks = [
  { label: "Estate Liquidation", href: "/estate-liquidation" },
  { label: "Estate Cleanouts", href: "/estate-cleanouts" },
  { label: "Appraisals", href: "/appraisals" },
];

export default function Header({ hasAnnouncement = true }: { hasAnnouncement?: boolean }) {
  const headerRef = useRef<HTMLElement>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [scrolled, setScrolled] = useState(false);

  useGSAP(
    () => {
      ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          setScrolled(self.scroll() > 120);
        },
      });
    },
    { scope: headerRef }
  );

  function openServices() {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setServicesOpen(true);
  }

  // Only keyboard use moves focus into the menu; hovering must not
  function openServicesFromKeyboard() {
    flushSync(openServices);
    servicesMenuRef.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
  }

  function closeServices() {
    closeTimeout.current = setTimeout(() => setServicesOpen(false), 150);
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed left-0 right-0 z-40 bg-warm-white/95 backdrop-blur-sm transition-[padding,box-shadow] duration-300 ${scrolled ? "py-2 shadow-sm" : "py-5 shadow-none"} ${hasAnnouncement ? "top-10" : "top-0"}`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="block">
            <Image
              src="/logo.webp"
              alt="Attic to Basement Estate Liquidators"
              width={160}
              height={120}
              className={`w-auto dark:invert transition-[height] duration-300 ${scrolled ? "h-9" : "h-14"}`}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-5" aria-label="Main navigation">
            <Link
              href="/estate-sales"
              className="inline-flex min-h-11 items-center font-sans text-text-secondary hover:text-sage-300 transition-colors"
            >
              Estate Sales
            </Link>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={openServices}
              onMouseLeave={closeServices}
              onBlur={(e) => {
                const next = e.relatedTarget;
                if (next && !e.currentTarget.contains(next)) setServicesOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape" && servicesOpen) {
                  setServicesOpen(false);
                  (e.currentTarget.querySelector("button") as HTMLElement)?.focus();
                }
              }}
            >
              <button
                className="min-h-11 font-sans text-text-secondary hover:text-sage-300 transition-colors flex items-center gap-1"
                onClick={(e) => {
                  // detail is 0 for Enter/Space. Pointers have already opened the
                  // menu on hover, so a click keeps it open instead of toggling.
                  if (e.detail > 0) openServices();
                  else if (servicesOpen) setServicesOpen(false);
                  else openServicesFromKeyboard();
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    openServicesFromKeyboard();
                  }
                }}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
              >
                Services
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                >
                  <path d="M3 4.5l3 3 3-3" />
                </svg>
              </button>

              {servicesOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
                  onMouseEnter={openServices}
                  onMouseLeave={closeServices}
                >
                  <div
                    ref={servicesMenuRef}
                    role="menu"
                    className="bg-bg-card border border-border-default rounded-lg shadow-lg py-2 min-w-[180px]"
                    onKeyDown={(e) => {
                      const items = e.currentTarget.querySelectorAll<HTMLElement>("[role=menuitem]");
                      const idx = Array.from(items).indexOf(e.target as HTMLElement);
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        items[(idx + 1) % items.length]?.focus();
                      } else if (e.key === "ArrowUp") {
                        e.preventDefault();
                        items[(idx - 1 + items.length) % items.length]?.focus();
                      }
                    }}
                  >
                    {serviceLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        role="menuitem"
                        tabIndex={-1}
                        className="block px-4 py-3 text-text-secondary hover:text-sage-300 hover:bg-bg-primary/50 transition-colors focus:bg-bg-primary/50 focus:text-sage-300 focus:outline-none"
                        onClick={() => setServicesOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/our-promise"
              className="inline-flex min-h-11 items-center font-sans text-text-secondary hover:text-sage-300 transition-colors"
            >
              Our Promise
            </Link>
            <Link
              href="/reviews"
              className="inline-flex min-h-11 items-center font-sans text-text-secondary hover:text-sage-300 transition-colors"
            >
              Reviews
            </Link>
            {/* Draft — re-enable when ready to publish
            <Link
              href="/resources"
              className="inline-flex min-h-11 items-center font-sans text-text-secondary hover:text-sage-300 transition-colors"
            >
              Resources
            </Link>
            */}

            <PhoneLink
              className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold text-sage-300 hover:text-sage-400 transition-colors"
              location="header"
            />

            <ThemeToggle />

            <Button href="/contact" variant="primary">
              Free Consultation
            </Button>
          </nav>

          {/* Mobile: theme toggle + hamburger */}
          <div className="lg:hidden flex items-center">
            <ThemeToggle />
            <button
              className="p-2 text-text-secondary hover:text-text-heading min-h-11 min-w-11 flex items-center justify-center"
            onClick={() => {
              setMobileNavOpen(true);
              capture("mobile_nav_opened");
            }}
            aria-label="Open menu"
          >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
    </>
  );
}
