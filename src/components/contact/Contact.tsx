import ScrollReveal from "@/components/ui/ScrollReveal";
const contacts = [
  {
    label: "Email",
    value: "ritratech1@gmail.com",
    href: "mailto:ritratech1@gmail.com",
  },
  {
    label: "GitHub",
    value: "https://github.com/RITRATECH",
    href: "https://github.com/RITRATECH",
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/rico-saputra-99327142a/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.06] md:p-16">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
              Get In Touch
            </p>

            <h2 className="max-w-4xl text-4xl font-bold tracking-tight text-white md:text-7xl">
              Let&apos;s build something
              <span className="text-cyan-400"> meaningful.</span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400">
              Interested in working together, discussing technology, or
              exploring new opportunities? Feel free to reach out. I&apos;m
              always open to meaningful conversations and collaborations.
            </p>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {contacts.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex h-full min-h-[120px] flex-col justify-center rounded-xl border border-white/10 bg-black/30 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/[0.05] hover:shadow-[0_0_25px_rgba(34,211,238,0.08)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.10]"
                >
                  <p className="text-xs uppercase tracking-widest text-gray-500">
                    {contact.label}
                  </p>
                  <p className="mt-3 text-sm font-medium text-white transition-colors duration-300 group-hover:text-cyan-400 group-active:text-cyan-400">
                    {contact.value}
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-14 border-t border-white/10 pt-8">
              <a
                href="https://wa.me/6281331470759"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-cyan-400 px-7 py-4 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] active:translate-y-0 active:bg-cyan-200"
              >
                Chat on WhatsApp
                <span>↗</span>
              </a>
              <a
                href="/documents/Rico-Saputra-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-3 rounded-full border border-cyan-400/40 px-7 py-4 text-sm font-semibold text-cyan-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/[0.10] hover:shadow-[0_0_25px_rgba(34,211,238,0.12)] active:translate-y-0 active:bg-cyan-400/[0.20]"
              >
                View My Resume
                <span>↗</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
