import Image from "next/image";
import Link from "next/link";

const tech = [
  "Next.js",
  "FastAPI",
  "Python",
  "Gemini",
  "OCR",
  "Docker",
  "PostgreSQL",
];

export default function BugLensPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/40 border-b border-zinc-900">

        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

          <Link
            href="/recruiter"
            className="text-2xl font-bold"
          >
            E/
          </Link>

          <Link
            href="/recruiter"
            className="text-zinc-400 hover:text-white transition"
          >
            ← Back
          </Link>

        </div>

      </header>

      {/* HERO */}

      <section className="max-w-7xl mx-auto px-8 pt-28 pb-20">

        <p className="uppercase tracking-[0.35em] text-zinc-500">

          Project 01

        </p>

        <h1 className="text-7xl lg:text-8xl font-bold mt-6">

          BugLens AI

        </h1>

        <p className="text-zinc-400 text-xl leading-relaxed max-w-3xl mt-8">

          Turn screen recordings into structured,
          AI-powered bug reports using OCR,
          frame extraction and Large Language Models.

        </p>

      </section>

      {/* Screenshot */}

      <section className="max-w-7xl mx-auto px-8">

        <div className="overflow-hidden rounded-3xl border border-zinc-800">

          <Image
            src="/images/buglens.jpeg"
            alt="BugLens AI"
            width={1600}
            height={900}
            className="w-full transition duration-500 hover:scale-105"
            priority
          />

        </div>

      </section>

      {/* Project Overview */}

      <section className="max-w-7xl mx-auto px-8 py-28 grid lg:grid-cols-2 gap-20">

        <div>

          <p className="text-zinc-500 uppercase tracking-[0.3em]">

            Overview

          </p>

          <h2 className="text-5xl font-bold mt-6">

            What is BugLens?

          </h2>

        </div>

        <div className="text-zinc-400 text-lg leading-9">

          BugLens AI transforms screen recordings into
          complete bug reports automatically.

          Instead of manually writing steps,
          developers upload a recording and the
          system extracts frames, detects on-screen
          text, identifies possible issues and
          generates structured bug reports using AI.

        </div>

      </section>

      {/* Features */}

      <section className="max-w-7xl mx-auto px-8 py-20">

        <h2 className="text-5xl font-bold">

          Features

        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

          {[
            "Frame Extraction",
            "OCR",
            "AI Bug Reports",
            "FastAPI Backend",
          ].map((feature) => (

            <div
              key={feature}
              className="border border-zinc-800 rounded-3xl p-8 hover:border-white transition"
            >

              <h3 className="text-xl font-semibold">

                {feature}

              </h3>

            </div>

          ))}

        </div>

      </section>

      {/* Tech Stack */}

      <section className="max-w-7xl mx-auto px-8 py-24">

        <h2 className="text-5xl font-bold">

          Tech Stack

        </h2>

        <div className="flex flex-wrap gap-4 mt-12">

          {tech.map((item) => (

            <div
              key={item}
              className="border border-zinc-800 rounded-full px-6 py-3 hover:border-white transition"
            >

              {item}

            </div>

          ))}

        </div>

      </section>

      {/* Lessons */}

      <section className="max-w-7xl mx-auto px-8 py-24">

        <h2 className="text-5xl font-bold">

          Lessons Learned

        </h2>

        <p className="text-zinc-400 text-lg leading-9 max-w-4xl mt-10">

          Building BugLens taught me how to combine
          computer vision, OCR, backend engineering
          and LLMs into one complete developer tool.
          The biggest challenge was connecting
          multiple AI components into a seamless
          workflow while keeping the application
          responsive.

        </p>

      </section>

      {/* Buttons */}

      <section className="max-w-7xl mx-auto px-8 pb-28">

        <div className="flex gap-5 flex-wrap">

          <button className="border border-zinc-800 rounded-full px-7 py-3 hover:border-white transition">

            Live Demo ↗

          </button>

          <button className="border border-zinc-800 rounded-full px-7 py-3 hover:border-white transition">

            GitHub ↗

          </button>

        </div>

      </section>

    </main>
  );
}