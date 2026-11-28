import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'

type Video = {
  title: string
  description: string
  /**
   * The video's YouTube link, pasted as-is: `youtube.com/watch?v=…`,
   * `youtu.be/…` and `youtube.com/shorts/…` all work. Leave unset until the
   * video is ready.
   */
  youtube?: string
}

type Section = {
  id: string
  eyebrow: string
  title: string
  accent: string
  intro: string
  videos: readonly Video[]
}

// Placeholder copy throughout — replace with the real descriptions and links.
const SECTIONS: readonly Section[] = [
  {
    id: 'vlogs',
    eyebrow: 'Vlogs du cours',
    title: 'Mes',
    accent: 'vlogs',
    intro: 'Trois vlogs en français, réalisés au fil du semestre.',
    videos: [
      {
        title: 'Je me présente',
        description: 'Vlog #1 : je me présente en français.',
        youtube: 'https://youtu.be/IoZoWLJy2Sg',
      },
      {
        title: 'Mon temps libre',
        description: 'Vlog #2 : mon temps libre.',
        youtube: 'https://youtu.be/7uI9XN99Gc4',
      },
      {
        title: 'Recette',
        description: 'Vlog #3 : une recette racontée en français.',
        youtube: 'https://youtu.be/ul3xaNwPJLQ',
      },
    ],
  },
  {
    id: 'french-on-my-own',
    eyebrow: 'French on My Own',
    title: 'Le français',
    accent: 'par moi-même',
    intro: 'Deux vlogs sur des activités en français que j’ai faites par moi-même.',
    videos: [
      {
        title: 'Sucre, boulangerie française',
        description: 'French on My Own #1 : une visite à la boulangerie française Sucre.',
        youtube: 'https://youtu.be/6pO10DIB4Y4',
      },
      {
        title: 'Total Wine et la vinification',
        description: 'French on My Own #2 : une visite à Total Wine, autour du vin et de sa fabrication.',
        youtube: 'https://youtu.be/N4Vhwe95D3w',
      },
    ],
  },
  {
    id: 'reflect-and-teach',
    eyebrow: 'Reflect & Teach',
    title: 'Réfléchir et',
    accent: 'enseigner',
    intro: 'Une de mes vidéos Reflect & Teach.',
    videos: [
      {
        title: 'Reflect and Teach #1',
        description: 'Une de mes vidéos Reflect & Teach.',
        youtube: 'https://youtu.be/Mkm54jxxfjY',
      },
    ],
  },
]

const VENDANGE = [
  {
    src: '/french/vendange/vignes.jpg',
    caption: 'Les vignes',
    alt: 'Rows of grapevines on a dry hillside, with forested mountains behind them under a clear blue sky',
    className: 'col-span-2 aspect-[16/10]',
  },
  {
    src: '/french/vendange/chai.jpg',
    caption: 'Le chai',
    alt: 'A barrel cellar under a stone arch, with rows of oak barrels leading to a canvas tent',
    className: 'col-span-2 aspect-[4/5] md:row-span-2 md:aspect-auto',
  },
  {
    src: '/french/vendange/raisin-blanc.jpg',
    caption: 'Raisin blanc',
    alt: 'Bins of green grapes sitting between stainless steel tanks in a winery',
    className: 'aspect-square',
  },
  {
    src: '/french/vendange/fourche.jpg',
    caption: 'La fourche',
    alt: 'Two white harvest forks resting in a bin of dark grapes',
    className: 'aspect-square',
  },
  {
    src: '/french/vendange/route.jpg',
    caption: 'La route',
    alt: 'A vineyard beside a cracked road, with hills and a farmhouse in the distance',
    className: 'col-span-2 aspect-[16/9]',
  },
  {
    src: '/french/vendange/benne.jpg',
    caption: 'La benne',
    alt: 'A metal hopper tipped full of dark grapes, with a harvest fork leaning against it',
    className: 'aspect-[4/5]',
  },
  {
    src: '/french/vendange/egrappoir.jpg',
    caption: "L'égrappoir",
    alt: 'A blue and steel Bucher destemmer on a wheeled frame in an open winery shed',
    className: 'aspect-[4/5]',
  },
  {
    src: '/french/vendange/cuve.jpg',
    caption: 'Le tonneau',
    alt: 'An open wooden vat packed with crushed dark grapes',
    className: 'aspect-square',
  },
  {
    src: '/french/vendange/cuves.jpg',
    caption: 'Les cuves',
    alt: 'A row of tall stainless steel fermentation tanks inside a winery',
    className: 'aspect-square',
  },
  {
    src: '/french/vendange/bouteilles.jpg',
    caption: 'La mise en bouteille',
    alt: 'Dark wine bottles standing on a white table while one is filled by hand',
    className: 'aspect-[4/5]',
  },
  {
    src: '/french/vendange/verre.jpg',
    caption: 'Le vin blanc',
    alt: 'Two glasses of white wine on a white table beside a lit candle and a glass vase',
    className: 'aspect-[4/5]',
  },
] as const

