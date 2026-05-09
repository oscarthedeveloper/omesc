import { notFound } from 'next/navigation'
import Navbar from '../../components/Navbar'
import { omraden, getOmrade } from '../../data/omraden'
import styles from './omrade.module.css'

export function generateStaticParams() {
  return omraden.map(o => ({ slug: o.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const o = getOmrade(params.slug)
  if (!o) return {}
  return {
    title: `${o.titel} — ESC`,
    description: o.kortBeskrivning,
  }
}

const fargAccent: Record<string, string> = {
  blue:   '#1B4FE4',
  teal:   '#0D9E75',
  yellow: '#D4A800',
  green:  '#2ECC8A',
  coral:  '#FF5C3A',
  purple: '#6B4FBB',
}

const fargBg: Record<string, string> = {
  blue:   'rgba(27,79,228,0.07)',
  teal:   'rgba(13,158,117,0.07)',
  yellow: 'rgba(255,209,0,0.12)',
  green:  'rgba(46,204,138,0.08)',
  coral:  'rgba(255,92,58,0.08)',
  purple: 'rgba(107,79,187,0.08)',
}

export default function OmradePage({ params }: { params: { slug: string } }) {
  const o = getOmrade(params.slug)
  if (!o) notFound()

  const accent = fargAccent[o.farg]
  const bg = fargBg[o.farg]

  return (
    <>
      <Navbar lang="sv" />
      <main>

        {/* HERO */}
        <section className={styles.hero} style={{ background: bg }}>
          <div className={styles.heroInner}>
            <a href="/omraden" className={styles.back}>← Alla verksamhetsområden</a>
            <div className={styles.heroEmoji}>{o.emoji}</div>
            <h1 className={styles.heroTitle}>{o.titel}</h1>
            <p className={styles.heroSub}>{o.kortBeskrivning}</p>
          </div>
        </section>

        {/* INTRO */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.twoCol}>
              <div>
                <div className={styles.tagline} style={{ color: accent }}>Om området</div>
                <p className={styles.intro}>{o.intro}</p>
              </div>
              <div className={styles.sidebar}>
                <div className={styles.sideCard}>
                  <h3 className={styles.sideTitle}>Passar</h3>
                  <ul className={styles.sideList}>
                    {o.pasarFor.map(p => (
                      <li key={p}><span className={styles.dot} style={{ background: accent }} />{p}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.sideCard}>
                  <h3 className={styles.sideTitle}>Ingen erfarenhet av {o.ingenErfarenhetAv[0].toLowerCase()} krävs</h3>
                  <p className={styles.sideNote}>
                    ESC välkomnar engagerade unga oavsett bakgrund.
                    Du lär dig på plats — det viktigaste är din vilja att bidra.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VAD GÖR DU */}
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.tagline} style={{ color: accent }}>Arbetsuppgifter</div>
            <h2 className={styles.sectionTitle}>Vad gör du som volontär?</h2>
            <div className={styles.tasksGrid}>
              {o.vadGorDu.map((task, i) => (
                <div key={i} className={styles.taskItem}>
                  <span className={styles.taskArrow} style={{ color: accent }}>→</span>
                  <span>{task}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TYPISKA DAGAR */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline} style={{ color: accent }}>En vanlig dag</div>
            <h2 className={styles.sectionTitle}>Hur kan det se ut?</h2>
            <div className={styles.daysGrid}>
              {o.typiskaDagar.map((dag, i) => (
                <div key={i} className={styles.dayCard} style={{ borderTop: `3px solid ${accent}` }}>
                  <div className={styles.dayNum} style={{ color: accent }}>0{i + 1}</div>
                  <h3 className={styles.dayTitle}>{dag.titel}</h3>
                  <p className={styles.dayDesc}>{dag.beskrivning}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VAD LÄR DU DIG */}
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.tagline} style={{ color: accent }}>Vad du tar med dig</div>
            <h2 className={styles.sectionTitle}>Kompetenser du utvecklar</h2>
            <div className={styles.skillsGrid}>
              {o.vadLarDuDig.map((skill, i) => (
                <div key={i} className={styles.skillCard}>
                  <div className={styles.skillIcon} style={{ background: bg, color: accent }}>✓</div>
                  <p className={styles.skillText}>{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXEMPELPROJEKT */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline} style={{ color: accent }}>Verkliga projekt</div>
            <h2 className={styles.sectionTitle}>Exempelprojekt i Europa</h2>
            <p className={styles.sectionNote}>
              Dessa är exempel på riktiga typer av ESC-projekt. Aktuella lediga platser hittar du på European Youth Portal.
            </p>
            <div className={styles.projectsGrid}>
              {o.exempelProjekt.map((proj, i) => (
                <div key={i} className={styles.projectCard}>
                  <div className={styles.projectLand} style={{ background: bg, color: accent }}>
                    {proj.land}
                  </div>
                  <h3 className={styles.projectOrg}>{proj.organisation}</h3>
                  <p className={styles.projectDesc}>{proj.beskrivning}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.ctaSection} style={{ background: accent }}>
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>Låter det som något för dig?</h2>
            <p className={styles.ctaSub}>
              Sök projekt inom {o.titel.toLowerCase()} direkt på European Youth Portal.
            </p>
            <div className={styles.ctaBtns}>
              <a
                href="https://europa.eu/youth/solidarity_sv"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaBtn}
              >
                Sök projekt →
              </a>
              <a href="/omraden" className={styles.ctaBtnGhost}>Se andra områden</a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}><span>★</span> ESC Sverige</div>
            <p className={styles.footerText}>
              En inofficiell guide till Europeiska Solidaritetskåren. Officiell information på{' '}
              <a href="https://europa.eu/youth/solidarity_sv" target="_blank" rel="noopener noreferrer">
                European Youth Portal
              </a>.
            </p>
          </div>
        </footer>

      </main>
    </>
  )
}
