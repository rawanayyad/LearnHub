"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, Menu, Search, ShoppingCart, X } from "lucide-react";
import { useStore } from "./StoreContext";

const links = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { cart, user, enrolled, signOut } = useStore();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const close = () => setOpen(false);
  const showMyCourses = user !== null || enrolled.length > 0;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={close} className="flex items-center gap-2">
          <span className="flex size-10 items-center justify-center rounded-lg bg-blue-600 text-white">
            <BookOpen className="size-6" />
          </span>
          <span className="text-xl font-semibold">LearnHub</span>
        </Link>

        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`text-sm hover:text-blue-600 ${isActive(link.href) ? "text-blue-600" : "text-gray-700"}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/courses#search"
            aria-label="Search courses"
            className="hidden rounded-lg p-2.5 hover:bg-gray-100 sm:block"
          >
            <Search className="size-5" />
          </Link>
          <Link
            href="/cart"
            onClick={close}
            aria-label={`Cart, ${cart.length} ${cart.length === 1 ? "course" : "courses"}`}
            className="relative rounded-lg p-2.5 hover:bg-gray-100"
          >
            <ShoppingCart className="size-5" />
            {cart.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex size-4.5 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
                {cart.length}
              </span>
            )}
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            {showMyCourses && (
              <Link href="/my-courses" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100">
                My Courses
              </Link>
            )}
            {user ? (
              <button
                onClick={signOut}
                className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
              >
                Sign Out
              </button>
            ) : (
              <>
                <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100">
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="cursor-pointer rounded-lg p-2.5 hover:bg-gray-100 md:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
          {[...links, ...(showMyCourses ? [{ name: "My Courses", href: "/my-courses" }] : [])].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`block rounded-lg px-3 py-3 ${isActive(link.href) ? "bg-blue-50 text-blue-600" : "hover:bg-gray-100"}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-3 flex gap-3 border-t border-gray-200 pt-4">
            {user ? (
              <button
                onClick={() => {
                  signOut();
                  close();
                }}
                className="flex-1 cursor-pointer rounded-lg border border-gray-300 py-2.5 font-medium"
              >
                Sign Out
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={close}
                  className="flex-1 rounded-lg border border-gray-300 py-2.5 text-center font-medium"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={close}
                  className="flex-1 rounded-lg bg-blue-600 py-2.5 text-center font-medium text-white"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
