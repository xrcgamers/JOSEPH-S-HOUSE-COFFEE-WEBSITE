'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { NavItem } from '@/lib/content'

export function FloatingNavbar({ sections }: { sections: NavItem[] }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateNavbar = () => {
      setScrolled(window.scrollY > 24)

      const viewportAnchor = window.scrollY + window.innerHeight * 0.32
      let current = 'home'

      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (!el) continue

        const top = el.offsetTop
        const bottom = top + el.offsetHeight

        if (viewportAnchor >= top && viewportAnchor < bottom) {
          current = section.id
          break
        }
      }

      const contactEl = document.getElementById('contact')
      if (contactEl) {
        const contactTop = contactEl.offsetTop
        if (window.scrollY + window.innerHeight >= contactTop + 120) {
          current = 'contact'
        }
      }

      setActive(current)
    }

    updateNavbar()

    window.addEventListener('scroll', updateNavbar, { passive: true })
    window.addEventListener('resize', updateNavbar)

    return () => {
      window.removeEventListener('scroll', updateNavbar)
      window.removeEventListener('resize', updateNavbar)
    }
  }, [sections])

  const activeLabel = useMemo(() => {
    if (active === 'contact') return 'Contact'
    return sections.find((section) => section.id === active)?.label ?? 'Home'
  }, [active, sections])

  const handleNavClick = (id: string) => {
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <motion.div
        initial={false}
        animate={{
          width: scrolled
            ? 'min(1120px, calc(100vw - 32px))'
            : 'min(1240px, calc(100vw - 32px))',
          paddingTop: scrolled ? 12 : 16,
          paddingBottom: scrolled ? 12 : 16,
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`relative mx-auto flex items-center justify-between rounded-full border px-5 md:px-7 ${
          scrolled
            ? 'border-white/15 bg-black/50 shadow-2xl backdrop-blur-xl'
            : 'border-white/10 bg-black/20 backdrop-blur-md'
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-3"
          onClick={() => handleNavClick('home')}
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-amber-200/30 bg-amber-100/10">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-200 shadow-[0_0_22px_rgba(253,230,138,0.8)]" />
          </span>

          <div>
            <p className="text-sm font-medium tracking-[0.14em]">
              Joseph&apos;s House
            </p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/45">
              {activeLabel}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {sections.map((item) => {
            const isActive = active === item.id

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-4 py-2 text-sm transition ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white/85'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-white/15 bg-white/10"
                  />
                ) : null}

                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className={`rounded-full px-4 py-2 text-sm tracking-[0.18em] transition ${
              active === 'contact' || scrolled
                ? 'border border-amber-200/20 bg-amber-100/90 text-black'
                : 'border border-white/15 bg-white/8 text-white'
            }`}
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="relative flex h-4 w-5 flex-col justify-between">
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="h-px w-full bg-white"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="h-px w-full bg-white"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="h-px w-full bg-white"
            />
          </span>
        </button>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 12, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="absolute left-0 right-0 top-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/85 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="grid gap-1">
                {sections.map((item) => {
                  const isActive = active === item.id

                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`rounded-2xl px-4 py-3 text-sm transition ${
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'text-white/65 hover:bg-white/8 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        {item.label}
                        {isActive ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_18px_rgba(253,230,138,0.8)]" />
                        ) : null}
                      </span>
                    </a>
                  )
                })}

                <a
                  href="#contact"
                  onClick={() => handleNavClick('contact')}
                  className={`mt-2 rounded-2xl px-4 py-3 text-sm font-medium tracking-[0.16em] transition ${
                    active === 'contact'
                      ? 'bg-amber-100 text-black'
                      : 'bg-amber-100/90 text-black hover:bg-amber-100'
                  }`}
                >
                  Contact
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </header>
  )
}