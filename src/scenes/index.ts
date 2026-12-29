import type { ComponentType } from 'react'
import type { SceneId } from '../content/scenes.ts'

import { S01ColdOpen } from './S01ColdOpen.tsx'
import { Journey } from './Journey.tsx'
import { S02ThreeForces } from './S02ThreeForces.tsx'
import { S03AheadOfMandate } from './S03AheadOfMandate.tsx'
import { S04HowWeLedIt } from './S04HowWeLedIt.tsx'
import { S05Results } from './S05Results.tsx'
import { WhereTaught } from './WhereTaught.tsx'
import { S06Portfolio } from './S06Portfolio.tsx'
import { S07Innovathon } from './S07Innovathon.tsx'
import { S08TheGap } from './S08TheGap.tsx'
import { NationalPicture } from './NationalPicture.tsx'
import { Vision2028 } from './Vision2028.tsx'
import { Roadmap } from './Roadmap.tsx'
import { PhaseRegistry } from './PhaseRegistry.tsx'
import { PhaseFoundations } from './PhaseFoundations.tsx'
import { CommandCentreBuild } from './CommandCentreBuild.tsx'
import { S10CommandCentre } from './S10CommandCentre.tsx'
import { S11PredictAndScale } from './S11PredictAndScale.tsx'
import { MeasuringSuccess } from './MeasuringSuccess.tsx'
import { Risks } from './Risks.tsx'
import { S12LessonAndClose } from './S12LessonAndClose.tsx'
import { Byod } from './Byod.tsx'
import { Dbs } from './Dbs.tsx'
import { WorkshopReach } from './WorkshopReach.tsx'
import { DeepLearningLab } from './DeepLearningLab.tsx'
import { WhoWeAre } from './WhoWeAre.tsx'
import { AtAGlance } from './AtAGlance.tsx'
import { BedWaiting } from './BedWaiting.tsx'
import { profileSheet } from './Profile.tsx'

export interface SceneProps {
  step: number
}

/**
 * Every scene is statically imported. Nothing is lazy — a chunk fetching
 * mid-talk on venue Wi-Fi is not a risk worth taking, and the offline build
 * is a single bundle regardless.
 */
export const SCENE_COMPONENTS: Record<SceneId, ComponentType<SceneProps>> = {
  'cold-open': S01ColdOpen,
  journey: Journey,
  'three-forces': S02ThreeForces,
  'ahead-of-mandate': S03AheadOfMandate,
  'how-we-led-it': S04HowWeLedIt,
  results: S05Results,
  'where-weve-taught': WhereTaught,
  portfolio: S06Portfolio,
  innovathon: S07Innovathon,
  'the-gap': S08TheGap,
  'national-picture': NationalPicture,
  'vision-2028': Vision2028,
  roadmap: Roadmap,
  'phase-registry': PhaseRegistry,
  'phase-foundations': PhaseFoundations,
  'command-centre': S10CommandCentre,
  'command-centre-build': CommandCentreBuild,
  'predict-and-scale': S11PredictAndScale,
  'measuring-success': MeasuringSuccess,
  risks: Risks,
  'lesson-and-close': S12LessonAndClose,
  byod: Byod,
  dbs: Dbs,
  'workshop-reach': WorkshopReach,
  'deep-learning-lab': DeepLearningLab,
  'who-we-are': WhoWeAre,
  'at-a-glance': AtAGlance,
  'bed-waiting': BedWaiting,
  history: profileSheet('history'),
  'vision-mission': profileSheet('vision-mission'),
  objectives: profileSheet('objectives'),
  leadership: profileSheet('leadership'),
  'bed-growth': profileSheet('bed-growth'),
  services: profileSheet('services'),
  facilities: profileSheet('facilities'),
  cluster: profileSheet('cluster'),
  outpatients: profileSheet('outpatients'),
  inpatients: profileSheet('inpatients'),
  disciplines: profileSheet('disciplines'),
  kpi: profileSheet('kpi'),
  certificates: profileSheet('certificates'),
  upgrades: profileSheet('upgrades'),
  'paper-to-digital': profileSheet('paper-to-digital'),
}
