"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";

const navItems = [
  {
    name: "Home",
    href: "/",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
        />
      </svg>
    ),
  },
  {
    name: "About Me",
    href: "/aboutme",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z"
        />
      </svg>
    ),
  },
  {
    name: "My Projects",
    href: "/myProject",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path strokeLinecap="round" d="M3 8.5h18M6.5 6.25h.01M9.5 6.25h.01" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m10 12.5-2 2 2 2m4-4 2 2-2 2"
        />
      </svg>
    ),
  },
  {
    name: "Connect Me",
    href: "/contact",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // عدم إخفاء النافبار إذا كانت قائمة الموبايل مفتوحة
    if (isMobileMenuOpen) return;

    const previous = lastScrollY.current;
    lastScrollY.current = latest;

    if (latest < 50) {
      setIsHidden(false);
      return;
    }

    if (latest > previous && latest > 80) {
      setIsHidden(true);
    } else if (latest < previous) {
      setIsHidden(false);
    }
  });

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={
        isHidden
          ? { y: -110, opacity: 0, pointerEvents: "none" }
          : { y: 0, opacity: 1, pointerEvents: "auto" }
      }
      transition={{ duration: 0.28, ease: "easeInOut" }}
      className="fixed top-4 left-0 right-0 z-[1500] flex flex-col items-end md:items-center px-4"
    >
      {/* شريط الشاشات الكبيرة (Desktop) */}
      <nav
        dir="ltr"
        className="hidden md:flex items-center justify-center gap-3 px-4 py-2.5 rounded-2xl border border-cyan-400/30 bg-neutral-900/80 backdrop-blur-md shadow-2xl"
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500/25 to-blue-600/25 text-white border border-cyan-400/40 shadow-sm shadow-cyan-500/10"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className={isActive ? "text-cyan-400" : "text-gray-400"}>
                {item.icon}
              </span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* زر الـ 3 خطوط للشاشات الصغيرة (Mobile) */}
      <button
        type="button"
        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        aria-label="Toggle Menu"
        className="md:hidden flex items-center justify-center p-3 rounded-2xl border border-cyan-400/30 bg-neutral-900/80 backdrop-blur-md text-gray-200 hover:text-cyan-400 shadow-2xl transition-colors"
      >
        {isMobileMenuOpen ? (
          // أيقونة الإغلاق (X)
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          // أيقونة الـ 3 خطوط
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {/* القائمة المنسدلة للشاشات الصغيرة */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            dir="ltr"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden mt-2 w-60 flex flex-col gap-1.5 p-3 rounded-2xl border border-cyan-400/30 bg-neutral-900/95 backdrop-blur-md shadow-2xl"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/25 to-blue-600/25 text-white border border-cyan-400/40 shadow-sm shadow-cyan-500/10"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className={isActive ? "text-cyan-400" : "text-gray-400"}>
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}