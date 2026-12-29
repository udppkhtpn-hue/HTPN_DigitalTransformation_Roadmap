import { motion, useReducedMotion } from 'motion/react'
import { sceneContent } from './content.ts'
import type { SceneProps } from './index.ts'
import './hospital.css'

const c = sceneContent('bed-waiting')
const EASE = [0.16, 1, 0.3, 1] as const
/** Pixels a minute, with the longest wait 400px tall. */
const SCALE = 400 / Math.max(...c.bars.map((b) => b.minutes))

/** HRC visit. Press 1: the wait, against its target. Press 2: how to read it. */
export function BedWaiting({ step }: SceneProps) {
  const reduced = useReducedMotion()
  const t = reduced ? 0 : 1
  const read = step >= 1

  return (
    <div className="sc hosp">
      <p className="hosp__kicker">{c.kicker}</p>
      <h2 className="hosp__head">{c.heading}</h2>

      <div className="hosp__chart">
        {c.bars.map((b, i) => (
          <div className="hosp__col" key={b.when}>
            <motion.span
              className="hosp__min"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: (0.9 + i * 0.35) * t }}
            >
              {b.label}
            </motion.span>
            <motion.i
              className={`hosp__bar${i === c.bars.length - 1 ? ' hosp__bar--now' : ''}`}
              style={{ height: b.minutes * SCALE, transformOrigin: 'bottom' }}
              initial={{ scaleY: reduced ? 1 : 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.9 * t, delay: (0.3 + i * 0.35) * t, ease: EASE }}
            />
            <span className="hosp__when">{b.when}</span>
          </div>
        ))}
        <motion.div
          className="hosp__target"
          style={{ bottom: c.target.minutes * SCALE }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.7 * t }}
        >
          <span>{c.target.label}</span>
        </motion.div>
      </div>

      <motion.div
        className="hosp__read"
        initial={false}
        animate={{ opacity: read ? 1 : 0, x: read ? 0 : -12 * t }}
        transition={{ duration: 0.5, ease: EASE }}
        aria-hidden={!read}
      >
        <span className="hosp__num">{c.change.value}</span>
        <span className="hosp__num-label">{c.change.label}</span>
        <span className="hosp__still">{c.still}</span>
        <span className="hosp__closer">{c.closer}</span>
      </motion.div>
    </div>
  )
}
