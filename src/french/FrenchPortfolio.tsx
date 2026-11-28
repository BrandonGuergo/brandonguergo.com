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
    accent: 'en dehors du cours',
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

const NAV = [
  ...SECTIONS.map((s) => ({ href: `#${s.id}`, label: s.eyebrow })),
  { href: '#reflection', label: 'Réflexion finale' },
]

const SECTION_CLASS = 'mx-auto max-w-6xl px-6 pt-14 pb-6 md:px-8 md:pt-16 md:pb-8'

const FLAG_COLS = 15
const FLAG_ROWS = 11

/** Blue, white, red, as vertical bands of pixels. */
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
            <PixelFlag />
          </div>
          <p className="mt-8 max-w-2xl text-base leading-8 text-cream/80">
            Présentez-vous ici : qui vous êtes, votre cours de français, et ce que ce
            portfolio rassemble — les vlogs, les activités en dehors du cours, et vos
            réflexions sur ce semestre.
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
        {SECTIONS.map((section, sIdx) => (
          <section key={section.id} id={section.id} className={SECTION_CLASS}>
            <SectionHeading
              eyebrow={section.eyebrow}
              title={section.title}
              accent={section.accent}
              index={String(sIdx + 1).padStart(2, '0')}
            />
            <p className="mt-6 max-w-3xl text-base leading-8 text-soil">{section.intro}</p>

            <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {section.videos.map((item, idx) => (
                <li
                  key={idx}
                  className="flex flex-col rounded-lg border border-soil/12 bg-card p-4"
                >
                  <VideoFrame title={item.title} youtube={item.youtube} />
                  <h3 className="mt-4 px-1 font-serif text-2xl leading-tight text-bark">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 px-1 text-sm leading-7 text-soil">
                    {item.description}
                  </p>
                  {item.youtube && (
                    <a
                      href={item.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 px-1 pb-1 text-sm tracking-wide text-emerald transition-colors hover:text-emerald-pop"
                    >
                      Voir sur YouTube ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section id="reflection" className={SECTION_CLASS}>
          <SectionHeading
            eyebrow="Réflexion finale"
            title="Ce que"
            accent="j’ai appris"
            index={String(SECTIONS.length + 1).padStart(2, '0')}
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

      <footer className="bg-[#3b2a1f] text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-[0.7rem] tracking-[0.2em] text-cream/35 uppercase sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>&copy; 2026 Brandon Guergo</p>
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
