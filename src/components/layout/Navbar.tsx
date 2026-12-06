"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#blog" },
  { name: "Achievements", href: "#achievements" },
  { name: "Experience", href: "#experience" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <Link
          href="#home"
          className="text-2xl font-bold tracking-tight text-white transition-all duration-300 hover:text-cyan-400"
        >
          Ritra<span className="text-cyan-400">Dev</span>
          <span className="text-cyan-400">.</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative text-sm text-gray-400 transition-colors duration-300 hover:text-cyan-400"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] p-2 text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-400/[0.05] hover:text-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.10)] active:translate-y-0 active:border-cyan-400/70 active:bg-cyan-400/[0.10] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        {/* Contact Button */}
        <Link
          href="#contact"
          className="hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2.5 text-sm font-medium text-cyan-400 transition-all duration-300 hover:bg-cyan-400 hover:text-black md:block"
        >
          Let&apos;s Talk ↗
        </Link>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Background Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 top-20 z-40 bg-black/70 backdrop-blur-sm md:hidden"
              />

              {/* Side Drawer */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                className="fixed right-0 top-20 z-50 h-[calc(100dvh-5rem)] w-[min(85vw,380px)] overflow-y-auto border-l border-cyan-400/20 bg-[#050b14]/95 px-6 py-8 shadow-[-20px_0_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl md:hidden"
              >
                <div className="mb-8 flex items-center justify-between">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                    Navigation
                  </p>

                  <span className="text-xs text-gray-500">RitraDev.id</span>
                </div>

                <div className="flex flex-col gap-3">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 25 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.04,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-sm text-gray-300 transition-all duration-300 hover:translate-x-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] hover:text-cyan-400 active:border-cyan-400/60 active:bg-cyan-400/[0.10] active:text-cyan-400"
                      >
                        {link.name}

                        <span className="text-cyan-400 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                          ↗
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
