import type { CSSProperties } from 'react'
import { creator, creatorFullName, niches as staticNiches, whyList } from '../data/content'
import type { ApiNiche } from '../shared/videos-api'

const polaroids = [
  { src: '/images/sections/about1.jpg', r: '-9deg', top: 0, left: 0 },
  { src: '/images/sections/about2.jpg', r: '7deg', top: 64, left: 142 },
  { src: '/images/sections/about3.jpg', r: '-4deg', top: 160, left: 46 },
]

type SobreProps = {
  niches?: ApiNiche[] | null
  selectedNiche?: string | null
  onNicheClick?: (niche: string | null) => void
}

export default function Sobre({ niches: apiNiches, selectedNiche, onNicheClick }: SobreProps) {
  // nomes dos nichos vêm do admin quando configurados; sem isso, usa a lista estática do template
  const niches = apiNiches && apiNiches.length > 0 ? apiNiches.map((n) => n.name) : staticNiches

  return (
    <section id="sobre" className="w-full bg-ink">
      <div className="mx-auto max-w-[640px] px-6 pt-18 pb-18 text-center sm:px-10">
        <span className="text-[13px] font-bold tracking-[0.2em] text-gold">SOBRE MIM</span>
        <h2 className="mt-2.5 text-[36px] text-bg">Oi, eu sou {creator.firstName}.</h2>
        <p className="mx-auto mt-4.5 max-w-[520px] text-base leading-relaxed text-bg/72">{creator.bio}</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          {polaroids.map((p) => (
            <div
              key={p.src}
              className="polaroid w-[141px] rounded-[4px] bg-bg p-2 pb-5.5 shadow-[0_10px_22px_rgba(0,0,0,.35)]"
              style={{ '--r': p.r } as CSSProperties}
            >
              <img src={p.src} alt="" className="aspect-square w-full rounded-sm object-cover" />
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {whyList.map((item, i) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-2xl border border-bg/15 px-5 py-4 text-left text-[14.5px] text-bg/85"
            >
              <span className={i % 2 === 0 ? 'font-extrabold text-gold' : 'font-extrabold text-blue'}>—</span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full bg-gradient-to-b from-ink to-blue">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-10 px-6 text-center sm:px-10">
          <div className="flex-none">
            <span className="text-[13px] font-bold tracking-[0.2em] text-bg">NICHOS &amp; SERVIÇOS</span>
            <div className="mt-4 flex flex-col items-center gap-2.5">
              {niches.map((n) => (
                <a
                  key={n}
                  href="#videos"
                  onClick={() => onNicheClick?.(selectedNiche === n ? null : n)}
                  aria-pressed={selectedNiche === n}
                  className={`inline-block rounded-full px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-1 hover:bg-gold-deep ${
                    selectedNiche === n ? 'bg-gold-deep text-bg' : 'bg-ink text-bg'
                  }`}
                >
                  {n}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-none items-center justify-center">
            <img
              src="/images/sections/nicho-cutout.png"
              alt={creatorFullName}
              className="animate-float max-h-[620px] w-auto self-end object-contain drop-shadow-[0_25px_30px_rgba(0,0,0,.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
