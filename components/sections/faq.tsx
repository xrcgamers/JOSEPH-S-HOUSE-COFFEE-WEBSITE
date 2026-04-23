'use client'

import { useState } from 'react'

export function FAQSection({ content }: { content: any }) {
  const [open, setOpen] = useState(0)

  return (
    <section
      id="faq"
      className="border-b border-white/10 px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
          FAQ
        </p>

        <h2 className="mt-4 text-4xl font-light md:text-6xl">
          {content.title}
        </h2>

        <div className="mt-10 grid gap-4">
          {content.items.map((item: any, index: number) => {
            const isOpen = open === index

            return (
              <button
                key={item.question}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 text-left transition hover:border-amber-200/25 hover:bg-white/8"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-light">{item.question}</h3>
                  <span className="text-2xl text-white/50">
                    {isOpen ? '−' : '+'}
                  </span>
                </div>

                {isOpen ? (
                  <p className="mt-4 text-sm leading-7 text-white/68">
                    {item.answer}
                  </p>
                ) : null}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}