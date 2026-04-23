import Image from 'next/image'

export function ProductShowcase({ content }: { content: any }) {
  return (
    <section
      id="coffee"
      className="relative overflow-hidden border-b border-white/10 px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-300/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
          Coffee
        </p>

        <div className="mt-4 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <h2 className="text-4xl font-light md:text-6xl">
              {content.title}
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/72 md:text-base">
              {content.intro}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {content.items.map((item: any) => (
            <article
              key={item.name}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 transition duration-500 hover:-translate-y-2 hover:border-amber-200/25 hover:bg-white/8"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={900}
                  height={1200}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/75 backdrop-blur-md">
                  Robusta
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-light">{item.name}</h3>
                <p className="mt-4 text-sm leading-7 text-white/68">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}