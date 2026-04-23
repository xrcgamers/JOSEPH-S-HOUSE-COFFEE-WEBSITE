'use client'

import { motion } from 'motion/react'

export function ExportReadiness({ content }: { content: any }) {
  return (
    <section
      id="export"
      className="relative overflow-hidden border-b border-white/10 px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-amber-200/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
            Export readiness
          </p>

          <h2 className="mt-4 text-4xl font-light md:text-6xl">
            {content.title}
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/72 md:text-base">
            {content.body}
          </p>
        </div>

        <div className="grid gap-4">
          {content.points.map((point: string, index: number) => (
            <motion.div
              key={point}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="rounded-[1.6rem] border border-white/10 bg-white/5 px-5 py-5 text-sm leading-7 text-white/82 backdrop-blur-md transition hover:border-amber-200/25 hover:bg-white/8"
            >
              {point}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}