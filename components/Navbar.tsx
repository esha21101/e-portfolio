"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-xl bg-black/30 border-b border-white/5">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 h-20">

        <Link
          href="/"
          className="text-3xl font-bold tracking-tight hover:opacity-70 transition"
        >
          E/
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em]">

          <a href="#work" className="hover:text-zinc-400 transition">
            Work
          </a>

          <a href="#about" className="hover:text-zinc-400 transition">
            About
          </a>

          <a href="#skills" className="hover:text-zinc-400 transition">
            Skills
          </a>

          <a href="#contact" className="hover:text-zinc-400 transition">
            Contact
          </a>

        </nav>

      </div>

    </header>
  );
}