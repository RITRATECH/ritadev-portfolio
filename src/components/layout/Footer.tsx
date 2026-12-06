const currentYear = new Date().getFullYear();

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Research & Blog", href: "#blog" },
  { name: "Achievements", href: "#achievements" },
  { name: "Experience", href: "#experience" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

const expertise = [
  "Fullstack Web Development",
  "Cybersecurity & Security Analysis",
  "Digital Forensics Research",
  "IT Infrastructure & Networking",
  "Systems Engineering",
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/RITRATECH",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/rico-saputra-99327142a/",
  },
  {
    name: "Email",
    href: "mailto:ritratech1@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050b14]/80 px-6 pt-20 pb-8">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-72 w-72 rounded-full bg-cyan-400/[0.05] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Main Footer */}
        <div className="grid gap-14 pb-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand Identity */}
          <div className="lg:col-span-1">
            <a
              href="#home"
              className="inline-block text-2xl font-bold tracking-tight text-white transition-all duration-300 hover:text-cyan-400"
            >
              Ritra<span className="text-cyan-400">Dev.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Building secure digital experiences through modern web
              development, cybersecurity research, and technology innovation.
            </p>

            <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-cyan-400">
              Build. Secure. Innovate.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-block text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-cyan-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Expertise
            </h3>

            <ul className="space-y-4">
              {expertise.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-6 text-gray-400 transition-colors duration-300 hover:text-cyan-400"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Let&apos;s Connect
            </h3>

            <p className="mb-6 text-sm leading-7 text-gray-400">
              Have a project, collaboration, or technical discussion in mind?
              Let&apos;s connect and build something meaningful.
            </p>

            <div className="flex flex-col items-start gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.name !== "Email" ? "_blank" : undefined}
                  rel={
                    link.name !== "Email" ? "noopener noreferrer" : undefined
                  }
                  className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-cyan-400"
                >
                  {link.name}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              ))}
            </div>

            <a
              href="#home"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-400/[0.05] px-5 py-3 text-sm font-medium text-cyan-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/70 hover:bg-cyan-400/[0.12] hover:shadow-[0_0_25px_rgba(34,211,238,0.10)] active:translate-y-0"
            >
              Back to Top
              <span>↑</span>
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs leading-6 text-gray-500">
            © {currentYear} Rico Saputra. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Designed & Developed by{" "}
            <span className="font-medium text-cyan-400">RitraDev</span>
          </p>

          <p className="text-xs text-gray-500">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
