import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site'

const bioethicsTopics = [
  'Informed consent and the paperwork of trust',
  'Patient data, privacy, and who gets to read the record',
  'Equity in clinical research participation',
  'Food access as a determinant of health',
]

export function WritingSection() {
  return (
    <section id="writing" aria-labelledby="writing-title" className="border-t bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading
          id="writing-title"
          eyebrow="Writing"
          title="Writing toward a fully voiced life."
          intro="The writing comes first because it's where I learned to speak up for myself, and everything else grew out of that."
        />

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <article className="flex flex-col gap-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/writing-desk.png"
                alt="Open notebook, manuscript pages, a fountain pen and a pressed leaf on a desk"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <h3 className="font-serif text-3xl">The memoir, in vignettes</h3>
            <p className="leading-relaxed text-muted-foreground">
              Small, exact scenes from waiting rooms, kitchen tables, and exam rooms, each one
              about a moment I spoke up or wished I had. Read together, they trace what it
              takes to live fully voiced: knowing what you need, saying it out loud, and being
              heard. The manuscript is in progress.
            </p>
          </article>

          <div className="flex flex-col gap-10">
            <article className="flex flex-col gap-4 rounded-lg bg-primary p-8 text-primary-foreground">
              <p className="text-xs font-medium uppercase tracking-[0.25em] opacity-80">
                Substack · First posts coming soon
              </p>
              <h3 className="flex flex-col gap-1 font-serif">
                <span className="text-3xl italic">{site.substackName}</span>
                <span className="text-lg opacity-80">the postscript</span>
              </h3>
              <p className="leading-relaxed opacity-90">
                The memoir ends; the living doesn&apos;t. The Substack is where I keep practicing
                a fully voiced life in real time: what happened next, what I got wrong, and
                what I&apos;m still learning to say.
              </p>
              <a
                href={site.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-md bg-primary-foreground px-4 py-2.5 text-sm font-medium text-primary transition-opacity hover:opacity-90"
              >
                Subscribe to {site.substackName}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>

            <article className="flex flex-col gap-4">
              <h3 className="font-serif text-3xl">Medical research & bioethics</h3>
              <p className="leading-relaxed text-muted-foreground">
                Essays and research writing at the intersection of medicine, data, and dignity.
                Current threads I&apos;m pulling on:
              </p>
              <ul className="flex flex-col divide-y border-y">
                {bioethicsTopics.map((topic) => (
                  <li key={topic} className="py-3 font-serif text-lg italic">
                    {topic}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
