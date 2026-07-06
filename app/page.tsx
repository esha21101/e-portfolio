"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const cards = [
    {
      number: "01",
      title: "Recruiter",
      description:
        "Projects, experience and everything needed in under a minute.",
      href: "/recruiter",
    },
    {
      number: "02",
      title: "Engineer",
      description:
        "Architecture, technical decisions, systems and deep dives.",
      href: "/engineer",
    },
    {
      number: "03",
      title: "Curious",
      description:
        "Experiments, games, easter eggs and hidden corners.",
      href: "/curious",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="max-w-6xl w-full">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >

          <h1 className="text-7xl md:text-8xl font-bold tracking-tight">

            E/

          </h1>

          <p className="text-zinc-400 mt-5 text-lg">

            Choose your perspective

          </p>

          <p className="text-zinc-600 mt-2">

            Everything has layers. Pick one.

          </p>

        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">

          {cards.map((card, index) => (

            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
              }}
            >

              <Link
                href={card.href}
                className="
                block
                border
                border-zinc-800
                rounded-3xl
                p-8
                h-full
                transition-all
                duration-300
                hover:border-white
                hover:-translate-y-2
                hover:bg-zinc-950
                "
              >

                <p className="text-zinc-500">

                  {card.number}

                </p>

                <h2 className="text-3xl font-semibold mt-6">

                  {card.title}

                </h2>

                <p className="text-zinc-400 mt-4 leading-relaxed">

                  {card.description}

                </p>

                <div className="mt-12 text-zinc-300">

                  Explore →

                </div>

              </Link>

            </motion.div>

          ))}

        </div>

      </div>

    </main>
  );
}