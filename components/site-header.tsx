import { site } from '@/lib/site'

const links = [
  { href: '#about', label: 'About' },
  { href: '#writing', label: 'Writing' },
  { href: '#healthcare', label: 'Healthcare' },
  { href: '#notary', label: 'Notary' },
  { href: '#farm', label: 'Farm' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:flex-nowrap sm:py-4">
        <a href="#top" className="font-serif text-xl italic tracking-tight">
          {site.name}
        </a>
        <nav
          aria-label="Sections"
          className="order-last -mx-5 w-[calc(100%+2.5rem)] overflow-x-auto px-5 sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:px-0"
        >
          <ul className="flex items-center gap-5 whitespace-nowrap text-sm text-muted-foreground md:gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#contact"
          className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-opacity hover:opacity-90"
        >
          Contact
        </a>
      </div>
    </header>
  )
}