const NAV = [
  { href: '#videos', label: 'Vidéos' },
  { href: '#vendange', label: 'La vendange' },
  { href: '#reflection', label: 'Réflexion finale' },
]

const SECTION_CLASS = 'mx-auto max-w-6xl px-6 pt-14 pb-6 md:px-8 md:pt-16 md:pb-8'

const FLAG_COLS = 15
const FLAG_ROWS = 11

function FleurDeLis({ className }: { className?: string }) {
  return (
    <svg viewBox="-3 -2 116 124" className={className} aria-hidden="true">
      <g fill="#F5C400" stroke="#111" strokeWidth="3.2" strokeLinejoin="round">
        <path d="M19.922 49.534c-8.686-.001-18.22 4.902-18.188 15.875.189 12.536 11.38 18.403 20.49 9.446-3.374.004-4.97-1.899-4.99-5.104-.021-3.012 2.543-7.459 7.156-7.438 9.041.042 17.717 8.839 17.688 18.595-.014 4.859-1.021 11.484-6.688 11.594-2.69.053-6.705-.865-8.688-4.094-2.4 6.855 2.143 11.535 8.375 11.469 8.291-.089 13.7-8.915 13.781-19C48.983 65.43 34.158 49.536 19.922 49.534zM90.078 49.534c8.686-.001 18.219 4.902 18.188 15.875-.189 12.536-11.379 18.403-20.49 9.446 3.375.004 4.97-1.899 4.99-5.104.021-3.012-2.543-7.459-7.156-7.438-9.041.042-17.717 8.839-17.688 18.595.014 4.859 1.021 11.484 6.688 11.594 2.69.053 6.705-.865 8.688-4.094 2.399 6.855-2.142 11.535-8.375 11.469-8.291-.089-13.7-8.915-13.78-19C61.016 65.43 75.842 49.536 90.078 49.534zM55 2.322c-8.203 6.593-19.383 17.207-19.293 26.33.18 18.188 15.229 36.926 15.084 48.285-.175 13.875-3.994 24.014-12.546 24.067 8.552 4.646 8.552 4.646 16.755 16.673 7.54-12.027 7.54-12.027 16.393-16.31-8.853-.421-12.244-10.522-12.365-24.612C58.93 65.419 74.432 46.84 74.293 28.652 74.223 19.512 62.54 8.839 55 2.322z" />
        <path d="M40.065 78.05c-3.188-.183-3.554 5.269 0 5.272 15.185-.088 15.185-.079 29.7 0 3.816.098 3.371-5.455 0-5.272-14.515-.183-14.515-.183-29.7 0z" />
      </g>
    </svg>
  )
}
function flagColor(column: number): string {
  if (column < 5) return '#0055A4'
  if (column < 10) return '#f7f4ee'
  return '#EF4135'
}

