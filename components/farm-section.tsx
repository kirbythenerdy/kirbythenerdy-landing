import { SectionHeading } from '@/components/section-heading'

export function FarmSection() {
  return (
    <section id="farm" aria-labelledby="farm-title" className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <figure className="flex flex-col gap-4 md:order-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
              <iframe
                src="https://gamma.app/embed/9pg6n7au5mqk2t8"
                title="Green Square: A shared urban greenhouse community"
                allow="fullscreen"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <figcaption className="flex flex-col gap-1 text-sm leading-relaxed text-muted-foreground">
              <span>Green Square: a shared urban greenhouse community — the project deck.</span>
              <a
                href="https://gamma.app/docs/Green-Square-A-shared-urban-greenhouse-community-9pg6n7au5mqk2t8"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                Open the full deck<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </figcaption>
          </figure>
          <div className="flex flex-col gap-8">
            <SectionHeading
              id="farm-title"
              eyebrow="Community"
              title="An urban farm, grown by neighbors."
              intro="Health doesn't start in a clinic. It starts with what's on the table and who's sitting around it."
            />
            <p className="leading-relaxed text-muted-foreground">
              I&apos;m working on a community urban farming project that turns unused city land into
              shared growing space — fresh food for the block, hands-on learning for kids and
              elders, and a place where people actually meet each other. It&apos;s the ground-level
              version of everything else on this page.
            </p>
            <blockquote className="border-l-2 border-accent pl-5 font-serif text-2xl italic leading-snug">
              {'“Care is a practice before it’s a profession.”'}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
