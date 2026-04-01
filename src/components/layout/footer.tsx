"use client";

import Link from "next/link";
import { useState } from "react";
import { ROUTES } from "@/constants";

const NAV_LINKS = [
  { label: "Shop", href: ROUTES.SHOP },
  { label: "Blog", href: ROUTES.BLOG },
  { label: "Contact", href: ROUTES.CONTACT },
  { label: "Cart", href: ROUTES.CART },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Wishlist", href: ROUTES.WISHLIST },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Twitter", href: "https://www.x.com" },
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "Youtube", href: "https://www.youtube.com" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#0a0a0a] text-white">
      {/* Subscribe row */}
      <div className="border-b border-white/10 px-4 py-10 md:px-8 lg:px-16 lg:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
            Subscribe to
            <br />
            our news later
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEmail("");
            }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none sm:w-64"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a0a] transition-opacity hover:opacity-85 sm:w-auto"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Links grid */}
      <div className="px-4 py-10 md:px-8 lg:px-16 lg:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <p className="text-sm font-bold tracking-widest">ATELIER</p>
            <p className="mt-3 max-w-[280px] text-sm leading-relaxed text-white/45 md:max-w-[200px]">
              A sophisticated e-commerce template designed for modern and
              minimalist brands.
            </p>
            <Link href={ROUTES.CONTACT} className="mt-5 inline-block rounded-full border border-white/30 px-4 py-1.5 text-xs text-white/70 transition-colors hover:border-white/60 hover:text-white">
              Contact Atelier
            </Link>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Navigation
            </h4>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Follow us
            </h4>
            <ul className="mt-4 space-y-3">
              {SOCIAL_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Big brand name */}
      <div className="overflow-hidden leading-none">
        <p className="select-none text-center text-[25vw] font-black tracking-tighter text-white">
          ATELIER
        </p>
      </div>
    </footer>
  );
}
