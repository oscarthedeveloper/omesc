import Navbar from '../components/Navbar'
import { omraden } from '../data/omraden'
import styles from './omraden.module.css'

const fargKlass: Record<string, string> = {
  blue: styles.cardBlue,
  teal: styles.cardTeal,
  yellow: styles.cardYellow,
  green: styles.cardGreen,
  coral: styles.cardCoral,
  purple: styles.cardPurple,
}

export const metadata = {
  title: 'Verksamhetsområden — ESC',
  description: 'Utforska vad du kan arbeta med som ESC-volontär: socialt arbete, migration, utbildning, miljö, kultur och hälsa.',
}

export default function OmradenPage() {
  return (
    <>
      <Navbar lang="sv" />
      <main>

        {/* HERO */}
        <section className={styles.hero}>
          <a href="/" className={styles.back}>← Tillbaka till startsidan</a>
          <div className={styles.heroBadge}>Verksamhetsområden</div>
          <h1 className={styles.heroTitle}>Vad kan du arbeta med?</h1>
          <p className={styles.heroSub}>
            ESC-projekt finns inom sex breda verksamhetsområden. Välj det som stämmer
            överens med dina intressen — ingen tidigare erfarenhet krävs.
          </p>
        </section>

        {/* GRID */}
        <section className={styles.grid}>
          {omraden.map(o => (
            <a href={`/omraden/${o.slug}`} key={o.slug} className={`${styles.card} ${fargKlass[o.farg]}`}>
              <div className={styles.cardEmoji}>{o.emoji}</div>
              <h2 className={styles.cardTitle}>{o.titel}</h2>
              <p className={styles.cardDesc}>{o.kortBeskrivning}</p>
              <div className={styles.cardLink}>Läs mer →</div>
            </a>
          ))}
        </section>

        {/* BOTTOM INFO */}
        <section className={styles.info}>
          <div className={styles.infoInner}>
            <h2 className={styles.infoTitle}>Hittar du inte ditt område?</h2>
            <p className={styles.infoText}>
              ESC-projekten är enormt varierade. Utöver dessa sex huvudområden finns det projekt inom
              djurskydd, katastrofberedskap, demokrati och mänskliga rättigheter, idrott och mycket annat.
              Sök direkt på European Youth Portal för att se hela utbudet.
            </p>
            <a
              href="https://europa.eu/youth/solidarity_sv"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.infoBtn}
            >
              Sök bland alla projekt →
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}><span>★</span> OMESC.se</div>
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
