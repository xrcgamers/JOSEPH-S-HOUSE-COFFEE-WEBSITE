import Image from 'next/image'

export function GalleryGrid({ content }: { content: any }) {
  return (
    <section
      id="gallery"
      className="border-b border-white/10 px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
          Gallery
        </p>

        <div className="mt-4 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <h2 className="text-4xl font-light md:text-6xl">
              {content.title}
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/72 md:text-base">
              {content.intro}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black">
            <video
              className="h-[280px] w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/media/josephs-house-gallery-01.jpg"
            >
              <source src="/media/josephs-house-processing.mp4" type="video/mp4" />
            </video>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/75 backdrop-blur-md">
              Farm motion
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {content.items.map((src: string, index: number) => (
            <div
              key={src}
              className={`group overflow-hidden rounded-[2rem] border border-white/10 ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <Image
                src={src}
                alt={`Joseph's House gallery image ${index + 1}`}
                width={1400}
                height={1000}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}