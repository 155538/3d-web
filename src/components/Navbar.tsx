"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import InteractiveHoverButton from "@/components/InteractiveHoverButton";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-container">
        <Link href="/" className="nav-logo" onClick={() => setIsOpen(false)}>
          <span>3D</span>
          <span className="gradient-text-cyan-purple">STUDIO</span>
        </Link>

        {/* Desktop Links */}
        <nav className="nav-desktop">
          <ul className="nav-links">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`nav-link ${isActive ? "active" : ""}`}
                  >
                    {link.name}
                    {isActive && <span className="active-dot" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/contact" style={{ display: "inline-flex" }}>
            <InteractiveHoverButton text="Get Started" />
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`nav-mobile-drawer ${isOpen ? "open" : ""}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <li key={link.path} className="mobile-nav-item">
                <Link
                  href={link.path}
                  className={`mobile-nav-link ${isActive ? "active" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
          <li className="mobile-nav-item">
            <Link
              href="/contact"
              style={{ display: "block", width: "100%" }}
              onClick={() => setIsOpen(false)}
            >
              <InteractiveHoverButton text="Get Started" wide style={{ width: "100%" }} />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
