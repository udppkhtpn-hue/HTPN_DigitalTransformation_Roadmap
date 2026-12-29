import type { CSSProperties, ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { ProfileBody, ProfileId, ProfilePhoto } from '../content/scenes.ts'
import { sceneContent } from './content.ts'
import hosp1890 from '../assets/hosp-1890.webp'
import hosp1984 from '../assets/hosp-1984.webp'
import hospKajang from '../assets/hosp-kajang.webp'
import hospHtpn from '../assets/hosp-htpn.webp'
import kkv4Hsis from '../assets/kkv4-hsis.webp'
import kkv4Htpn from '../assets/kkv4-htpn.webp'
import kkv4Cyberjaya from '../assets/kkv4-cyberjaya.webp'
import kkv4Ikn from '../assets/kkv4-ikn.webp'
import kkv4Putrajaya from '../assets/kkv4-putrajaya.webp'
import './hospital.css'
import './profile.css'

const PHOTOS: Record<ProfilePhoto, string> = {
  'hosp-1890': hosp1890,
  'hosp-1984': hosp1984,
  'hosp-kajang': hospKajang,
  'hosp-htpn': hospHtpn,
  'kkv4-hsis': kkv4Hsis,
  'kkv4-htpn': kkv4Htpn,
  'kkv4-cyberjaya': kkv4Cyberjaya,
  'kkv4-ikn': kkv4Ikn,
  'kkv4-putrajaya': kkv4Putrajaya,
}

const EASE = [0.16, 1, 0.3, 1] as const
/** Tallest bar, in pixels. */
const BAR = 390

/** Rises into place, `i` places after the first. */
function Rise({ i, className, style, children }: {
  i: number
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  const t = useReducedMotion() ? 0 : 1
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 14 * t }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: (0.25 + i * 0.12) * t, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

function Body({ body }: { body: ProfileBody }) {
  const reduced = useReducedMotion()
  const t = reduced ? 0 : 1

  switch (body.kind) {
    case 'cards':
      return (
        <div className={`prof__cards prof__cards--${body.columns}`}>
          {body.items.map((item, i) => (
            <Rise key={item.title} i={i} className="prof__card">
              {item.big && <span className="prof__big">{item.big}</span>}
              <span className="prof__title">{item.title}</span>
              {item.sub && <span className="prof__sub">{item.sub}</span>}
            </Rise>
          ))}
        </div>
      )

    case 'bars': {
      const max = Math.max(...body.bars.map((b) => b.value))
      return (
        <>
          <div className="prof__bars">
            {body.bars.map((b, i) => (
              <div className="prof__col" key={b.when}>
                <Rise i={i + 2}>
                  <span className="prof__val">{b.label}</span>
                </Rise>
                <motion.i
                  className={i === body.bars.length - 1 ? 'prof__bar prof__bar--now' : 'prof__bar'}
                  style={{ height: (b.value / max) * BAR, transformOrigin: 'bottom' }}
                  initial={{ scaleY: reduced ? 1 : 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.8 * t, delay: (0.25 + i * 0.14) * t, ease: EASE }}
                />
                <span className="prof__when">{b.when}</span>
              </div>
            ))}
          </div>
          <div className="prof__points">
            {body.points.map((p, i) => (
              <Rise key={p.big} i={i + 7} className="prof__card">
                <span className="prof__big">{p.big}</span>
                <span className="prof__title">{p.text}</span>
              </Rise>
            ))}
          </div>
        </>
      )
    }

    case 'rows': {
      const max = Math.max(...body.rows.map((r) => r.value))
      return (
        <div className="prof__rows">
          {body.rows.map((r, i) => (
            <Rise key={r.name} i={i} className="prof__row">
              <span className="prof__name">{r.name}</span>
              <span className="prof__track">
                <motion.i
                  className="prof__hbar"
                  // 78%, so the longest bar leaves room for its own figure.
                  style={{ width: `${(r.value / max) * 78}%`, transformOrigin: 'left' }}
                  initial={{ scaleX: reduced ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8 * t, delay: (0.3 + i * 0.12) * t, ease: EASE }}
                />
                <span className="prof__val">{r.label}</span>
              </span>
              <span className="prof__sub">{r.note}</span>
            </Rise>
          ))}
        </div>
      )
    }

    case 'compare':
      return (
        <div className="prof__compare">
          <div className="prof__cmp prof__cmp--head">
            <span />
            <span>{body.from}</span>
            <span>{body.to}</span>
            <span>Change</span>
          </div>
          {body.rows.map((r, i) => (
            <Rise key={r.name} i={i} className="prof__cmp">
              <span className="prof__name">{r.name}</span>
              <span className="prof__was">{r.from}</span>
              <span className="prof__is">{r.to}</span>
              <span className="prof__chg">{r.change}</span>
            </Rise>
          ))}
        </div>
      )

    case 'lists':
      return (
        <div className="prof__lists">
          {body.lists.map((l, i) => (
            <Rise
              key={l.head}
              i={i * 2}
              className={`prof__list${l.items.length > 6 ? ' prof__list--dense' : ''}`}
              style={{ flex: l.columns ?? 1 }}
            >
              <p className="prof__head">{l.head}</p>
              <ul style={{ columnCount: l.columns ?? 1 }}>
                {l.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Rise>
          ))}
        </div>
      )

    case 'photos':
      return (
        <div className="prof__photos">
          {body.items.map((p, i) => (
            <Rise key={p.photo} i={i * 2} className="prof__photo">
              <img src={PHOTOS[p.photo]} alt={p.caption} draggable={false} />
              {/* A blank line keeps captions level when a photo has no date. */}
              <span className="prof__year">{p.when ?? '\u00a0'}</span>
              <span className="prof__title">{p.caption}</span>
            </Rise>
          ))}
        </div>
      )
  }
}

/** HRC visit: a sheet of the hospital introduction. One layout, one body each. */
export function profileSheet(id: ProfileId) {
  const c = sceneContent(id)
  return function ProfileSheet() {
    return (
      <div className="sc hosp">
        <p className="hosp__kicker">{c.kicker}</p>
        <h2 className="hosp__head">{c.heading}</h2>
        <Body body={c.body} />
        {c.footer && <p className="prof__footer">{c.footer}</p>}
      </div>
    )
  }
}