function PixelFlag() {
  return (
    <div className="mt-1 flex shrink-0 items-start" role="img" aria-label="Drapeau français">
      <span className="relative h-[82px] w-1 bg-linear-to-b from-[#e6d3ae] to-[#8c734c]">
        <span className="absolute -top-1.5 -left-[3px] size-2.5 bg-[#e6b23c] shadow-[0_0_0_1px_#8a6a22]" />
      </span>
      <span className="mt-0.5 flex drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]">
        {Array.from({ length: FLAG_COLS }, (_, column) => (
          <span
            key={column}
            className="pixel-flag-col"
            style={{
              animationDelay: `${column * 55}ms`,
              // Hoist side travels at 3/4 amplitude; the fly keeps the full wave.
              ['--wave' as string]: `${(-3 - column * 0.55) * (0.75 + (0.25 * column) / (FLAG_COLS - 1))}px`,
              // No sideways shear on the blue stripe. The ripple starts after the pole.
              ['--skew' as string]: `${column < 5 ? 0 : (-7 * (column - 4)) / (FLAG_COLS - 5)}deg`,
            }}
          >
            {Array.from({ length: FLAG_ROWS }, (_, row) => (
              <i key={row} style={{ background: flagColor(column) }} />
            ))}
          </span>
        ))}
      </span>
    </div>
  )
}

