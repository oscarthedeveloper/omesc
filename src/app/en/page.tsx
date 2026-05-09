import Navbar from '../components/Navbar'
import styles from '../page.module.css'
import { t } from '../data/translations'

const tr = t.en.home

export const metadata = {
  title: 'European Solidarity Corps — Make a difference in Europe',
  description: 'Volunteering, internships and jobs for young people in Europe. A clear guide to ESC — for those aged 18 to 30.',
}

export default function HomeEn() {
  const areaLabels = t.en.areaLabels
  const areas = [
    { label: areaLabels['socialt-arbete'],       slug: 'socialt-arbete' },
    { label: areaLabels['migration-integration'], slug: 'migration-integration' },
    { label: areaLabels['utbildning'],            slug: 'utbildning' },
    { label: areaLabels['miljo-hallbarhet'],      slug: 'miljo-hallbarhet' },
    { label: areaLabels['kultur-konst'],          slug: 'kultur-konst' },
    { label: areaLabels['halsa-omsorg'],          slug: 'halsa-omsorg' },
  ]

  return (
    <>
      <Navbar lang="en" />
      <main>

        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.heroBadge}>{tr.badge}</div>
          <h1 className={styles.heroTitle}>
            {tr.heroTitle1}<br />
            <span className={styles.heroHighlight}>{tr.heroTitle2}</span>
          </h1>
          <p className={styles.heroSub}>{tr.heroSub}</p>
          <div className={styles.heroActions}>
            <a href="#apply" className={styles.btnPrimary}>{tr.heroCta}</a>
            <a href="#what-is-esc" className={styles.btnGhost}>{tr.heroReadMore}</a>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>160,000+</span>
              <span className={styles.statLabel}>{tr.statParticipants}</span>
            </div>
            <div className={styles.statDiv} />
            <div className={styles.stat}>
              <span className={styles.statNum}>100+</span>
              <span className={styles.statLabel}>{tr.statCountries}</span>
            </div>
            <div className={styles.statDiv} />
            <div className={styles.stat}>
              <span className={styles.statNum}>£0</span>
              <span className={styles.statLabel}>{tr.statCost}</span>
            </div>
          </div>
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
        </section>

        {/* WHAT IS ESC */}
        <section id="what-is-esc" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline}>{tr.whatIsEscTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.whatIsEscTitle}</h2>
            <div className={styles.introGrid}>
              <p className={styles.introText}>{tr.whatIsEscP1}</p>
              <p className={styles.introText}>{tr.whatIsEscP2}</p>
            </div>
            <div className={styles.pillRow}>
              {areas.map(p => (
                <a href={`/en/omraden/${p.slug}`} key={p.slug} className={styles.pill}>{p.label}</a>
              ))}
            </div>
            <div style={{ marginTop: '2rem' }}>
              <a href="/en/omraden" className={styles.btnPrimary}>{tr.exploreAreas}</a>
            </div>
          </div>
        </section>

        {/* OPPORTUNITIES */}
        <section id="opportunities" className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.tagline}>{tr.opportunitiesTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.opportunitiesTitle}</h2>
            <div className={styles.cardsGrid}>

              <div className={`${styles.card} ${styles.cardBlue}`}>
                <div className={styles.cardIcon}>🤝</div>
                <h3>{tr.vol.title}</h3>
                <p>{tr.vol.desc}</p>
                <ul className={styles.cardList}>
                  {tr.vol.perks.map(p => <li key={p}>{p}</li>)}
                </ul>
                <div className={styles.cardDuration}>{tr.vol.duration}</div>
              </div>

              <div className={`${styles.card} ${styles.cardYellow}`}>
                <div className={styles.cardIcon}>💼</div>
                <h3>{tr.internship.title}</h3>
                <p>{tr.internship.desc}</p>
                <ul className={styles.cardList}>
                  {tr.internship.perks.map(p => <li key={p}>{p}</li>)}
                </ul>
                <div className={styles.cardDuration}>{tr.internship.duration}</div>
              </div>

              <div className={`${styles.card} ${styles.cardGreen}`}>
                <div className={styles.cardIcon}>🌱</div>
                <h3>{tr.project.title}</h3>
                <p>{tr.project.desc}</p>
                <ul className={styles.cardList}>
                  {tr.project.perks.map(p => <li key={p}>{p}</li>)}
                </ul>
                <div className={styles.cardDuration}>{tr.project.duration}</div>
              </div>

            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline}>{tr.stepsTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.stepsTitle}</h2>
            <div className={styles.steps}>
              {tr.steps.map((step) => (
                <div key={step.num} className={styles.step}>
                  <div className={styles.stepNum}>{step.num}</div>
                  <div className={styles.stepContent}>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepDesc}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUPPORT */}
        <section id="support" className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.tagline}>{tr.supportTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.supportTitle}</h2>
            <div className={styles.supportGrid}>
              {tr.support.map(s => (
                <div key={s.title} className={styles.supportCard}>
                  <span className={styles.supportIcon}>{s.icon}</span>
                  <h3 className={styles.supportTitle}>{s.title}</h3>
                  <p className={styles.supportDesc}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline}>{tr.faqTagline}</div>
            <h2 className={styles.sectionTitle}>{tr.faqTitle}</h2>
            <div className={styles.faqGrid}>
              {tr.faq.map(faq => (
                <div key={faq.q} className={styles.faqCard}>
                  <h3 className={styles.faqQ}>{faq.q}</h3>
                  <p className={styles.faqA}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="apply" className={styles.ctaSection}>
          <div className={styles.ctaBlob} />
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>{tr.ctaTitle}</h2>
            <p className={styles.ctaSub}>{tr.ctaSub}</p>
            <div className={styles.ctaButtons}>
              <a href="https://europa.eu/youth/solidarity_en" target="_blank" rel="noopener noreferrer" className={styles.ctaBtn}>
                {tr.ctaApply}
              </a>
              <a href="https://youth.europa.eu/ask-a-question_en?referrer=https%3A//youth.europa.eu/solidarity_en" target="_blank" rel="noopener noreferrer" className={styles.ctaBtnGhost}>
                {tr.ctaContact}
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}><span>★</span> ESC</div>
            <p className={styles.footerText}>
              An unofficial guide to the European Solidarity Corps.
            </p>
            <p className={styles.footerText}>
              Created with the help of AI.
            </p>
            <p className={styles.footerText}>
              Hosted in Europe.
            </p>
            <div className={styles.footerLinks}>
              <a href="https://europa.eu/youth/solidarity_en" target="_blank" rel="noopener noreferrer">Official portal</a>
            </div>
          </div>
        </footer>

      </main>
    </>
  )
}
