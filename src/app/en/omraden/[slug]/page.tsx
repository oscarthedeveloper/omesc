import { notFound } from 'next/navigation'
import Navbar from '../../../components/Navbar'
import { omradenEn, getOmradeEn } from '../../../data/omraden-en'
import { t } from '../../../data/translations'
import styles from '../../../omraden/[slug]/omrade.module.css'

export function generateStaticParams() {
  return omradenEn.map(o => ({ slug: o.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const o = getOmradeEn(params.slug)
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

const tr = t.en.areaPage

export default function OmradeEnPage({ params }: { params: { slug: string } }) {
  const o = getOmradeEn(params.slug)
  if (!o) notFound()

  const accent = fargAccent[o.farg]
  const bg = fargBg[o.farg]

  return (
    <>
      <Navbar lang="en" />
      <main>

        <section className={styles.hero} style={{ background: bg }}>
          <div className={styles.heroInner}>
            <a href="/en/omraden" className={styles.back}>{tr.backToAreas}</a>
            <div className={styles.heroEmoji}>{o.emoji}</div>
            <h1 className={styles.heroTitle}>{o.titel}</h1>
            <p className={styles.heroSub}>{o.kortBeskrivning}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.twoCol}>
              <div>
                <div className={styles.tagline} style={{ color: accent }}>{tr.aboutTagline}</div>
                <p className={styles.intro}>{o.intro}</p>
              </div>
              <div className={styles.sidebar}>
                <div className={styles.sideCard}>
                  <h3 className={styles.sideTitle}>{tr.suitableFor}</h3>
                  <ul className={styles.sideList}>
                    {o.pasarFor.map(p => (
                      <li key={p}><span className={styles.dot} style={{ background: accent }} />{p}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.sideCard}>
                  <h3 className={styles.sideTitle}>{tr.noExperienceNeeded} {o.ingenErfarenhetAv[0]} {tr.noExperienceNeeded2}</h3>
                  <p className={styles.sideNote}>{tr.noExperienceNote}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.tagline} style={{ color: accent }}>{tr.tasksTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.tasksTitle}</h2>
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

        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline} style={{ color: accent }}>{tr.daysTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.daysTitle}</h2>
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

        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.tagline} style={{ color: accent }}>{tr.skillsTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.skillsTitle}</h2>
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

        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline} style={{ color: accent }}>{tr.projectsTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.projectsTitle}</h2>
            <p className={styles.sectionNote}>{tr.projectsNote}</p>
            <div className={styles.projectsGrid}>
              {o.exempelProjekt.map((proj, i) => (
                <div key={i} className={styles.projectCard}>
                  <div className={styles.projectLand} style={{ background: bg, color: accent }}>{proj.land}</div>
                  <h3 className={styles.projectOrg}>{proj.organisation}</h3>
                  <p className={styles.projectDesc}>{proj.beskrivning}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaSection} style={{ background: accent }}>
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>{tr.ctaTitle}</h2>
            <p className={styles.ctaSub}>{tr.ctaSub(o.titel.toLowerCase())}</p>
            <div className={styles.ctaBtns}>
              <a href="https://europa.eu/youth/solidarity_en" target="_blank" rel="noopener noreferrer" className={styles.ctaBtn}>
                {tr.ctaApply}
              </a>
              <a href="/en/omraden" className={styles.ctaBtnGhost}>{tr.ctaOtherAreas}</a>
            </div>
          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}><span>★</span> ESC Sweden</div>
            <p className={styles.footerText}>
              An unofficial guide to the European Solidarity Corps. Official information at{' '}
              <a href="https://europa.eu/youth/solidarity_en" target="_blank" rel="noopener noreferrer">European Youth Portal</a>.
            </p>
          </div>
        </footer>

      </main>
    </>
  )
}
