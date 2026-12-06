"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Development of modern, responsive, and functional websites and web applications tailored to business needs.",
    scope: [
      "Frontend Development",
      "Backend Development",
      "REST API",
      "Responsive UI",
    ],
  },
  {
    number: "02",
    title: "IT Infrastructure & Networking",
    description:
      "Setup, configuration, maintenance, and troubleshooting of network infrastructure and server environments.",
    scope: ["LAN & Wi-Fi", "Router & Switching", "MikroTik", "VPN & Firewall"],
  },
  {
    number: "03",
    title: "Cybersecurity",
    description:
      "Authorized security assessment and analysis to identify vulnerabilities and improve application and system security.",
    scope: [
      "Vulnerability Assessment",
      "API Security Testing",
      "Security Monitoring",
      "Hardening",
    ],
  },
  {
    number: "04",
    title: "IT Support & Troubleshooting",
    description:
      "Technical assistance, root cause analysis, and maintenance to ensure reliable hardware, software, and system operations.",
    scope: [
      "Hardware Support",
      "Software Troubleshooting",
      "Helpdesk",
      "IT Maintenance",
    ],
  },
  {
    number: "05",
    title: "AI & Automation",
    description:
      "Development of AI-powered assistants and automation solutions to streamline repetitive tasks and workflows.",
    scope: [
      "AI Chatbot",
      "LLM API Integration",
      "Python Automation",
      "Workflow Automation",
    ],
  },
  {
    number: "06",
    title: "Database Management",
    description:
      "Structured data management, database maintenance, and backup solutions to support application reliability.",
    scope: ["MySQL", "MariaDB", "SQL", "Database Backup"],
  },
];
const workflow = [
  {
    number: "01",
    title: "Discovery & Consultation",
    description:
      "Understanding client requirements, project goals, and technical challenges to define the right direction.",
  },
  {
    number: "02",
    title: "Planning & Analysis",
    description:
      "Preparing technical strategies, analyzing requirements, and designing an effective solution.",
  },
  {
    number: "03",
    title: "Development & Implementation",
    description:
      "Building, configuring, and implementing solutions based on the agreed technical specifications.",
  },
  {
    number: "04",
    title: "Testing & Delivery",
    description:
      "Performing quality checks, evaluating results, preparing documentation, and delivering the final solution.",
  },
];
export default function Services() {
  const [selectedService, setSelectedService] = useState<
    (typeof services)[number] | null
  >(null);

  return (
    <section id="services" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <ScrollReveal>
          <div className="mb-16">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
              What I Can Do
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              Services & <span className="text-cyan-400">Solutions.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
              Technical solutions across software development, IT
              infrastructure, cybersecurity, and automation.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <ScrollReveal key={service.number} delay={index * 0.12}>
                <button
                  key={service.number}
                  type="button"
                  onClick={() =>
                    setSelectedService(
                      selectedService?.number === service.number
                        ? null
                        : service,
                    )
                  }
                  aria-expanded={selectedService?.number === service.number}
                  className="group flex h-full min-h-[390px] w-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/[0.03] hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.06]"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-sm tracking-widest text-cyan-400">
                      / {service.number}
                    </span>

                    <span className="text-gray-600 transition-colors duration-300 group-hover:text-cyan-400 group-active:text-cyan-400">
                      ↗
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white transition-colors duration-300 group-hover:text-cyan-400 group-active:text-cyan-400">
                    {service.title}
                  </h3>

                  <p className="mt-4 min-h-[100px] text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>

                  <div className="mt-auto border-t border-white/10 pt-6">
                    <p className="mb-4 text-xs uppercase tracking-widest text-gray-500">
                      Scope of Service
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {service.scope.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-300 transition-all duration-300 hover:border-cyan-400/40 hover:text-cyan-400 active:border-cyan-400/60 active:bg-cyan-400/[0.10] active:text-cyan-400"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
          {selectedService && (
            <div className="mt-8 rounded-2xl border border-cyan-400/30 bg-cyan-400/[0.03] p-7 md:p-10">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-cyan-400">
                    Selected Service / {selectedService.number}
                  </p>

                  <h3 className="text-2xl font-bold text-white md:text-3xl">
                    {selectedService.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-sm leading-8 text-gray-400">
                    {selectedService.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  Close ×
                </button>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="mb-4 text-xs uppercase tracking-widest text-gray-500">
                  Service Capabilities
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedService.scope.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-cyan-400/20 bg-cyan-400/[0.05] px-3 py-2 text-xs text-cyan-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
          {/* Workflow Section */}
          <div className="mt-24 border-t border-white/10 pt-20">
            <ScrollReveal>
              <div className="mb-12 max-w-2xl">
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
                  How I Work
                </p>

                <h3 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
                  From Idea to <span className="text-cyan-400">Execution.</span>
                </h3>

                <p className="mt-5 text-sm leading-8 text-gray-400">
                  A structured workflow to ensure every project is planned,
                  developed, tested, and delivered with quality.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {workflow.map((step, index) => (
                  <ScrollReveal key={step.number} delay={index * 0.12}>
                    <article
                      key={step.number}
                      className="group flex h-full min-h-[260px] flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.03] hover:shadow-[0_0_25px_rgba(34,211,238,0.07)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.06]"
                    >
                      <span className="text-sm tracking-widest text-cyan-400">
                        / {step.number}
                      </span>

                      <h4 className="mt-8 text-lg font-semibold text-white transition-colors group-hover:text-cyan-400 group-active:text-cyan-400">
                        {step.title}
                      </h4>

                      <p className="mt-4 min-h-[112px] text-sm leading-7 text-gray-400">
                        {step.description}
                      </p>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
          {/* Call to Action */}
          <ScrollReveal>
            <div className="mt-20 overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.08] to-white/[0.02] p-8 md:p-12">
              <div className="max-w-3xl">
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
                  Let&apos;s Build Something
                </p>

                <h3 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                  Have a Project <span className="text-cyan-400">in Mind?</span>
                </h3>

                <p className="mt-6 max-w-2xl text-sm leading-8 text-gray-400">
                  Have an idea, technical challenge, or project to discuss?
                  Let&apos;s connect and explore how I can help turn your ideas
                  into reliable digital solutions.
                </p>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-cyan-300 active:scale-95"
                >
                  Let&apos;s Work Together
                  <span>↗</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </ScrollReveal>
      </div>
    </section>
  );
}
