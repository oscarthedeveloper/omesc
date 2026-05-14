'use client'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import styles from './Navbar.module.css'
import { t } from '../data/translations'
import type { Lang } from '../data/translations'

export default function Navbar({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const tr = t[lang].nav

  const otherLang: Lang = lang === 'sv' ? 'en' : 'sv'
  const otherLabel = lang === 'sv' ? 'EN' : 'SV'

  let otherPath: string
  if (pathname.startsWith('/en')) {
    otherPath = pathname.replace(/^\/en/, '') || '/'
  } else {
    const base = pathname.startsWith('/sv') ? pathname.replace(/^\/sv/, '') : pathname
    otherPath = `/en${base === '/' ? '' : base}`
  }

  const prefix = lang === 'sv' ? '' : '/en'

  return (
    <nav className={styles.nav}>
      <a href={`${prefix}/`} className={styles.logo}>
        <span className={styles.logoStar}>★</span> OMESC.se
      </a>
      <div className={`${styles.links} ${open ? styles.open : ''}`}>
        <a href={`${prefix}/#vad-ar-esc`}>{tr.whatIsEsc}</a>
        <a href={`${prefix}/omraden`}>{tr.areas}</a>
        <a href={`${prefix}/#hur-det-fungerar`}>{tr.howItWorks}</a>
        <a href={`${prefix}/#stod`}>{tr.support}</a>
        <a href={`${prefix}/#ansok`} className={styles.cta}>{tr.apply}</a>
      </div>
      <div className={styles.navRight}>
        <a href={otherPath} className={styles.langBtn} title={`Switch to ${otherLabel}`}>
          <span className={styles.langFlag}>{lang === 'sv' ? '🇬🇧' : '🇸🇪'}</span>
          {otherLabel}
        </a>
        <button className={styles.burger} onClick={() => setOpen(!open)} aria-label="Meny">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
