export function ContactFooter({ content }: { content: any }) {
  return (
    <footer id="contact" className="px-6 py-20 md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-12 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
            Contact
          </p>

          <h2 className="mt-4 text-4xl font-light md:text-6xl">
            {content.title}
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/72 md:text-base">
            {content.body}
          </p>
        </div>

        <div className="grid gap-4 text-sm text-white/82">
          <a
            href={`mailto:${content.email}`}
            className="rounded-2xl border border-white/10 bg-black/20 px-5 py-4 transition hover:border-amber-200/25 hover:bg-white/8"
          >
            Email: {content.email}
          </a>

          <a
            href={`tel:${content.phone}`}
            className="rounded-2xl border border-white/10 bg-black/20 px-5 py-4 transition hover:border-amber-200/25 hover:bg-white/8"
          >
            Phone: {content.phone}
          </a>

          <a
            href={`https://wa.me/${content.whatsapp.replace(/\D/g, '')}`}
            className="rounded-2xl border border-white/10 bg-black/20 px-5 py-4 transition hover:border-amber-200/25 hover:bg-white/8"
          >
            WhatsApp: {content.whatsapp}
          </a>

          <div className="flex flex-wrap gap-3 pt-2">
            {content.socials.map((item: any) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70 transition hover:border-amber-200/25 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}