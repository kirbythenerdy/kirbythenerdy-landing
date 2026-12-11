import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

const FIGMA_HOSTS = new Set(['figma.com', 'www.figma.com'])

function toFigmaPrototypePath(shareUrl: string): URL | null {
  try {
    const url = new URL(shareUrl)
    if (url.protocol !== 'https:' || !FIGMA_HOSTS.has(url.hostname)) return null
    const match = url.pathname.match(/^\/(?:proto|design|file)\/([A-Za-z0-9]+)(\/.*)?$/)
    if (!match) return null
    url.pathname = `/proto/${match[1]}${match[2] ?? ''}`
    return url
  } catch {
    return null
  }
}

function toFigmaEmbedUrl(protoUrl: URL): string {
  const embed = new URL(`https://embed.figma.com${protoUrl.pathname}`)
  protoUrl.searchParams.forEach((value, key) => embed.searchParams.set(key, value))
  embed.searchParams.set('scaling', 'scale-down')
  embed.searchParams.set('content-scaling', 'fixed')
  embed.searchParams.set('hide-ui', '1')
  embed.searchParams.set('embed-host', 'share')
  return embed.toString()
}

const goals = [
  { title: 'Patients log flare-ups', body: 'When symptoms hit, what came before, and what helped.' },
  { title: 'Physicians follow along', body: 'A clearer picture of the weeks between appointments.' },
  { title: 'One shared goal', body: 'Pain or trigger management, agreed on and tracked together.' },
]

export function AutonomePrototype() {
  const protoUrl = toFigmaPrototypePath(site.autonomeFigmaUrl)
  const embedUrl = protoUrl ? toFigmaEmbedUrl(protoUrl) : null

  return (
    <div
      id="autonome"
      className="mt-6 grid scroll-mt-24 gap-10 rounded-lg border bg-card p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
            MPH project · Prototype in Figma
          </p>
          <h3 className="font-serif text-4xl">AutonoMe</h3>
          <p className="max-w-prose leading-relaxed text-muted-foreground text-pretty">
            A flare-up tracker for neurology patients and their physicians. Instead of
            reconstructing weeks of symptoms from memory at each visit, patients and care
            teams work from the same record toward a goal they set together.
          </p>
        </div>

        <ul className="flex flex-col gap-4 border-t pt-6">
          {goals.map((goal) => (
            <li key={goal.title} className="flex flex-col gap-1">
              <span className="font-serif text-lg">{goal.title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{goal.body}</span>
            </li>
          ))}
        </ul>

        {protoUrl && (
          <a
            href={protoUrl.toString()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Open the prototype full screen
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="mx-auto w-full max-w-xs overflow-hidden rounded-[2rem] border-8 border-foreground bg-muted md:w-80">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title="AutonoMe interactive prototype, built in Figma"
            className="block aspect-[9/19] w-full"
            loading="lazy"
            allowFullScreen
          />
        ) : (
          <div className="flex aspect-[9/19] w-full items-center justify-center p-6 text-center text-sm leading-relaxed text-muted-foreground">
            Interactive prototype coming soon.
          </div>
        )}
      </div>
    </div>
  )
}
