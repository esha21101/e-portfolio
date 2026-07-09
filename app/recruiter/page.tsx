import Navbar from "@/components/Navbar";
import HeroSphere from "@/components/HeroSphere";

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

const projects = [
  {
    title: "BugLens AI",
    desc: "Turn screen recordings into structured bug reports.",
  },
  {
    title: "RecruitIQ AI",
    desc: "Rank candidates beyond keyword matching.",
  },
  {
    title: "ProjeX",
    desc: "Modern project management for engineering teams.",
  },
];

export default function RecruiterPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      <Navbar />

      {/* HERO */}

      <section className="min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-8 w-full grid lg:grid-cols-2 gap-20 items-center">

          <div>

            <p className="uppercase tracking-[0.4em] text-zinc-500">

              Software Engineer

            </p>

            <h1 className="text-7xl md:text-8xl xl:text-9xl font-bold leading-none mt-6">

              Esha
              <br />
              Markam

            </h1>

            <p className="text-zinc-400 text-xl mt-10 max-w-xl leading-relaxed">

              Building thoughtful software,
              AI systems and scalable products.

            </p>

            <div className="flex flex-wrap gap-4 mt-12">

              <button className="group border border-zinc-800 rounded-full px-7 py-3 hover:border-white transition-all duration-300">

                Resume ↗

              </button>

              <button className="group border border-zinc-800 rounded-full px-7 py-3 hover:border-white transition-all duration-300">

                Github ↗

              </button>

              <button className="group border border-zinc-800 rounded-full px-7 py-3 hover:border-white transition-all duration-300">

                LinkedIn ↗

              </button>

            </div>

          </div>

          <div className="flex justify-center">

            <HeroSphere />

          </div>

        </div>

      </section>

      {/* WORK */}

      <section
        id="work"
        className="max-w-7xl mx-auto px-8 py-32"
      >

        <h2 className="text-5xl font-bold mb-16">

          Selected Work

        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project) => (

            <div
              key={project.title}
              className="border border-zinc-800 rounded-3xl p-8 hover:border-white hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >

              <h3 className="text-2xl font-semibold">

                {project.title}

              </h3>

              <p className="text-zinc-400 mt-5 leading-relaxed">

                {project.desc}

              </p>

              <div className="mt-10">

                Explore →

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="max-w-7xl mx-auto px-8 py-32"
      >

        <h2 className="text-5xl font-bold">

          About

        </h2>

        <p className="text-zinc-400 text-xl max-w-4xl mt-10 leading-relaxed">

          I'm an Electronics and Communication Engineering graduate who enjoys
          building AI-powered products, backend systems and developer tools.

          I care about clean architecture, intuitive user experiences and
          solving real-world problems through software.

        </p>

      </section>

      {/* SKILLS */}

      <section
        id="skills"
        className="max-w-7xl mx-auto px-8 py-32"
      >

        <h2 className="text-5xl font-bold">

          Skills

        </h2>

        <div className="flex flex-wrap gap-4 mt-14">

          {skills.map((skill) => (

            <div
              key={skill}
              className="border border-zinc-800 rounded-full px-6 py-3 hover:border-white hover:bg-zinc-900 transition-all"
            >

              {skill}

            </div>

          ))}

        </div>

      </section>

      {/* EXPERIENCE */}

      <section className="max-w-7xl mx-auto px-8 py-32">

        <h2 className="text-5xl font-bold">

          Experience

        </h2>

        <div className="mt-16 space-y-16">

          <div>

            <p className="text-zinc-500">

              2025

            </p>

            <h3 className="text-3xl mt-2">

              B.Tech in Electronics & Communication Engineering

            </h3>

          </div>

          <div>

            <p className="text-zinc-500">

              2026

            </p>

            <h3 className="text-3xl mt-2">

              Building AI Applications & Full Stack Projects

            </h3>

          </div>

        </div>

      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="max-w-7xl mx-auto px-8 py-32"
      >

        <h2 className="text-5xl font-bold">

          Contact

        </h2>

        <p className="text-zinc-400 text-xl mt-8">

          Let's build something meaningful together.

        </p>

        <div className="flex flex-wrap gap-5 mt-12">

          <button className="border border-zinc-800 rounded-full px-7 py-3 hover:border-white transition">

            Email

          </button>

          <button className="border border-zinc-800 rounded-full px-7 py-3 hover:border-white transition">

            Github

          </button>

          <button className="border border-zinc-800 rounded-full px-7 py-3 hover:border-white transition">

            LinkedIn

          </button>

        </div>

      </section>

    </main>
  );
}