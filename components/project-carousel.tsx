'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Project } from '@/data/projects'

export type GalleryImage = {
  src: string
  alt: string
  caption?: string
}

export function ProjectCarousel({
  images,
  visual,
}: {
  images: GalleryImage[]
  visual: Project['visual']
}) {
  const [current, setCurrent] = useState(0)
  const total = images.length
  const active = images[current] ?? images[0]

  function prev() {
    setCurrent((i) => (i - 1 + total) % total)
  }

  function next() {
    setCurrent((i) => (i + 1) % total)
  }

  return (
    <div
      className="detail-carousel"
      onKeyDown={(e) => {
        if (total <= 1) return
        if (e.key === 'ArrowLeft') prev()
        if (e.key === 'ArrowRight') next()
      }}
      tabIndex={total > 1 ? 0 : undefined}
      aria-roledescription={total > 1 ? 'carousel' : undefined}
      aria-label="Galeria de imagens do projeto"
    >
      <div className={`detail-visual detail-visual-${visual}`}>
        <Image
          key={active.src}
          src={active.src}
          alt={active.alt}
          fill
          sizes="(max-width: 650px) calc(100vw - 38px), 1000px"
          className="detail-screenshot"
          priority={current === 0}
        />

        {total > 1 && (
          <>
            <button
              type="button"
              className="carousel-btn carousel-btn-prev"
              onClick={prev}
              aria-label="Imagem anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="carousel-btn carousel-btn-next"
              onClick={next}
              aria-label="Próxima imagem"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="carousel-bar">
          <span className="carousel-caption">
            {active.caption ?? active.alt}
          </span>
          <div className="carousel-controls">
            <div className="carousel-dots" role="tablist" aria-label="Selecionar imagem">
              {images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === current}
                  aria-label={`Ver imagem ${idx + 1} de ${total}`}
                  className={`carousel-dot ${idx === current ? 'is-active' : ''}`}
                  onClick={() => setCurrent(idx)}
                />
              ))}
            </div>
            <span className="carousel-counter">
              {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
