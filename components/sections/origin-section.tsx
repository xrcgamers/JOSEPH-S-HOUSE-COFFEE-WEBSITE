import Image from 'next/image'

export function OriginSection({ content }: { content: any }) {
  return (
    <section
      id="origin"
      className="relative overflow-hidden border-b border-white/10 px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-emerald-300/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
            Origin
          </p>

          <h2 className="mt-4 text-4xl font-light md:text-6xl">
            {content.title}
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/72 md:text-base">
            {content.body}
          </p>

          <div className="mt-8 grid gap-3">
            {content.highlights.map((item: string) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/82 backdrop-blur-md transition hover:border-amber-200/25 hover:bg-white/8"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-[2rem] border border-white/10">
          <Image
            src={content.image}
            alt="Joseph's House origin"
            width={1400}
            height={1200}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  )
}