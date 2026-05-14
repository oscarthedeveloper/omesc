import Navbar from '../../components/Navbar'
import { omradenEn } from '../../data/omraden-en'
import { t } from '../../data/translations'
import styles from '../../omraden/omraden.module.css'

const fargKlass: Record<string, string> = {
  blue:   styles.cardBlue,
  teal:   styles.cardTeal,
  yellow: styles.cardYellow,
  green:  styles.cardGreen,
  coral:  styles.cardCoral,
  purple: styles.cardPurple,
}

export const metadata = {
  title: 'Areas of work — ESC',
  description: 'Explore what you can work with as an ESC volunteer: social work, migration, education, environment, culture and health.',
}

const tr = t.en.areasPage

export default function OmradenEnPage() {
  return (
    <>
      <Navbar lang="en" />
      <main>

        <section className={styles.hero}>
          <a href="/en" className={styles.back}>{tr.backHome}</a>
          <div className={styles.heroBadge}>{tr.badge}</div>
          <h1 className={styles.heroTitle}>{tr.title}</h1>
          <p className={styles.heroSub}>{tr.sub}</p>
        </section>

        <section className={styles.grid}>
          {omradenEn.map(o => (
            <a href={`/en/omraden/${o.slug}`} key={o.slug} className={`${styles.card} ${fargKlass[o.farg]}`}>
              <div className={styles.cardEmoji}>{o.emoji}</div>
              <h2 className={styles.cardTitle}>{o.titel}</h2>
              <p className={styles.cardDesc}>{o.kortBeskrivning}</p>
              <div className={styles.cardLink}>{tr.readMore}</div>
            </a>
          ))}
        </section>

        <section className={styles.info}>
          <div className={styles.infoInner}>
            <h2 className={styles.infoTitle}>{tr.notFoundTitle}</h2>
            <p className={styles.infoText}>{tr.notFoundText}</p>
            <a href="https://europa.eu/youth/solidarity_en" target="_blank" rel="noopener noreferrer" className={styles.infoBtn}>
              {tr.notFoundBtn}
            </a>
          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}><span>★</span> OMESC.se</div>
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
