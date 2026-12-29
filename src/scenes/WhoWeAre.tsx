import { motion, useReducedMotion } from 'motion/react'
import { sceneContent } from './content.ts'
import type { SceneProps } from './index.ts'
import building from '../assets/htpn-1889.webp'
import './hospital.css'

const c = sceneContent('who-we-are')
const EASE = [0.16, 1, 0.3, 1] as const

/** HRC visit. Press 1: the old name gives way to the new. Press 2: the services added. */
export function WhoWeAre({ step }: SceneProps) {
  const reduced = useReducedMotion()
  const t = reduced ? 0 : 1
  const services = step >= 1

  return (
    <div className="sc hosp">
      <img className="hosp__building" src={building} alt="" width={1920} height={1084} draggable={false} />
      <p className="hosp__kicker">{c.kicker}</p>
      <motion.p
        className="hosp__from"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 * t }}
      >
        {c.from} <span aria-hidden="true">→</span>
      </motion.p>
      <motion.h2
        className="hosp__to"
        initial={{ opacity: 0, y: 16 * t }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 * t, ease: EASE }}
      >
        {c.to}
      </motion.h2>

      <motion.div
        className="hosp__services"
        initial={false}
        animate={{ opacity: services ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        aria-hidden={!services}
      >
        <p className="hosp__label">{c.servicesHeading}</p>
        <ul>
          {c.services.map((s, i) => (
            <motion.li
              key={s}
              initial={false}
              animate={{ opacity: services ? 1 : 0, y: services ? 0 : 12 * t }}
              transition={{ duration: 0.5, delay: services ? (0.15 + i * 0.15) * t : 0, ease: EASE }}
            >
              {s}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  )
}
