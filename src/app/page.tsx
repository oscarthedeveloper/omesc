import Navbar from './components/Navbar'
import styles from './page.module.css'
import { t } from './data/translations'

const tr = t.sv.home
const nav_tr = t.sv

export default function Home() {
  return (
    <>
      <Navbar lang="sv" />
      <main>

        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.heroBadge}>🌍 För dig 18–30 år</div>
          <h1 className={styles.heroTitle}>
            Gör något som<br />
            <span className={styles.heroHighlight}>verkligen spelar roll</span>
          </h1>
          <p className={styles.heroSub}>
            Europeiska Solidaritetskåren låter dig frivilligarbeta, praktisera eller jobba
            utomlands — finansierat av EU. Inga krav på erfarenhet. Bara vilja att bidra.
          </p>
          <div className={styles.heroActions}>
            <a href="#ansok" className={styles.btnPrimary}>Kom igång →</a>
            <a href="#vad-ar-esc" className={styles.btnGhost}>Läs mer</a>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>160 000+</span>
              <span className={styles.statLabel}>deltagare</span>
            </div>
            <div className={styles.statDiv} />
            <div className={styles.stat}>
              <span className={styles.statNum}>100+</span>
              <span className={styles.statLabel}>länder</span>
            </div>
            <div className={styles.statDiv} />
            <div className={styles.stat}>
              <span className={styles.statNum}>0 kr</span>
              <span className={styles.statLabel}>kostnad för dig</span>
            </div>
          </div>
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
        </section>

        {/* VAD ÄR ESC */}
        <section id="vad-ar-esc" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline}>Vad är ESC?</div>
            <h2 className={styles.sectionTitle}>
              EU betalar — du förändrar världen
            </h2>
            <div className={styles.introGrid}>
              <p className={styles.introText}>
                Europeiska Solidaritetskåren (ESC) är EUs program för unga som vill göra skillnad.
                Du kan frivilligarbeta i ett annat europeiskt land, genomföra en praktikperiod,
                eller ta ett riktigt jobb inom solidaritetssektorn — allt med ekonomiskt stöd från EU.
              </p>
              <p className={styles.introText}>
                Programmet finns till för att koppla ihop engagerade unga med organisationer
                som behöver hjälp — inom miljö, utbildning, integration, kultur och mycket mer.
                Det enda du behöver är att vara mellan 18 och 30 år och bo i ett deltagande land.
              </p>
            </div>
            <div className={styles.pillRow}>
              {[
                { label: 'Socialt arbete & inkludering', slug: 'socialt-arbete' },
                { label: 'Migration & integration', slug: 'migration-integration' },
                { label: 'Utbildning & ungdom', slug: 'utbildning' },
                { label: 'Miljö & hållbarhet', slug: 'miljo-hallbarhet' },
                { label: 'Kultur & konst', slug: 'kultur-konst' },
                { label: 'Hälsa & omsorg', slug: 'halsa-omsorg' },
              ].map(p => (
                <a href={`/omraden/${p.slug}`} key={p.slug} className={styles.pill}>{p.label}</a>
              ))}
            </div>
            <div style={{ marginTop: '2rem' }}>
              <a href="/omraden" className={styles.btnPrimary}>Utforska alla verksamhetsområden →</a>
            </div>
          </div>
        </section>

        {/* MÖJLIGHETER */}
        <section id="mojligheter" className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.tagline}>Möjligheter</div>
            <h2 className={styles.sectionTitle}>Välj din väg</h2>
            <div className={styles.cardsGrid}>

              <div className={`${styles.card} ${styles.cardBlue}`}>
                <div className={styles.cardIcon}>🤝</div>
                <h3>Frivilligarbete</h3>
                <p>
                  Det vanligaste alternativet. Du arbetar ideellt hos en organisation i ett annat
                  europeiskt land i 2–12 månader. EU täcker boende, mat, resor och ger dig fickpengar.
                </p>
                <ul className={styles.cardList}>
                  <li>✓ Boende ingår</li>
                  <li>✓ Mat ingår</li>
                  <li>✓ Resor betalas</li>
                  <li>✓ Fickpengar varje månad</li>
                </ul>
                <div className={styles.cardDuration}>2–12 månader</div>
              </div>

              <div className={`${styles.card} ${styles.cardYellow}`}>
                <div className={styles.cardIcon}>💼</div>
                <h3>Praktik & jobb</h3>
                <p>
                  Sök en betald praktikplats eller ett riktigt anställningskontrakt hos en organisation
                  som arbetar med samhällsnytta. Perfekt om du vill bygga CV och erfarenhet.
                </p>
                <ul className={styles.cardList}>
                  <li>✓ Lön eller stipendium</li>
                  <li>✓ Professionell erfarenhet</li>
                  <li>✓ Nätverksbyggande</li>
                  <li>✓ Yrkesreferenser</li>
                </ul>
                <div className={styles.cardDuration}>2–6 månader</div>
              </div>

              <div className={`${styles.card} ${styles.cardGreen}`}>
                <div className={styles.cardIcon}>🌱</div>
                <h3>Solidaritetsprojekt</h3>
                <p>
                  Har du en idé? Skapa ett eget projekt i ditt lokalsamhälle tillsammans med
                  minst 5 unga. Ni behöver inte vara med i ESC sedan tidigare.
                </p>
                <ul className={styles.cardList}>
                  <li>✓ Du bestämmer inriktningen</li>
                  <li>✓ Projektbidrag från EU</li>
                  <li>✓ Stöd från ESC</li>
                  <li>✓ 2–12 månaders projekt</li>
                </ul>
                <div className={styles.cardDuration}>2–12 månader</div>
              </div>

            </div>
          </div>
        </section>

        {/* HUR DET FUNGERAR */}
        <section id="hur-det-fungerar" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.tagline}>Steg för steg</div>
            <h2 className={styles.sectionTitle}>Hur det fungerar</h2>
            <div className={styles.steps}>
              {[
                { num: '01', title: 'Registrera dig', desc: 'Skapa ett konto på EU Login och fyll i din profil på European Youth Portal. Det tar ungefär 10 minuter.' },
                { num: '02', title: 'Sök ett projekt', desc: 'Bläddra bland hundratals projekt och organisationer. Filtrera på land, ämne och längd. Hitta något som passar dig.' },
                { num: '03', title: 'Kontakta organisationen', desc: 'Skriv direkt till organisationen via portalen. Berätta vem du är och varför du vill delta.' },
                { num: '04', title: 'Bli antagen', desc: 'Om organisationen väljer dig hjälper de dig med det praktiska — visum, boende och resor ordnas med ESC-stöd.' },
                { num: '05', title: 'Åk och gör skillnad', desc: 'Dra nytta av erfarenheten, lär dig ett nytt språk och bygg ett europeiskt nätverk. Välkommen tillbaka med ett Youthpass-certifikat!' },
              ].map((step) => (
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

        {/* STÖD */}
        <section id="stod" className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.tagline}>Ekonomiskt stöd</div>
            <h2 className={styles.sectionTitle}>Vad EU betalar för</h2>
            <div className={styles.supportGrid}>
              {[
                { icon: '✈️', title: 'Resor', desc: 'Tur och retur-resor täcks av EU baserat på avstånd. Ju längre du reser, desto mer stöd.' },
                { icon: '🏠', title: 'Boende', desc: 'Organisationen ordnar boende åt dig under hela din vistelse. Inget du behöver hitta själv.' },
                { icon: '🍽️', title: 'Mat', desc: 'Dagliga måltider eller ett matbidrag ingår. Exakt upplägg varierar per projekt.' },
                { icon: '💶', title: 'Fickpengar', desc: 'Du får månadsvis fickpengar anpassade efter levnadskostnader i landet du bor i.' },
                { icon: '🌐', title: 'Språkkurs', desc: 'Gratis tillgång till onlinekurser i landets språk innan och under din vistelse.' },
                { icon: '🛡️', title: 'Försäkring', desc: 'EU-försäkring täcker hälsa och olycksfall under hela projektperioden.' },
              ].map(s => (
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
            <div className={styles.tagline}>Vanliga frågor</div>
            <h2 className={styles.sectionTitle}>Svar på det du undrar</h2>
            <div className={styles.faqGrid}>
              {[
                { q: 'Måste jag kunna engelska?', a: 'Inte nödvändigtvis. Många projekt kräver grundläggande engelska, men det finns projekt på andra språk också. Dessutom ingår en gratis språkkurs.' },
                { q: 'Kan jag välja vilket land jag vill åka till?', a: 'Ja! Du söker till specifika projekt och väljer själv vilka länder och organisationer du vill söka till. Det finns projekt i hela Europa och i en del länder utanför EU.' },
                { q: 'Behöver jag betala något?', a: 'Nej. ESC-programmet är gratis för deltagare. EU finansierar boende, resor, mat och fickpengar. Du behöver inte ha pengar för att delta.' },
                { q: 'Vad händer om jag inte trivs?', a: 'Du kan alltid prata med din sändande organisation eller ESC-stödkontoret i ditt land. I undantagsfall är det möjligt att avbryta i förtid.' },
                { q: 'Räknas det på mitt CV?', a: 'Absolut. Du får ett Youthpass-certifikat som beskriver vad du gjort och vilka kompetenser du utvecklat. Många arbetsgivare uppskattar ESC-erfarenhet.' },
                { q: 'Kan jag åka fler än en gång?', a: 'Du kan delta i flera projekt, men frivilligarbete är begränsat till totalt 12 månader per person.' },
              ].map(faq => (
                <div key={faq.q} className={styles.faqCard}>
                  <h3 className={styles.faqQ}>{faq.q}</h3>
                  <p className={styles.faqA}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="ansok" className={styles.ctaSection}>
          <div className={styles.ctaBlob} />
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Redo att ta steget?</h2>
            <p className={styles.ctaSub}>
              Registrera dig gratis på European Youth Portal och börja bläddra bland projekt idag.
            </p>
            <div className={styles.ctaButtons}>
              <a
                href="https://europa.eu/youth/solidarity_sv"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaBtn}
              >
                Gå till ansökningsportalen →
              </a>
              <a
                href="https://youth.europa.eu/ask-a-question_sv?referrer=https%3A//youth.europa.eu/solidarity_sv"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaBtnGhost}
              >
                Frågor?
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}>
              <span>★</span> ESC
            </div>
            <p className={styles.footerText}>
              En inofficiell guide till Europeiska Solidaritetskåren.
            </p>
            <p className={styles.footerText}>
              Skapad med hjälp av AI.
            </p>
            <p className={styles.footerText}>
              Hosted in Europe.
            </p>
            <div className={styles.footerLinks}>
              <a href="https://europa.eu/youth/solidarity_sv" target="_blank" rel="noopener noreferrer">Officiell portal</a>
            </div>
          </div>
        </footer>

      </main>
    </>
  )
}
