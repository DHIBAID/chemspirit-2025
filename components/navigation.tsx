"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/committee", label: "Committee" },
    { href: "/speakers", label: "Speakers" },
    { href: "/registration", label: "Registration" },
    { href: "/schedule", label: "Schedule" },
     { href: "/archive", label: "Archive" },

  ];

  return (
    <nav
      className={`bg-dark-primary shadow-lg sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow-xl backdrop-blur-sm" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <Image
              src="/2027/logo.png"
              alt="ChemSpirit 2025 Logo"
              width={125}
              height={40}
              className="group-hover:scale-105 transition-transform duration-200"
            />
            {/* <div className="flex items-center space-x-2">
              <div className="text-2xl font-sansation font-bold text-brand-primary group-hover:scale-105 transition-transform duration-200">
                ChemSpirit
              </div>
              <div className="text-xl font-roboto text-white">2025</div>
            </div> */}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-roboto font-medium transition-all duration-200 hover:scale-105 ${
                  pathname === item.href
                    ? "text-light-accent"
                    : "text-white hover:text-light-accent"
                }`}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
                {pathname === item.href && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-light-accent rounded-full"></div>
                )}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-light-accent hover:bg-transparent transition-colors duration-200"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-dark-primary border-t border-gray-600">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-3 py-2 font-roboto transition-all duration-200 rounded-md ${
                    pathname === item.href
                      ? "text-light-accent bg-gray-800"
                      : "text-white hover:text-light-accent hover:bg-gray-800"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
