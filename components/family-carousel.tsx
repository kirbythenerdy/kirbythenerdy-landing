'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Pause, Play } from 'lucide-react'

const SLIDE_MS = 2000

const photos = [
  {
    src: '/images/family.jpg',
    alt: "Kirby and her husband seated in white sweaters with their three daughters, all dressed in denim: a toddler on his lap, a smiling girl standing in front, and an infant on Kirby's lap",
    position: 'center top',
  },
  {
    src: '/images/kirby-and-husband.jpg',
    alt: 'Kirby and her husband smiling close together in a selfie at an evening event',
    position: 'center',
  },
  {
    src: '/images/baby.jpg',
    alt: 'Their baby with dark curly hair, wearing a black and cream onesie, looking up from a car seat',
    position: 'center 30%',
  },
]

export function FamilyCarousel() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), SLIDE_MS)
    return () => window.clearInterval(id)
  }, [playing])

  return (
    <figure className="mt-16 flex flex-col gap-4" aria-roledescription="carousel" aria-label="Family photos">
      <div className="relative aspect-square w-full overflow-hidden rounded-lg border bg-muted md:aspect-[16/9]">
        {photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1280px) 1112px, 100vw"
            priority={i === 0}
            aria-hidden={i !== index}
            className={`object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
            style={{ objectPosition: photo.position }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between gap-4">
        <figcaption className="text-sm text-muted-foreground">The people in the vignettes.</figcaption>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-primary' : 'w-2 bg-border hover:bg-muted-foreground'}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            className="flex size-8 items-center justify-center rounded-full border text-foreground hover:bg-muted"
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
        </div>
      </div>
    </figure>
  )
}
