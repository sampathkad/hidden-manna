"use client";

import Link from "next/link";
import Image from "next/image";
import brandLogo from "../../public/images/hidden-manna-music-logo.png";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/navigation";
import { Container } from "./container";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeMenu() {
    if (open) toggle.current?.focus();
    setOpen(false);
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        closeMenu();
        toggle.current?.focus();
      }
    }}>
      <Container className="header-inner">
        <Link href="/" className="wordmark" aria-label="Hidden Manna Music — Home" onClick={closeMenu}>
          <Image src={brandLogo} alt="Hidden Manna Music — Scripture to Sound" className="wordmark-logo" sizes="(min-width: 40rem) 240px, 180px" />
        </Link>
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open}
          aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          <span>{open ? "Close" : "Menu"}</span>
          <span className="menu-symbol" aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <nav id="primary-navigation" aria-label="Primary" className={`primary-nav ${open ? "is-open" : ""}`}>
          <ul>
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenu}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
