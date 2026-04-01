"use client";

import { usePathname } from "next/navigation";
import HeroNavbar from "@/components/layout/HeroNavbar";
import CommunitySection from "@/components/landing/CommunitySection";
import { Footer } from "@/components/layout";
import { cn } from "@/lib/utils";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      <HeroNavbar />
      <main className={cn("flex-1", !isHome && "pt-[72px]")}>{children}</main>
      <CommunitySection />
      <Footer />
    </>
  );
}
