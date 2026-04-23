'use client'

import { motion } from 'motion/react'

export function GlobalReach3D({ content }: { content: any }) {
  return (
    <section
      id="global"
      className="relative overflow-hidden border-b border-white/10 px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,230,138,0.08),transparent_42%)]" />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
            Global reach
          </p>

          <h2 className="mt-4 text-4xl font-light md:text-6xl">
            {content.title}
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/72 md:text-base">
            {content.body}
          </p>
        </div>

        <div className="relative h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.16),transparent_38%),linear-gradient(to_bottom,#14100d,#0b0908)] shadow-2xl">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20" />

          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotateX: 18 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-200/20 bg-[radial-gradient(circle_at_35%_30%,rgba(255,244,214,0.22),rgba(120,53,15,0.12)_35%,rgba(15,23,42,0.9)_72%)] shadow-[0_0_90px_rgba(251,191,36,0.18)]"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-34px] rounded-full border border-amber-200/20"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-10px] rounded-full border border-white/10"
            />

            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
            <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="absolute left-[44%] top-[56%] h-3 w-3 rounded-full bg-amber-200 shadow-[0_0_24px_rgba(253,230,138,0.9)]" />
            <div className="absolute left-[64%] top-[38%] h-2 w-2 rounded-full bg-white/80 shadow-[0_0_18px_rgba(255,255,255,0.7)]" />
            <div className="absolute left-[28%] top-[42%] h-2 w-2 rounded-full bg-white/50 shadow-[0_0_18px_rgba(255,255,255,0.5)]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="absolute bottom-6 left-6 right-6 rounded-[1.4rem] border border-white/10 bg-black/30 p-5 backdrop-blur-xl"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-amber-200/70">
              Trade signal
            </p>
            <p className="mt-2 text-xl font-light">
              Uganda origin. International conversations welcome.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}