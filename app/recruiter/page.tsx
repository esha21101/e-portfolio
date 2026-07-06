import Link from "next/link";

const skills = [
  "Python",
  "C++",
  "Java",
  "React",
  "Next.js",
  "FastAPI",
  "Node.js",
  "Docker",
  "PostgreSQL",
  "MongoDB",
  "Git",
  "Linux",
];

export default function RecruiterPage() {
  return (
    <main className="bg-black text-white">

      {/* Navbar */}

      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md">

        <div className="max-w-7xl mx-auto px-8 py-7">

          <Link
            href="/"
            className="text-2xl font-bold tracking-tight"
          >
            E/
          </Link>

        </div>

      </nav>

      {/* Hero */}

      <section className="min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-8 w-full">

          <p className="uppercase tracking-[0.3em] text-zinc-500">

            Software Engineer

          </p>

          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold leading-none mt-6">

            Esha
            <br />
            Markam

          </h1>

          <p className="text-zinc-400 text-xl max-w-2xl mt-10 leading-relaxed">

            Building thoughtful software,
            AI systems and scalable products.

          </p>

          <div className="flex gap-4 mt-12 flex-wrap">

            <button
              className="
              border
              border-zinc-800
              rounded-full
              px-6
              py-3
              hover:border-white
              transition
              "
            >
              Resume
            </button>

            <button
              className="
              border
              border-zinc-800
              rounded-full
              px-6
              py-3
              hover:border-white
              transition
              "
            >
              Github
            </button>

            <button
              className="
              border
              border-zinc-800
              rounded-full
              px-6
              py-3
              hover:border-white
              transition
              "
            >
              LinkedIn
            </button>

          </div>

        </div>

      </section>

      {/* Selected Work */}

      <section className="max-w-7xl mx-auto px-8 py-40">

        <h2 className="text-5xl font-bold">

          Selected Work

        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-14">

          <div
            className="
            border
            border-zinc-800
            rounded-3xl
            p-8
            hover:border-white
            hover:-translate-y-2
            transition-all
            duration-300
            "
          >

            <h3 className="text-2xl font-semibold">

              BugLens AI

            </h3>

            <p className="text-zinc-400 mt-4">

              Turn screen recordings into structured bug reports.

            </p>

            <p className="mt-10">

              Explore →

            </p>

          </div>

          <div
            className="
            border
            border-zinc-800
            rounded-3xl
            p-8
            hover:border-white
            hover:-translate-y-2
            transition-all
            duration-300
            "
          >

            <h3 className="text-2xl font-semibold">

              RecruitIQ AI

            </h3>

            <p className="text-zinc-400 mt-4">

              Rank candidates beyond keyword matching.

            </p>

            <p className="mt-10">

              Explore →

            </p>

          </div>

          <div
            className="
            border
            border-zinc-800
            rounded-3xl
            p-8
            hover:border-white
            hover:-translate-y-2
            transition-all
            duration-300
            "
          >

            <h3 className="text-2xl font-semibold">

              ProjeX

            </h3>

            <p className="text-zinc-400 mt-4">

              Project management for modern teams.

            </p>

            <p className="mt-10">

              Explore →

            </p>

          </div>

        </div>

      </section>

      {/* About */}

      <section className="max-w-7xl mx-auto px-8 py-40">

        <h2 className="text-5xl font-bold">

          About

        </h2>

        <p className="text-zinc-400 text-xl leading-relaxed max-w-4xl mt-10">

          ECE graduate passionate about backend engineering,
          AI systems and developer tools.

          I enjoy building products that feel thoughtful,
          scalable and genuinely useful.

        </p>

      </section>

      {/* Skills */}

      <section className="max-w-7xl mx-auto px-8 py-40">

        <h2 className="text-5xl font-bold">

          Skills

        </h2>

        <div className="flex flex-wrap gap-4 mt-14">

          {skills.map((skill) => (

            <div
              key={skill}
              className="
              border
              border-zinc-800
              rounded-full
              px-5
              py-3
              hover:border-white
              transition
              "
            >

              {skill}

            </div>

          ))}

        </div>

      </section>

      {/* Experience */}

      <section className="max-w-7xl mx-auto px-8 py-40">

        <h2 className="text-5xl font-bold">

          Experience

        </h2>

        <div className="mt-16 space-y-14">

          <div>

            <p className="text-zinc-500">

              2025

            </p>

            <h3 className="text-2xl mt-2">

              B.Tech ECE Graduate

            </h3>

          </div>

          <div>

            <p className="text-zinc-500">

              2026

            </p>

            <h3 className="text-2xl mt-2">

              Building AI Products

            </h3>

          </div>

          <div>

            <p className="text-zinc-500">

              Present

            </p>

            <h3 className="text-2xl mt-2">

              Exploring Backend Engineering

            </h3>

          </div>

        </div>

      </section>

      {/* Contact */}

      <section className="max-w-7xl mx-auto px-8 py-40">

        <h2 className="text-5xl font-bold">

          Contact

        </h2>

        <p className="text-zinc-400 text-xl mt-10">

          Let's build something meaningful.

        </p>

        <div className="flex gap-6 mt-12 flex-wrap">

          <button
            className="
            border
            border-zinc-800
            rounded-full
            px-6
            py-3
            hover:border-white
            transition
            "
          >

            Email

          </button>

          <button
            className="
            border
            border-zinc-800
            rounded-full
            px-6
            py-3
            hover:border-white
            transition
            "
          >

            Github

          </button>

          <button
            className="
            border
            border-zinc-800
            rounded-full
            px-6
            py-3
            hover:border-white
            transition
            "
          >

            LinkedIn

          </button>

        </div>

      </section>

    </main>
  );
}