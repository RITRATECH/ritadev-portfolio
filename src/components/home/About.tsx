import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
export default function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <ScrollReveal className="mb-16">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
              Get to know me
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              About <span className="text-cyan-400">Me.</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Content */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Biography & Profile Photo */}
          <div>
            {/* Profile Photo */}
            {/* Profile Photo */}
            <ScrollReveal className="mb-10">
              <div className="group relative max-w-sm rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)] active:translate-y-0">
                <div className="relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#0c1420] transition-all duration-300 group-hover:border-cyan-400/70">
                  <Image
                    src="/images/profile.png"
                    alt="Rico Saputra - RitraDev"
                    width={600}
                    height={700}
                    priority
                    className="h-[420px] w-full object-cover object-center transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050b14]/80 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5">
                    <p className="text-lg font-bold text-white">Rico Saputra</p>
                    <p className="text-sm text-cyan-400">
                      Developer & Security Enthusiast
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-xl leading-9 text-gray-300">
                I&apos;m{" "}
                <span className="font-semibold text-white">Rico Saputra</span>,
                a technology enthusiast passionate about building digital
                products and understanding how technology works beneath the
                surface.
              </p>

              <p className="mt-6 leading-8 text-gray-400">
                My journey revolves around web development, cybersecurity
                research, and continuous learning. I enjoy transforming ideas
                into functional applications while exploring security, system
                architecture, and emerging technologies.
              </p>

              <p className="mt-6 leading-8 text-gray-400">
                I believe great technology is not only about how it looks or
                works, but also about how secure, reliable, and meaningful it is
                to the people who use it.
              </p>
            </ScrollReveal>
          </div>

          {/* Focus Areas */}
          <ScrollReveal delay={0.3}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="group flex h-full min-h-[260px] flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.06]">
                <div className="mb-5 text-2xl text-cyan-400">01</div>
                <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-cyan-400 group-active:text-cyan-400">
                  Web Development
                </h3>
                <p className="mt-3 min-h-[84px] text-sm leading-7 text-gray-400">
                  Building modern, responsive, and functional digital
                  experiences using current web technologies.
                </p>
              </div>

              <div className="group flex h-full min-h-[260px] flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.06]">
                <div className="mb-5 text-2xl text-cyan-400">02</div>
                <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-cyan-400 group-active:text-cyan-400">
                  Cybersecurity
                </h3>
                <p className="mt-3 min-h-[84px] text-sm leading-7 text-gray-400">
                  Learning application security, vulnerability analysis, and
                  defensive practices through authorized labs and research.
                </p>
              </div>

              <div className="group flex h-full min-h-[260px] flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.06]">
                <div className="mb-5 text-2xl text-cyan-400">03</div>
                <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-cyan-400 group-active:text-cyan-400">
                  Research & Learning
                </h3>
                <p className="mt-3 min-h-[84px] text-sm leading-7 text-gray-400">
                  Exploring technical problems, conducting research, documenting
                  findings, and continuously developing new skills.
                </p>
              </div>

              <div className="group flex h-full min-h-[260px] flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.06]">
                <div className="mb-5 text-2xl text-cyan-400">04</div>
                <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-cyan-400 group-active:text-cyan-400">
                  Problem Solving
                </h3>
                <p className="mt-3 min-h-[84px] text-sm leading-7 text-gray-400">
                  Approaching challenges analytically and turning complex ideas
                  into practical solutions.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
