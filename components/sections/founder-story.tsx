import Image from 'next/image'

export function FounderStory({ content }: { content: any }) {
  return (
    <section
      id="story"
      className="relative overflow-hidden border-b border-white/10 px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-amber-200/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
          <Image
            src={content.image}
            alt="Joseph Kaweesa"
            width={1200}
            height={1400}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
              Founder
            </p>
            <p className="mt-2 text-2xl font-light">Joseph Kaweesa</p>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
            Founder story
          </p>

          <h2 className="mt-4 text-4xl font-light md:text-6xl">
            {content.title}
          </h2>

          <div className="mt-6 space-y-5 text-sm leading-7 text-white/72 md:text-base">
            {content.body.map((paragraph: string) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <blockquote className="mt-8 rounded-[1.6rem] border border-white/10 bg-white/5 p-6 text-lg font-light leading-8 text-white/88 backdrop-blur-md">
            “{content.quote}”
          </blockquote>
        </div>
      </div>
    </section>
  )
}