"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";

const NAV_LINKS = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Shop", href: ROUTES.SHOP },
  { label: "Blog", href: ROUTES.BLOG },
  { label: "Contact", href: ROUTES.CONTACT },
];

export default function HeroNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const totalCount = useCartStore((s) => s.totalCount);
  const wishlistCount = useWishlistStore((s) => s.ids.size);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-4 md:px-8 transition-all duration-300",
          "bg-[#0a0a0a]/95 backdrop-blur-md",
          scrolled ? "py-3 shadow-md md:py-4" : "py-4 md:py-5",
        )}
      >
        <Link
          href={ROUTES.HOME}
          className="text-lg font-bold tracking-widest text-white md:text-xl"
        >
          ATELIER
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className={cn(
                "text-[15px] transition-colors",
                "font-medium text-white/85 hover:text-white",
                pathname === href && "text-white",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <button aria-label="Search" className="text-white/80 transition-opacity hover:opacity-70">
            <Search className="h-5 w-5" />
          </button>

          <Link
            href={ROUTES.WISHLIST}
            aria-label="Wishlist"
            className="relative text-white/80 transition-opacity hover:opacity-70"
          >
            <Heart className="h-5 w-5" />
            <AnimatePresence>
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.4, 1] }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <Link
            id="cart-icon"
            href={ROUTES.CART}
            aria-label="Cart"
            className="relative text-white/80 transition-opacity hover:opacity-70"
          >
            <ShoppingBag className="h-5 w-5" />
            <AnimatePresence>
              {totalCount > 0 && (
                <motion.span
                  key={totalCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.4, 1] }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-foreground"
                >
                  {totalCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <Link
            href={ROUTES.SHOP}
            className="hidden rounded-full bg-white px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/90 lg:block"
          >
            Shop all items
          </Link>

          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center text-white/80 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-60 bg-black/50 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 z-70 flex h-full w-[280px] flex-col bg-[#0a0a0a] p-6"
            >
              <button
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="mb-8 self-end text-white/70"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="flex flex-col gap-1">
                {NAV_LINKS.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    className={cn(
                      "rounded-lg px-4 py-3.5 text-base font-medium transition-colors",
                      pathname === href
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto">
                <Link
                  href={ROUTES.SHOP}
                  className="block w-full rounded-full bg-white py-3 text-center text-sm font-semibold text-foreground"
                >
                  Shop all items
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
