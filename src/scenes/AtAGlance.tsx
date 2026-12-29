import { motion, useReducedMotion } from 'motion/react'
import { sceneContent } from './content.ts'
import { CountUp } from '../kit/CountUp.tsx'
import './hospital.css'

const c = sceneContent('at-a-glance')

/** HRC visit: the hospital in four numbers. */
export function AtAGlance() {
  const reduced = useReducedMotion()
  const t = reduced ? 0 : 1

  return (
    <div className="sc hosp">
      <p className="hosp__kicker">{c.kicker}</p>
      <ul className="hosp__figures">
        {c.items.map((item, i) => (
          <motion.li
            key={item.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: (0.2 + i * 0.25) * t }}
          >
            {item.figure ? (
              <CountUp {...item.figure} className="hosp__num" delay={(0.2 + i * 0.25) * t} duration={1.2} />
            ) : (
              // A year is not a quantity: it does not count up or take a comma.
              <span className="hosp__num hosp__num--text">{item.text}</span>
            )}
            <span className="hosp__num-label">{item.label}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
