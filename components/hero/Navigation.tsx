"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MENU_ITEMS } from "@/lib/config";

interface NavigationProps {
  isDusk: boolean;
}

export function Navigation({ isDusk }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }

      if (e.key === "Tab" && isOpen && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => {
        const first = modalRef.current?.querySelector<HTMLElement>("a, button");
        first?.focus();
      }, 100);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const textColor = isDusk ? "text-[#F1E9DC]" : "text-[#10181A]";
  const pillBg = isDusk
    ? "bg-[#10181A]/40 border-[#F1E9DC]/20 text-[#F1E9DC] hover:bg-[#10181A]/60"
    : "bg-[#F1E9DC]/40 border-[#12343B]/15 text-[#12343B] hover:bg-[#F1E9DC]/70";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 md:px-12 lg:px-16 py-6 md:py-8 pointer-events-none transition-colors duration-700">
        <div className="pointer-events-auto">
          <Link
            href="/"
            aria-label="SOLENNE Homepage"
            className={`font-serif text-xl sm:text-2xl tracking-[0.25em] font-medium uppercase transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${textColor} focus-visible:ring-2 focus-visible:ring-[#E2A23B] focus-visible:ring-offset-2 rounded-sm`}
          >
            SOLENNE
          </Link>
        </div>

        <div className="pointer-events-auto">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            aria-controls="fullscreen-menu"
            aria-label="Open navigation menu"
            className={`px-5 py-2.5 rounded-full backdrop-blur-md border text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] ${pillBg} focus-visible:ring-2 focus-visible:ring-[#E2A23B] focus-visible:ring-offset-2`}
          >
            Menu
          </button>
        </div>
      </header>

      <div
        id="fullscreen-menu"
        inert={!isOpen}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#10181A] text-[#F1E9DC] p-8 md:p-16 lg:p-24 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? "opacity-100 pointer-events-auto scale-100"
            : "opacity-0 pointer-events-none scale-[0.98]"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-serif text-xl sm:text-2xl tracking-[0.25em] font-medium uppercase text-[#F1E9DC]">
            SOLENNE
          </span>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-label="Close navigation menu"
            className="px-5 py-2 rounded-full border border-[#F1E9DC]/30 text-xs uppercase tracking-[0.18em] text-[#F1E9DC] hover:bg-[#F1E9DC]/10 transition-all duration-200 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[#E2A23B]"
          >
            Close (Esc)
          </button>
        </div>

        <nav className="my-auto">
          <ul className="flex flex-col gap-6 md:gap-8">
            {MENU_ITEMS.map((item, idx) => (
              <li
                key={item.title}
                className="overflow-hidden"
                style={{
                  transitionDelay: isOpen ? `${idx * 75 + 100}ms` : "0ms",
                }}
              >
                <div
                  className={`flex items-baseline gap-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                  }`}
                >
                  <span className="font-sans text-xs tracking-widest text-[#C9A784]">
                    0{idx + 1}
                  </span>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="group flex items-baseline gap-3 font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-tight hover:text-[#E2A23B] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#E2A23B]"
                  >
                    <span>{item.title}</span>
                    {item.isPlaceholder && (
                      <span className="text-xs font-sans uppercase tracking-[0.15em] text-[#C9A784]/60 px-2 py-0.5 border border-[#C9A784]/30 rounded-full font-normal">
                        Coming Soon
                      </span>
                    )}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 text-xs text-[#F1E9DC]/60 font-sans tracking-wide border-t border-[#F1E9DC]/10 pt-6">
          <div>
            <p>Architecture Studio</p>
            <p>Monuments of Light & Honest Stone</p>
          </div>
          <div>
            <a
              href="mailto:hello@solenne.example"
              className="hover:text-[#E2A23B] transition-colors focus-visible:ring-1 focus-visible:ring-[#E2A23B]"
            >
              hello@solenne.example
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