function VideoShelf() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id)
  const section = SECTIONS.find((item) => item.id === activeId) ?? SECTIONS[0]

  return (
    <section id="videos" className={SECTION_CLASS}>
      <SectionHeading
        eyebrow="Vidéos"
        title="Ce semestre"
        accent="en images"
        index="01"
        eyebrowClass="text-[#0055A4]"
        accentClass="text-[#C8102E]"
        mark={<FleurDeLis className="h-4 w-auto" />}
      />
      <div
        role="tablist"
        aria-label="Séries de vidéos"
        className="mt-8 flex flex-wrap gap-2"
      >
        {SECTIONS.map((item) => {
          const selected = item.id === section.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={selected}
              aria-controls="video-panel"
              onClick={() => setActiveId(item.id)}
              className={`rounded-full border px-4 py-2 font-serif text-lg leading-none transition duration-300 ${
                selected
                  ? 'border-[#0a1733] bg-[#0a1733] text-parchment'
                  : 'border-soil/15 bg-card text-soil hover:border-soil/40'
              }`}
            >
              {item.title} {item.accent}
            </button>
          )
        })}
      </div>

      <div
        key={section.id}
        id="video-panel"
        role="tabpanel"
        aria-labelledby={`tab-${section.id}`}
        className="video-set"
      >
        <p className="mt-6 max-w-3xl text-base leading-8 text-soil">{section.intro}</p>
        <ul className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {section.videos.map((item) => (
            <li
              key={item.title}
              className="flex flex-col rounded-lg border border-soil/12 bg-card p-4"
            >
              <VideoFrame title={item.title} youtube={item.youtube} />
              <h3 className="mt-4 px-1 font-serif text-2xl leading-tight text-bark">{item.title}</h3>
              <p className="mt-2 flex-1 px-1 text-sm leading-7 text-soil">{item.description}</p>
              {item.youtube && (
                <a
                  href={item.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 px-1 pb-1 text-sm tracking-wide text-[#0055A4] transition-colors hover:text-[#C8102E]"
                >
                  Voir sur YouTube ↗
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Pulls the video id out of any of the usual YouTube link shapes. */
function youtubeId(url: string): string | null {
  const match = url.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/)
  return match ? match[1] : null
}

function VideoFrame({ title, youtube }: { title: string; youtube?: string }) {
  const frame = 'aspect-video w-full overflow-hidden rounded-md bg-bark'
  const id = youtube ? youtubeId(youtube) : null
  if (!id) {
    return (
      <div className={`${frame} flex items-center justify-center`}>
        <span className="text-[0.65rem] tracking-[0.28em] text-cream/50 uppercase">
          Vidéo à venir
        </span>
      </div>
    )
  }
  return (
    <iframe
      className={frame}
      src={`https://www.youtube-nocookie.com/embed/${id}`}
      title={title}
      loading="lazy"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  )
}

export default function FrenchPortfolio() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-parchment text-ink">
      <header className="bg-linear-to-br from-[#0a1733] via-[#12151c] to-[#2a1418] text-parchment">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
          <a href="/" className="font-serif text-xl font-semibold tracking-wider">
            Brandon Guergo
          </a>
          <span className="text-xs font-medium tracking-widest text-cream/60 uppercase">
            ePortfolio
          </span>
        </nav>

        <div className="mx-auto max-w-6xl px-6 pt-12 pb-8 md:px-8 md:pt-16 md:pb-10">
          <p className="text-[0.65rem] tracking-[0.3em] text-[#d5deea] uppercase">
            Université de Floride · Automne 2026
          </p>
          <div className="mt-4 flex items-start justify-between gap-6">
            <h1 className="min-w-0 font-serif text-5xl leading-none font-medium tracking-tight md:text-7xl">
              Portfolio de <span className="text-[#f0b4ae] italic">français</span>
            </h1>
            <div className="flex shrink-0 items-start gap-4">
              <FleurDeLis className="mt-2 hidden h-12 w-auto sm:block" />
              <PixelFlag />
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-base leading-8 text-cream/80">
            Je m’appelle Brandon Guergo. Je suis développeur en Floride, et cet automne
            j’apprends le français pour la première fois à l’Université de Floride. Ici,
            je rassemble mes vlogs, ce que j’ai fait en français par moi-même, et ma
            réflexion sur ce semestre.
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {NAV.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium tracking-widest text-cream/70 uppercase transition-colors hover:text-parchment"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex h-1" aria-hidden="true">
          <span className="flex-1 bg-[#0055A4]" />
          <span className="flex-1 bg-[#f7f4ee]" />
          <span className="flex-1 bg-[#EF4135]" />
        </div>
      </header>

      <main className="flex-1">
        <VideoShelf />

        <section id="vendange" className={SECTION_CLASS}>
          <SectionHeading
            eyebrow="La vendange"
            title="Du raisin"
            accent="au verre"
            index="02"
            eyebrowClass="text-[#0055A4]"
            accentClass="text-[#C8102E]"
            mark={<FleurDeLis className="h-4 w-auto" />}
          />
          <p className="mt-6 max-w-3xl text-base leading-8 text-soil">
            La visite autour du vin : les vignes, la récolte, le chai, et le verre.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {VENDANGE.map((photo) => (
              <li key={photo.src} className={`relative ${photo.className}`}>
                <figure className="group absolute inset-0 overflow-hidden rounded-md bg-bark">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/35 to-transparent px-3 pt-12 pb-3 font-serif text-lg leading-none text-cream">
                    {photo.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section id="reflection" className={SECTION_CLASS}>
          <SectionHeading
            eyebrow="Réflexion finale"
            title="Ce que"
            accent="j’ai appris"
            index="03"
            eyebrowClass="text-[#0055A4]"
            accentClass="text-[#C8102E]"
            mark={<FleurDeLis className="h-4 w-auto" />}
          />
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-soil">
            <p>
              I had a great time in this course. It was a little difficult at first having never studied French in my life, 
              especially due to the distance, but I am glad I made the choice to learn French. I had struggled in choosing 
              between Spanish, German and French, but ultimately ended up choosing French. The history, art, culture, cuisine, 
              gastronomy, aesthetics, and refinement of France are truly remarkable and wonders of the world in my opinion.
            </p>
            <p>
              I have learned a lot about French culture, as well as its history and various people of magnitude, and I
              hope to remain a lifelong learner of this language and am satisfied with it, feeling no desire to learn 
              a third or fourth language now. I look forward to French 2 with what I learned and believe I will perform
              better than I did in French 1 now that I know roughly what to expect.</p>
              <p>French culture is greatly ingrained in America, and I never noticed how much of American culture stems
              from the French; I now have a greater awareness of the fact. The language itself is very meaningful to me
              and I hope for the continued preservation of the culture and people. I hope to be a lifelong learner of French
              and enjoy a visit one day for the gastronomy and wine</p>
              <p>Merci à tous! Et bien sûr à vous, Professeur!</p>
              <p>Brandon Guergo</p>
              <p>November 28, 2026</p>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a1733] text-cream">
        <div className="flex h-1" aria-hidden="true">
          <span className="flex-1 bg-[#0055A4]" />
          <span className="flex-1 bg-[#f7f4ee]" />
          <span className="flex-1 bg-[#EF4135]" />
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-[0.7rem] tracking-[0.2em] text-cream/60 uppercase sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p className="flex items-center gap-3">&copy; 2026 Brandon Guergo <FleurDeLis className="h-4 w-auto" /></p>
          <div className="flex gap-8">
            <a href="#top" className="transition-colors hover:text-parchment">
              Haut de page ↑
            </a>
            <a href="/" className="transition-colors hover:text-parchment">
              Site principal →
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
