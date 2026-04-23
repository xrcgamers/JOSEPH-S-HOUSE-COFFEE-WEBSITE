'use client'

import { motion } from 'motion/react'

export function ProcessTimeline({ content }: { content: any }) {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-white/10 px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="absolute inset-0 opacity-20">
        <video className="h-full w-full object-cover" autoPlay muted loop playsInline>
          <source src={content.video} />
        </video>
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
          Process
        </p>

        <h2 className="mt-4 text-4xl font-light md:text-6xl">
          {content.title}
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-white/72 md:text-base">
          {content.body}
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {content.steps.map((step: string, index: number) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-[1.6rem] border border-white/10 bg-white/6 p-5 backdrop-blur-md transition hover:border-amber-200/25 hover:bg-white/10"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/45">
                Step {index + 1}
              </p>
              <p className="mt-3 text-sm leading-7 text-white/82">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}