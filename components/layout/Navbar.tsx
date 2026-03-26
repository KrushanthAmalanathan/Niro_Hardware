"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/routes";
import Container from "@/components/ui/Container";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Products", href: ROUTES.products },
    { name: "About", href: ROUTES.about },
    { name: "Contact", href: ROUTES.contact },
  ];

  return (
    <header className="fixed top-0 z-50 w-full">
      {/* Glass background */}
      <div className="absolute inset-0 border-b border-white/10 bg-black/35 backdrop-blur-2xl" />

      <Container className="relative flex h-16 items-center justify-between !px-3 sm:!px-4 lg:h-[76px] lg:!px-2">
        {/* LEFT - Logo */}
        <Link
          href={ROUTES.home}
          className="flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-90 sm:gap-3"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:h-12 sm:w-12">
            <Image
              src="/images/niro-logo.png"
              alt="Niro Hardware Logo"
              fill
              priority
              className="object-contain"
            />
          </div>

          {/* Hide text on mobile */}
          <div className="hidden min-w-0 leading-none md:block">
            <span className="block truncate text-[1rem] font-semibold uppercase tracking-[0.16em] text-white lg:text-[1.12rem]">
              Niro Hardware
            </span>
            <span className="mt-1 block truncate text-[0.68rem] uppercase tracking-[0.24em] text-white/50 lg:text-[0.75rem]">
              Premium Hardware Store
            </span>
          </div>
        </Link>

        {/* RIGHT - Navigation */}
        <nav className="flex items-center gap-3 text-[0.85rem] sm:gap-5 sm:text-[0.92rem] lg:gap-7 lg:text-[0.96rem]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative whitespace-nowrap pb-1 transition duration-300 ${
                  isActive ? "text-white" : "text-white/72 hover:text-white"
                }`}
              >
                {item.name}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-white transition-all duration-300 ${
                    isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}