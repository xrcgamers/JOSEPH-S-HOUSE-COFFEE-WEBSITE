'use client'

import { motion } from 'motion/react'

export function HeroSection({ content }: { content: any }) {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden border-b border-white/10 bg-[#0b0908]"
    >
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-45"
          autoPlay
          muted
          loop
          playsInline
          poster={content.poster}
        >
          <source src={content.video} />
        </video>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,240,214,0.18),transparent_35%),linear-gradient(to_bottom,rgba(8,7,7,0.28),rgba(8,7,7,0.76)_55%,rgba(8,7,7,0.98))]" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.07]" />

      <div className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-amber-200/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-32 md:px-10 lg:px-16">
        <div className="grid w-full gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 text-xs uppercase tracking-[0.35em] text-amber-200/85"
            >
              {content.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl text-5xl font-light leading-[0.93] md:text-7xl lg:text-[6.5rem]"
            >
              {content.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-7 max-w-2xl text-sm leading-7 text-white/72 md:text-base"
            >
              {content.body}
            </motion.p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={content.primaryCta.href}
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm tracking-[0.18em] backdrop-blur-md transition hover:bg-white/15"
              >
                {content.primaryCta.label}
              </a>

              <a
                href={content.secondaryCta.href}
                className="rounded-full border border-white/10 px-6 py-3 text-sm tracking-[0.18em] text-white/80 transition hover:border-white/25 hover:text-white"
              >
                {content.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="ml-auto grid w-full max-w-xl gap-4 md:grid-cols-3">
            {content.stats.map((item: any) => (
              <div
                key={item.label}
                className="rounded-[1.6rem] border border-white/12 bg-white/6 p-5 backdrop-blur-xl"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/45">
                  {item.label}
                </p>
                <p className="mt-3 text-2xl font-light">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}