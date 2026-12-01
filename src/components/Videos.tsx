import { videos as staticVideos } from '../data/content'
import type { ApiNiche } from '../shared/videos-api'
import SocialEmbed from './SocialEmbed'

const gradients = [
  'from-ink to-blue-deep',
  'from-blue-deep to-gold-deep',
  'from-gold-deep to-ink',
  'from-ink to-gold-deep',
  'from-blue-deep to-ink',
]

type Card = { key: string; client: string; tag: string; url?: string; platform?: string; niche?: string }

// nichos vêm do admin (ugc-admin) já ordenados; achata em uma lista só pro carrossel,
// marcando de qual nicho cada vídeo é, pra poder filtrar pelos chips do "Sobre".
// Sem dado do admin ainda (null/undefined ou sem nenhum vídeo), cai no conteúdo estático.
function cardsFrom(niches: ApiNiche[] | null | undefined): Card[] {
  const fromApi = (niches ?? []).flatMap((niche) =>
    niche.videos.map((v) => ({
      key: v.id,
      client: v.title || niche.name,
      tag: v.tag || v.platform,
      url: v.url,
      platform: v.platform,
      niche: niche.name,
    })),
  )
  if (fromApi.length > 0) return fromApi
  return staticVideos.map((v, i) => ({ key: `${v.client}-${i}`, client: v.client, tag: v.tag }))
}

export default function Videos({
  niches,
  selectedNiche,
  onClearNiche,
}: {
  niches?: ApiNiche[] | null
  selectedNiche?: string | null
  onClearNiche?: () => void
}) {
  const allCards = cardsFrom(niches)
  const cards = selectedNiche ? allCards.filter((c) => c.niche === selectedNiche) : allCards

  return (
    <section id="videos" className="w-full bg-white px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <span className="text-[13px] font-bold tracking-[0.2em] text-blue-deep">PORTFÓLIO</span>
        <div className="mt-2.5 mb-7 flex flex-wrap items-center gap-3">
          <h2 className="text-[34px] text-ink">Vídeos &amp; conceitos pra feed</h2>
          {selectedNiche && (
            <button
              type="button"
              onClick={onClearNiche}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-deep/10 px-4 py-1.5 text-[13px] font-semibold text-blue-deep transition hover:bg-blue-deep/20"
            >
              {selectedNiche} ✕
            </button>
          )}
        </div>

        {cards.length === 0 && <p className="mb-4 text-sm text-ink/55">Ainda não tem vídeo nesse nicho.</p>}

        <div className="hscroll flex gap-5.5 overflow-x-auto pb-4.5 [scroll-snap-type:x_mandatory]">
          {cards.map((v, i) => {
            if (v.url && (v.platform === 'instagram' || v.platform === 'tiktok')) {
              return (
                <div key={v.key} className="w-[270px] flex-none [scroll-snap-align:start]">
                  <SocialEmbed platform={v.platform} url={v.url} />
                </div>
              )
            }
            const Card = (
              <div className="media-card w-[220px] flex-none rounded-[22px] bg-bg p-2.5 [scroll-snap-align:start]">
                <div
                  className={`media-card-img flex aspect-[9/16] items-center justify-center rounded-[20px] bg-gradient-to-br ${gradients[i % gradients.length]} text-sm font-semibold text-white/85 transition-transform duration-400`}
                >
                  [ vídeo ]
                </div>
                <p className="mt-2.5 mb-0.5 ml-1 text-[13px] font-semibold text-ink">{v.client}</p>
                <p className="ml-1 text-xs text-ink/55">{v.tag}</p>
              </div>
            )
            return v.url ? (
              <a key={v.key} href={v.url} target="_blank" rel="noopener noreferrer">
                {Card}
              </a>
            ) : (
              <div key={v.key}>{Card}</div>
            )
          })}
        </div>
        <p className="-mt-1 text-[13px] text-ink/50">arraste pro lado pra ver mais →</p>
      </div>
    </section>
  )
}
