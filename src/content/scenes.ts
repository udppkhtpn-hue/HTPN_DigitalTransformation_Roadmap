/**
 * The talk. Single source of truth.
 *
 * Screens read from here and render; they never hold copy or figures of their
 * own. Every number in this file came from the deck and is quoted as given.
 *
 * `steps` is how many clicker presses happen inside a scene, counting the
 * entrance as step 0. `moment` names the one step that carries the scene's
 * orchestrated animation — everything else holds still and readable.
 */

/**
 * Which talk to run. One codebase, two decks:
 *
 *   edlp    the five-minute EDLP closing keynote (default)
 *   oxford  the Akal Budi AI Conference, Oxford version — open with ?deck=oxford
 *
 * In the browser it comes from the URL; scripts run under Node read DECK.
 */
export type DeckName = 'edlp' | 'oxford'
const requested =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('deck')
    : typeof process !== 'undefined'
      ? process.env.DECK
      : undefined
export const DECK: DeckName = requested === 'oxford' ? 'oxford' : 'edlp'

export type SceneId =
  | 'cold-open'
  | 'journey'
  | 'ahead-of-mandate'
  | 'three-forces'
  | 'how-we-led-it'
  | 'results'
  | 'where-weve-taught'
  | 'portfolio'
  | 'innovathon'
  | 'the-gap'
  | 'national-picture'
  | 'vision-2028'
  | 'roadmap'
  | 'phase-registry'
  | 'phase-foundations'
  | 'command-centre'
  | 'command-centre-build'
  | 'predict-and-scale'
  | 'measuring-success'
  | 'risks'
  | 'lesson-and-close'
  | 'byod'
  | 'dbs'
  | 'workshop-reach'
  | 'deep-learning-lab'
  | 'who-we-are'
  | 'at-a-glance'
  | 'bed-waiting'
  | ProfileId

/** Hospital introduction sheets that share one layout (see scenes/Profile.tsx). */
export type ProfileId =
  | 'history'
  | 'vision-mission'
  | 'objectives'
  | 'leadership'
  | 'bed-growth'
  | 'services'
  | 'facilities'
  | 'cluster'
  | 'outpatients'
  | 'inpatients'
  | 'disciplines'
  | 'kpi'
  | 'certificates'
  | 'upgrades'
  | 'paper-to-digital'

export type Tone = 'chalk' | 'line' | 'signal' | 'alert'

/** A number that counts up while its width axis expands. */
export interface Figure {
  value: number
  prefix?: string
  suffix?: string
  label?: string
  tone?: Tone
}

interface Base {
  sheet: string
  title: string
  steps: number
  moment: number
  seconds: number
  notes: string
  /** Seen in the presenter panel only: lines that did not fit on the sheet at 28px. */
  cues?: string
  /**
   * Which entry of the generated keynote script (script.ts) to show in the
   * presenter panel. Defaults to `sheet`; null shows `notes` instead. The
   * Oxford deck renumbers its sheets, so it points each one back here.
   */
  script?: string | null
}

/** The key into SCRIPT for a scene, or undefined to fall back to its notes. */
export const scriptKey = (s: { sheet: string; script?: string | null }) =>
  s.script === null ? undefined : (s.script ?? s.sheet)

// ─── Per-scene content ──────────────────────────────────────────────────────

export interface ColdOpen {
  lines: string[]
  title: string
  subtitle: string
  byline: string
}

export interface TeamMember {
  name: string
  role: string
  /** Key into the portraits imported by the scene. */
  photo: 'azhar' | 'fairis' | 'naim' | 'syafiz' | 'megat' | 'kenny'
}

export interface Credential {
  text: string
  who: string
  status: 'Completed' | 'Ongoing'
}

/** The team behind "Leaders learn first", shown as a running sequence on S-04. */
export interface Leaders {
  heading: string
  /** Set in amber, then the plain line after it. */
  established: string
  since: string
  team: TeamMember[]
  closer: { lead: string; rest: string; line: string }
  credentialsHeading: string
  credentials: Credential[]
  credentialsCloser: { lead: string; rest: string }
}

export interface Force {
  name: string
  figure?: Figure
  caption?: string
  /** A second, smaller before-and-after beside the main figure. */
  change?: { from: string; to: string; caption: string }
  body?: string
}

export interface ThreeForces {
  forces: Force[]
  footer: string
}

export interface AheadOfMandate {
  nodes: { date: string; label: string }[]
  span: string
  clipping: { headline: string; source: string }
  tags: string[]
}

export interface HowWeLedIt {
  framework: string
  stages: { name: string; detail: string }[]
  /** Dates of the photographs under stage 1, as taken. */
  photos: string
  /** Under the QR code beside stage 3 (the workshop Padlet). */
  padlet: string
  leaders: Leaders
  flip: { from: string; to: string; caption: string }
}

export interface Results {
  figures: Figure[]
  footnote: string
  /** Dates of the photographs in the column, as taken. */
  photos: string
}

export interface WhereTaught {
  heading: string
  subline: string
  adoptedLine: string
  legendAdopted: string
  /** Dates of the photographs in the strip, as taken. */
  photos: string
}

export interface BoardRow {
  /** Registry number. */
  no: string
  name: string
  /** Built at HTPN, or by one of the hospitals we taught. */
  by: 'htpn' | 'partner'
  /** The showcase's category, by showcase number: 1–9, 10–22, 23–50. */
  category: string
}

export interface Portfolio {
  /** Every app in the HTPN App Registry (Phase 3), one board page a press. */
  pages: {
    title: string
    rows: BoardRow[]
    /** Shown in place of the showcase code on this page: one QR per new app. */
    links?: { qr: string; label: string; url: string }[]
  }[]
  total: string
  columns: { no: string; name: string; category: string }
  legend: { htpn: string; partner: string }
  centre: { image: string; url: string }
  line: string
}

export interface Innovathon {
  /** As printed on the delegate badge and the event site. */
  title: string
  date: string
  /** Final 55.9s of the event reel, cut before its own closing card. */
  video: string
  videoSeconds: number
  counters: Figure[]
  coverage: string
  spreadIntro: string
  spread: string[]
  url: string
  /** The third press: the nine winners, as on the event site's winners page. */
  winnersHeading: string
  winners: {
    category: string
    entries: { rank: 1 | 2 | 3; app: string; team: string; photo: string }[]
  }[]
}

export interface TheGap {
  dots: number
  headline: string
  gaps: { name: string; body: string }[]
  lens: string
}

export interface Vision2028 {
  heading: string
  vision: string
  hospitalsCaption: string
  hospitals: { type: string; detail: string }[]
  rings: { name: string; body: string }[]
  footer: string
  objectives: { verb: string; rest: string; note?: string }[]
}

export interface Roadmap {
  rails: { htpn: string; kkm: string }
  phases: {
    n: number
    name: string
    dates: string
    achieved?: boolean
    htpn: string
    kkm: string
    doneWhen: string
  }[]
  /** Phase 2, the workshop that has already happened. */
  milestone: {
    underway: string
    title: string
    where: string
    attendance: string
    speakers: { name: string; role: string }[]
    line: string
    stamp: string
  }
  enablers: string[]
}

export interface NationalPicture {
  heading: string
  total: { value: number; label: string }
  withThis: { value: number; label: string }
  manual: { value: number; label: string }
  rollout: { caption: string; years: { year: string; add: number }[] }
  budget: { amount: string; label: string }
  depth: { line: string; foundAt: string; sites: string[]; closer: string }
}

export interface MeasuringSuccess {
  heading: string
  columns: [string, string]
  rows: {
    n: number
    name: string
    indicators: string
    achieved?: boolean
  }[]
  note: string
}

export interface Risks {
  stamp: string
  columns: [string, string]
  first: { severity: string; risk: string; mitigation: string }
  rest: { risk: string; mitigation: string }[]
}

export interface PhaseRegistry {
  heading: string
  kicker: string
  /** Under the kicker: the registry is complete, its tiers are proposals. */
  note: string
  tiers: { name: string; body: string }[]
  footer: string
}

export interface PhaseFoundations {
  heading: string
  piles: { name: string; body: string; tick?: string }[]
  doneWhen: string
}

export interface CommandCentreBuild {
  heading: string
  kicker: string
  range: { from: string; to: string }
  milestones: string[]
  rules: string[]
  doneWhen: string
}

export interface CommandCentre {
  hub: { name: string; strapline: string }
  streams: { name: string; source: string }[]
  alert: string
  evidence: string[]
  footer: string
}

export interface PredictAndScale {
  headline: { from: string; to: string }
  items: string[]
}

/** Existing photographs a journey station can use. Keys resolve in Journey.tsx. */
export type JourneyPhoto =
  | 'files'
  | 'byod'
  | 'hio'
  | 'syllabus'
  | 'sessions'
  | 'news'
  | 'preworkshop'
  | 'judges'
  | 'innovathon'
  | 'woundVision'
  | 'myipo'
  | 'nationwide'

/** The one small chart a station carries, after the template's chart kit. */
export type JourneyChart =
  | { kind: 'path'; nodes: string[] }
  | { kind: 'ring'; value: number; of: number; label: string; ofLabel: string }
  | { kind: 'counts'; items: Figure[] }
  | { kind: 'tags'; items: string[] }
  | { kind: 'list'; items: { name: string; with: string }[] }

export interface JourneyEvent {
  /** First day, ISO. Sets the spacing along the road: more time, more road. */
  on: string
  /** Index into Journey.chapters. A new chapter is a bend in the road. */
  chapter: number
  /** Small label above the year, e.g. "21 July" or "Apr – Aug". */
  when: string
  /** The large figure on the band. Four characters. */
  year: string
  title: string
  body: string
  chart?: JourneyChart
  /** A photograph we already have, or a suggestion for one still to find. */
  image: { photo?: JourneyPhoto; suggest: string }
}

/** "The Journey at a Glance": one road, a stop per press. */
export interface Journey {
  kicker: string
  heading: string
  /** Painted on the road; each one is a straight between two bends. */
  chapters: string[]
  /** First and last press: the building, under this heading. */
  close: { heading: string }
  events: JourneyEvent[]
}

/** Oxford: the BYOD initiative, with the denominator broken down by role. */
export interface Byod {
  kicker: string
  heading: string
  definition: string
  users: number
  total: number
  usersLabel: string
  rolesHeading: string
  roles: { role: string; n: number }[]
}

/** Oxford: DBS Singapore, the benchmark named on the Kotter sheet. */
export interface Dbs {
  kicker: string
  heading: string
  flip: { from: string; to: string; caption: string }
  how: string[]
  algorithms: Figure
  experience: string
  income: {
    caption: string
    bars: { year: string; value: number; label: string }[]
  }
  closer: string
}

/** Oxford: every workshop, and who invited us. */
export interface WorkshopReach {
  kicker: string
  heading: string
  total: number
  internal: { n: number; label: string }
  external: { n: number; label: string }
  trained: Figure
  sitesHeading: string
  groups: { name: string; sites: string[] }[]
  closer: string
}

/** Oxford: the Deep Learning Lab and its two Wound Vision arms. */
export interface DeepLearningLab {
  kicker: string
  heading: string
  lead: string
  arms: {
    name: string
    partners: string
    shot: 'dfu' | 'dfu-pi'
    qr: string
    url: string
  }[]
  safeguardsHeading: string
  safeguards: string[]
}

/** HRC visit: the renaming, and the services added since. */
export interface WhoWeAre {
  kicker: string
  from: string
  to: string
  servicesHeading: string
  services: string[]
}

/** HRC visit: four numbers. `text` is set as is; `figure` counts up. */
export interface AtAGlance {
  kicker: string
  items: { text?: string; figure?: Figure; label: string }[]
}

/** HRC visit: average bed waiting time against its target. */
export interface BedWaiting {
  kicker: string
  heading: string
  bars: { when: string; minutes: number; label: string }[]
  target: { minutes: number; label: string }
  change: { value: string; label: string }
  still: string
  closer: string
}

/** Photographs of the hospital and its cluster. Keys resolve in Profile.tsx. */
export type ProfilePhoto =
  | 'hosp-1890'
  | 'hosp-1984'
  | 'hosp-htpn'
  | 'hosp-kajang'
  | 'kkv4-cyberjaya'
  | 'kkv4-hsis'
  | 'kkv4-htpn'
  | 'kkv4-ikn'
  | 'kkv4-putrajaya'

/** The one figure, list or picture row a profile sheet carries. */
export type ProfileBody =
  | { kind: 'cards'; columns: 2 | 3 | 4; items: { big?: string; title: string; sub?: string }[] }
  | {
      kind: 'bars'
      bars: { when: string; value: number; label: string }[]
      points: { big: string; text: string }[]
    }
  | { kind: 'rows'; rows: { name: string; value: number; label: string; note: string }[] }
  | {
      kind: 'compare'
      from: string
      to: string
      rows: { name: string; from: string; to: string; change: string }[]
    }
  | { kind: 'lists'; lists: { head: string; columns?: number; items: string[] }[] }
  | { kind: 'photos'; items: { photo: ProfilePhoto; when?: string; caption: string }[] }

/** HRC visit: one sheet of the hospital introduction. */
export interface Profile {
  kicker: string
  heading: string
  body: ProfileBody
  footer?: string
}

export interface LessonAndClose {
  before: string
  strike: string
  after: string
  lines: string[]
  closing: string[]
  thanks: string
  codes: { label: string; url: string }[]
}

/** One member per id, so sceneContent() can still look each one up by name. */
type ProfileScene = { [K in ProfileId]: Base & { id: K; content: Profile } }[ProfileId]

export type Scene =
  | (Base & { id: 'cold-open'; content: ColdOpen })
  | (Base & { id: 'journey'; content: Journey })
  | (Base & { id: 'ahead-of-mandate'; content: AheadOfMandate })
  | (Base & { id: 'three-forces'; content: ThreeForces })
  | (Base & { id: 'how-we-led-it'; content: HowWeLedIt })
  | (Base & { id: 'results'; content: Results })
  | (Base & { id: 'where-weve-taught'; content: WhereTaught })
  | (Base & { id: 'portfolio'; content: Portfolio })
  | (Base & { id: 'innovathon'; content: Innovathon })
  | (Base & { id: 'the-gap'; content: TheGap })
  | (Base & { id: 'national-picture'; content: NationalPicture })
  | (Base & { id: 'vision-2028'; content: Vision2028 })
  | (Base & { id: 'roadmap'; content: Roadmap })
  | (Base & { id: 'phase-registry'; content: PhaseRegistry })
  | (Base & { id: 'phase-foundations'; content: PhaseFoundations })
  | (Base & { id: 'command-centre'; content: CommandCentre })
  | (Base & { id: 'command-centre-build'; content: CommandCentreBuild })
  | (Base & { id: 'predict-and-scale'; content: PredictAndScale })
  | (Base & { id: 'measuring-success'; content: MeasuringSuccess })
  | (Base & { id: 'risks'; content: Risks })
  | (Base & { id: 'lesson-and-close'; content: LessonAndClose })
  | (Base & { id: 'byod'; content: Byod })
  | (Base & { id: 'dbs'; content: Dbs })
  | (Base & { id: 'workshop-reach'; content: WorkshopReach })
  | (Base & { id: 'deep-learning-lab'; content: DeepLearningLab })
  | (Base & { id: 'who-we-are'; content: WhoWeAre })
  | (Base & { id: 'at-a-glance'; content: AtAGlance })
  | (Base & { id: 'bed-waiting'; content: BedWaiting })
  | ProfileScene

// ─── The talk ───────────────────────────────────────────────────────────────

const EDLP_SCENES: Scene[] = [
  {
    id: 'cold-open',
    sheet: 'S-01',
    title: 'Cold open',
    steps: 1,
    moment: 0,
    seconds: 45,
    content: {
      lines: ['A public hospital.', '135 years old.', 'No vendor to wait for.'],
      title: 'Built From Within',
      subtitle: 'HTPN Digital Roadmap 2025–2028',
      byline:
        'Healthcare Intelligence Office · Hospital Tengku Permaisuri Norashikin, Kajang · Ministry of Health Malaysia',
    },
    notes: `Good afternoon. I'm Fairis, from Hospital Tengku Permaisuri Norashikin in Kajang, a public hospital that is a hundred and thirty-five years old. Eighteen months ago, a small team of clinicians decided not to wait for a vendor. We decided to build it ourselves. This is the story of what we built, and where it goes next.`,
  },

  {
    id: 'ahead-of-mandate',
    sheet: 'S-02',
    title: 'Ahead of the mandate',
    steps: 2,
    moment: 1,
    seconds: 38,
    content: {
      nodes: [
        {
          date: 'April 2025',
          label: 'HTPN starts in-house, clinician-led digital and AI development',
        },
        {
          date: '5 June 2026',
          label:
            'Cabinet directs all government digital services to be developed in-house',
        },
      ],
      span: '14 months',
      clipping: {
        headline:
          'Anwar directs all government digital services to be developed in-house',
        source: 'The Star, 5 June 2026',
      },
      tags: ['data sovereignty', 'access to source code', 'civil service talent'],
    },
    notes: `In June this year, the Prime Minister directed that all government digital services be built in-house, for data sovereignty, source code access and civil service talent. We started fourteen months earlier. We weren't reacting to the policy. We were already a working example of it.`,
  },

  {
    id: 'three-forces',
    sheet: 'S-03',
    title: 'Three forces',
    steps: 3,
    moment: 0,
    seconds: 69,
    content: {
      forces: [
        {
          name: 'Pressure',
          figure: { value: 128, prefix: '+', suffix: '%', tone: 'alert' },
          caption: 'Dengue admissions, June 2026 vs the year before.',
          change: {
            from: '200+',
            to: '500+',
            caption:
              'Births a month: almost tripled since moving from the old building to the new Women & Child Centre.',
          },
        },
        {
          name: 'Vendor lock-in',
          body: 'Every change request has a price. Data can leave our control.',
        },
        {
          name: 'Opportunity',
          body: 'AI and low-code let clinicians build working tools in weeks.',
        },
      ],
      footer: 'Change fails when it is delegated. It succeeds when it is led.',
    },
    notes: `Three forces made this necessary. Pressure: beds are full, staff are tired, and this June our dengue admissions rose a hundred and twenty-eight percent. Births have almost tripled since we moved into the new Women and Child Centre, from two hundred to more than five hundred a month. Vendor lock-in: procurement is too slow for problems that change every month. And opportunity: for the first time, clinicians can build real tools in weeks. The limit is no longer technology. It's leadership.`,
  },

  {
    id: 'how-we-led-it',
    sheet: 'S-04',
    title: 'How we led it',
    steps: 6,
    moment: 5,
    seconds: 76,
    content: {
      framework: "Kotter's eight steps",
      stages: [
        {
          name: 'Leaders learn first',
          detail: 'Monash, EDLP with MIT Sloan & ASB, LSE',
        },
        {
          name: 'Our own syllabus',
          detail: 'Google Workspace, vibe coding and web application development',
        },
        { name: 'Quick wins', detail: 'everyone leaves having built something' },
        { name: 'Reward the builders', detail: 'a national Innovathon' },
      ],
      photos: '11 Apr – 29 May 2025',
      padlet: 'Scan: workshop Padlet',
      leaders: {
          heading: 'HTPN Healthcare Intelligence Office',
          established: 'Established April 2025',
          since: 'a dedicated in-house team',
          team: [
            { name: 'Dr Hj Mohd Slv Azhar Merican Bin Abdullah', role: 'Advisor', photo: 'azhar' },
            { name: 'Dr Ferwahn Fairis bin Ab Karim', role: 'Coordinator', photo: 'fairis' },
            { name: 'Dr Naim bin Abdul Malek', role: 'Technical & Training', photo: 'naim' },
            { name: 'Dr Muhammad Syafiz bin Ruzain', role: 'Technical & Training', photo: 'syafiz' },
            { name: 'SN Megat Sharul Hafiz bin Megat Putra', role: 'Facilitator · Staff Nurse', photo: 'megat' },
            { name: 'Kenny Tuang Ling Ee', role: 'Facilitator · Pharmacist', photo: 'kenny' },
          ],
          closer: {
            lead: 'Clinicians and nursing staff leading digital transformation from within',
            rest: ' — Insourcing.',
            line: 'The people who understand the problem are the people building the solution.',
          },
          credentialsHeading: 'Team credentials: Leaders learn first',
          credentials: [
            { text: 'Micro-credential in Digital Health — Monash University', who: 'Dr Naim • Dr Fairis', status: 'Completed' },
            { text: 'Advance Biostatistic (Stata & Python coding) — MHLM & MPH UNSW', who: 'Dr Naim', status: 'Completed' },
            { text: 'Data Science & AI for Executives — In-campus Executive Programme, London School of Economics (LSE)', who: 'Dr Naim', status: 'Completed' },
            { text: 'Executive Digital Leadership Programme (EDLP) — MIT Sloan / Asia School of Business', who: 'Dr Naim • Dr Fairis', status: 'Completed' },
            { text: 'PhD in Medicine (AI Research) — Universiti Putra Malaysia (UPM)', who: 'Dr Fairis', status: 'Ongoing' },
            { text: 'Master of Business Intelligence — Universiti Teknologi Malaysia (UTM)', who: 'Dr Syafiz', status: 'Ongoing' },
            { text: 'Deep Learning Research — Collaboration with Global Health AI Group (GH2AI), London School of Hygiene & Tropical Medicine (LSHTM)', who: 'Dr Naim', status: 'Ongoing' },
          ],
          credentialsCloser: {
            lead: 'Credibility before capability transfer',
            rest: ' — leaders must learn first, before asking others to change.',
          },
        },
      flip: {
        from: '85% outsourced',
        to: '85% insourced',
        caption: "DBS Bank's shift. Our benchmark.",
      },
    },
    notes: `We ran this as a change programme, not an IT project. Leaders learned first, so we had credibility. We wrote our own syllabus, and everyone leaves having built something. We chose small, visible quick wins. And we celebrated the builders. Our benchmark was DBS Bank, which moved from eighty-five percent outsourced to eighty-five percent insourced.`,
  },

  {
    id: 'results',
    sheet: 'S-05',
    title: 'Results',
    steps: 1,
    moment: 0,
    seconds: 34,
    content: {
      figures: [
        { value: 1300, suffix: '+', label: 'healthcare staff trained', tone: 'signal' },
        { value: 50, suffix: '+', label: 'in-house apps in active use', tone: 'signal' },
        {
          value: 35,
          suffix: '+',
          label: 'workshops, 15 by external invitation',
          tone: 'signal',
        },
        { value: 0, prefix: 'RM', label: 'software licensing cost', tone: 'signal' },
      ],
      footnote: 'Figures as of October 2026.',
      photos: 'Oct 2025 – May 2026',
    },
    notes: `Eighteen months in: more than thirteen hundred staff trained, more than fifty apps in daily use, thirty-five workshops, fifteen of them because other hospitals and services invited us. And zero ringgit in software licences.`,
  },

  {
    id: 'where-weve-taught',
    sheet: 'S-06',
    title: "Where we've taught",
    steps: 2,
    moment: 0,
    seconds: 55,
    content: {
      heading: 'Invited, not imposed.',
      subline: '15 external sessions in 12 months. 5 in the last two.',
      adoptedLine: 'We taught. They built.',
      legendAdopted: 'runs a tool built on our model',
      photos: 'Nov 2025 – Oct 2026',
    },
    notes: `And then people started inviting us. Fifteen sessions in twelve months: hospitals, community groups, and whole national services. Northern, central and southern O&G. Family Medicine. Medical Services. From Alor Setar to Johor Bahru, and across the sea to Kuching. Five of those were in the last two months alone. And here's what happened next. The hospitals we taught started building their own tools, in Marudi, Sri Aman, Mukah, Penang and Johor. We taught. They built.`,
  },

  {
    id: 'portfolio',
    sheet: 'S-07',
    title: 'The portfolio',
    steps: 5,
    moment: 0,
    seconds: 55,
    content: {
      pages: [
        {
          title: 'Apps 01–10',
          rows: [
            { no: '01', name: "GynaeClerk", by: 'htpn', category: 'Patient journey' },
            { no: '02', name: "AntenatalClerk", by: 'htpn', category: 'Patient journey' },
            { no: '03', name: "Fetal Kick Chart", by: 'htpn', category: 'Patient journey' },
            { no: '04', name: "Kempen Derma Darah", by: 'partner', category: 'Patient journey' },
            { no: '05', name: "Maternal Assessment Center registration", by: 'partner', category: 'Patient journey' },
            { no: '06', name: "Klinik Diabetes Pintar", by: 'partner', category: 'Patient journey' },
            { no: '07', name: "Memory Clinic Intake", by: 'partner', category: 'Patient journey' },
            { no: '08', name: "Klinik Reumatologi pre-consultation", by: 'partner', category: 'Patient journey' },
            { no: '09', name: "CardioFlow HF Clinic Portal", by: 'partner', category: 'Patient journey' },
            { no: '10', name: "Skin Diary Generator", by: 'htpn', category: 'Clinician journey' },
          ],
        },
        {
          title: 'Apps 11–20',
          rows: [
            { no: '11', name: "OT Scheduling System", by: 'htpn', category: 'Clinician journey' },
            { no: '12', name: "Gynae Census Web Form", by: 'htpn', category: 'Clinician journey' },
            { no: '13', name: "EBL Estimator AI", by: 'htpn', category: 'Clinician journey' },
            { no: '14', name: "TherapyAI", by: 'htpn', category: 'Clinician journey' },
            { no: '15', name: "Clinical Document Checker", by: 'htpn', category: 'Clinician journey' },
            { no: '16', name: "Phlebotomy Appointment System", by: 'partner', category: 'Clinician journey' },
            { no: '17', name: "PhysioMeasurePro", by: 'partner', category: 'Clinician journey' },
            { no: '18', name: "Akasia Ward MO Task Manager", by: 'partner', category: 'Clinician journey' },
            { no: '19', name: "e-Lampiran D (drug formulary)", by: 'partner', category: 'Clinician journey' },
            { no: '20', name: "Pocket Nurse", by: 'partner', category: 'Clinician journey' },
          ],
        },
        {
          title: 'Apps 21–30',
          rows: [
            { no: '21', name: "MedPulse MAR", by: 'partner', category: 'Clinician journey' },
            { no: '22', name: "TBIS 10A-1 Digital", by: 'partner', category: 'Clinician journey' },
            { no: '23', name: "Dashboard ED", by: 'htpn', category: 'Management productivity' },
            { no: '24', name: "Dashboard DLP", by: 'htpn', category: 'Management productivity' },
            { no: '25', name: "Roster Scheduling Web App", by: 'htpn', category: 'Management productivity' },
            { no: '26', name: "CGR Web Form", by: 'htpn', category: 'Management productivity' },
            { no: '27', name: "DLP Reporting Web Form", by: 'htpn', category: 'Management productivity' },
            { no: '28', name: "Slide Deck OCR PDF Editor", by: 'htpn', category: 'Management productivity' },
            { no: '29', name: "Portal Aktiviti JPPOBG", by: 'htpn', category: 'Management productivity' },
            { no: '30', name: "Patient Safety Incident Reporting", by: 'partner', category: 'Management productivity' },
          ],
        },
        {
          title: 'Apps 31–40',
          rows: [
            { no: '31', name: "HTPN Digital Showcase Website", by: 'htpn', category: 'Management productivity' },
            { no: '32', name: "E-Kehadiran Kursus", by: 'partner', category: 'Management productivity' },
            { no: '33', name: "Mental Wellbeing Monitoring Portal", by: 'partner', category: 'Management productivity' },
            { no: '34', name: "MedMove Pro", by: 'partner', category: 'Management productivity' },
            { no: '35', name: "MEDEVAC E-Request Portal", by: 'partner', category: 'Management productivity' },
            { no: '36', name: "MOH HIRARC Portal", by: 'partner', category: 'Management productivity' },
            { no: '37', name: "HPP OSH-Alert", by: 'partner', category: 'Management productivity' },
            { no: '38', name: "Sistem eBooking", by: 'partner', category: 'Management productivity' },
            { no: '39', name: "Ward Jasmin pharmacy stock", by: 'partner', category: 'Management productivity' },
            { no: '40', name: "Psychiatry Department Dashboard (HPD)", by: 'partner', category: 'Management productivity' },
          ],
        },
        {
          title: 'Apps 41–50',
          rows: [
            { no: '41', name: "OT Unit Staff Movement & Leave", by: 'partner', category: 'Management productivity' },
            { no: '42', name: "Aduan HPD complaints", by: 'partner', category: 'Management productivity' },
            { no: '43', name: "Vehicle Booking", by: 'partner', category: 'Management productivity' },
            { no: '44', name: "Credentialing & Privileging Portal", by: 'partner', category: 'Management productivity' },
            { no: '45', name: "Nursing Daily Census (HPD)", by: 'partner', category: 'Management productivity' },
            { no: '46', name: "IQC Glucometer POCT", by: 'partner', category: 'Management productivity' },
            { no: '47', name: "Duty Rotator", by: 'partner', category: 'Management productivity' },
            { no: '48', name: "PathoLab Pro", by: 'partner', category: 'Management productivity' },
            { no: '49', name: "SJAM KPW Dispatch & Analytics", by: 'partner', category: 'Management productivity' },
            { no: '50', name: "Internal Medicine Duty Planner", by: 'partner', category: 'Management productivity' },
          ],
        },
      ],
      total: '50 apps in the registry',
      columns: { no: 'No.', name: 'App', category: 'Category' },
      legend: { htpn: '17 built at HTPN', partner: '33 built by the hospitals we taught' },
      centre: {
        image: 'shot-showcase.webp',
        url: 'https://htpn-showcase-v2.vercel.app/',
      },
      line: 'Built by clinicians, for clinicians.',
    },
    notes: `These are real tools, used daily: theatre scheduling, an AI blood-loss estimator, an emergency department dashboard. And some of them weren't built by us. They were built by hospitals in Penang, Johor and Sarawak that learned our model. Scan the code and look for yourself.`,
  },

  {
    id: 'innovathon',
    sheet: 'S-08',
    title: 'Innovathon',
    steps: 3,
    moment: 1,
    seconds: 96,
    content: {
      title: 'AI Productivity Intelligence Innovathon 2026',
      date: '21 July 2026',
      video: 'innovathon.mp4',
      videoSeconds: 55.9,
      counters: [
        { value: 200, label: 'delegates' },
        { value: 28, label: 'finalists' },
        { value: 9, label: 'winners' },
        { value: 13, label: 'external judges' },
      ],
      coverage: 'Covered by BERNAMA.',
      spreadIntro: 'The model is spreading:',
      spread: [
        'Hospital Pulau Pinang',
        'Kepala Batas',
        'Sultanah Aminah',
        'JKN Sarawak',
        'the national O&G, FMS and Internal Medicine services',
      ],
      url: 'https://udppkhtpn-hue.github.io/innovathon2026/',
      winnersHeading: 'The winners',
      winners: [
        {
          category: 'Clinician journey',
          entries: [
            { rank: 1, app: 'AMS Round Manager Pro', team: 'Farmasi, HTPN', photo: 'clin-1' },
            { rank: 2, app: 'ResusHero (BLS) — Code Blue', team: 'House Officers, HTPN', photo: 'clin-2' },
            { rank: 3, app: 'CLABSI Guard Pro', team: 'Infection Control, HTPN', photo: 'clin-3' },
          ],
        },
        {
          category: 'Patient journey',
          entries: [
            { rank: 1, app: 'Medexa — Medication Expiry Assistant', team: 'Hospital Kepala Batas', photo: 'pat-1' },
            { rank: 2, app: 'CRE Tracker Pro', team: 'Infection Control, HTPN', photo: 'pat-2' },
            { rank: 3, app: 'SPECTRA', team: 'Occupational Therapy, HTPN', photo: 'pat-3' },
          ],
        },
        {
          category: 'Management productivity',
          entries: [
            { rank: 1, app: 'MedMove Pro', team: 'Hospital Sentosa', photo: 'mgmt-1' },
            { rank: 2, app: 'Data Permit & Pendaftaran Kematian', team: 'Jabatan Forensik, HTPN', photo: 'mgmt-2' },
            { rank: 3, app: 'IRIS', team: 'Hospital Shah Alam', photo: 'mgmt-3' },
          ],
        },
      ],
    },
    notes: `In July we took it national. Innovathon 2026: two hundred delegates, twenty-eight finalists, thirteen judges from industry, academia and government, some of them in this room. Several winners came from other hospitals that adopted our model.`,
  },

  {
    id: 'the-gap',
    sheet: 'S-09',
    title: 'The gap',
    steps: 5,
    moment: 1,
    seconds: 66,
    content: {
      dots: 50,
      headline: '50 apps ≠ one hospital',
      gaps: [
        {
          name: 'Fragmentation',
          body: 'separate spreadsheets, rarely talk to each other or the HIS',
        },
        { name: 'Sustainability', body: 'many tools depend on one builder' },
        {
          name: 'Governance',
          body: 'registration, PDPA classes, AI rules incomplete; shadow-IT risk',
        },
        { name: 'Evidence', body: 'few before-and-after measures' },
      ],
      lens: 'MIT CISR lens: strong shared insights, a growing developer community; weak operational backbone and accountability.',
    },
    notes: `But success created a new problem, one you'll all recognise. Fifty apps is not one hospital. Our tools sit on separate spreadsheets. Many depend on a single builder. Governance hasn't caught up, and we lack the evidence to know what to scale. In MIT's terms, we have the community. We don't yet have the backbone.`,
  },

  {
    id: 'national-picture',
    sheet: 'S-10',
    title: 'The national picture',
    steps: 3,
    moment: 0,
    seconds: 67,
    content: {
      heading: '135 of 155 hospitals are still manual.',
      total: { value: 155, label: 'MOH hospitals' },
      withThis: { value: 20, label: 'have THIS, the Total Hospital Information System' },
      manual: { value: 135, label: 'still manual' },
      rollout: {
        caption: 'THIS rollout target, hospitals added each year',
        years: [
          { year: '2026', add: 16 },
          { year: '2027', add: 26 },
          { year: '2028', add: 44 },
          { year: '2029', add: 49 },
        ],
      },
      budget: { amount: 'RM 1 billion', label: 'budget for THIS' },
      depth: {
        line: 'Even in hospitals that have THIS, it did not cover the whole work process.',
        foundAt: 'We found it at',
        sites: ['Hospital Cyberjaya', 'Hospital Port Dickson', 'WCC, HTPN Kajang'],
        closer: 'Our apps fill the gaps around it.',
      },
    },
    notes: `Now zoom out from our hospital to the whole country. The Ministry runs a hundred and fifty-five hospitals. Twenty have THIS, the Total Hospital Information System. A hundred and thirty-five are still manual. THIS is coming: sixteen hospitals this year, then twenty-six, forty-four and forty-nine, on a budget of one billion ringgit. That's the right investment, and we're not competing with it. But even where THIS is live, it doesn't cover the whole work process. We saw that ourselves at Hospital Cyberjaya, at Port Dickson, and in our own Women and Child Centre. So our apps fill two gaps: the years before THIS arrives, and the work it was never designed to cover. And that's why our roadmap can't stop at Kajang.`,
  },

  {
    id: 'vision-2028',
    sheet: 'S-11',
    title: 'Vision 2028',
    steps: 4,
    moment: 1,
    seconds: 85,
    content: {
      heading: 'A lighthouse, not an island',
      vision:
        'An intelligent public hospital that sees its patient flow in real time and owns its digital solutions, and a lighthouse whose proven tools any KKM hospital can adopt.',
      hospitalsCaption: 'One ministry. Very different hospitals.',
      hospitals: [
        { type: 'Type 4 district hospital', detail: '30–150 beds' },
        { type: 'Type 3', detail: 'minor specialty disciplines' },
        { type: 'Type 2', detail: 'major specialty disciplines' },
        { type: 'State hospital (Type 1)', detail: '1,000+ beds' },
      ],
      rings: [
        {
          name: 'Facility-specific',
          body: "Built for HTPN's own setup. Stays local.",
        },
        {
          name: 'Service- or discipline-specific',
          body: 'Travels to every hospital running that service (e.g. our O&G tools, already used by the national O&G service).',
        },
        {
          name: 'General',
          body: 'Patient-journey apps any KKM hospital can use, from district to state.',
        },
      ],
      footer: 'Build locally. Scale what travels.',
      objectives: [
        { verb: 'Govern', rest: 'what we build' },
        { verb: 'Integrate', rest: 'for patient flow' },
        { verb: 'Prove', rest: 'the value' },
        { verb: 'Sustain', rest: 'the capability' },
        {
          verb: 'Scale',
          rest: 'what travels',
          note: '(general and service-specific apps, packaged for any KKM hospital)',
        },
      ],
    },
    notes: `Before the route, the destination. By 2028 we want two things at once: a hospital that sees its patient flow in real time and owns its own solutions, and a lighthouse other hospitals can learn from. But KKM hospitals are not the same. A district hospital may have thirty beds. A state hospital has more than a thousand. So not every app should travel. Some are built for our setup. Some belong to a discipline, like our O&G tools, already used nationally. And some, like patient-journey apps, work anywhere. Build locally. Scale what travels.`,
  },

  {
    id: 'roadmap',
    sheet: 'S-12',
    title: 'Roadmap',
    steps: 5,
    moment: 1,
    seconds: 135,
    content: {
      rails: { htpn: 'HTPN · the lighthouse', kkm: 'KKM · scale what travels' },
      phases: [
        {
          n: 1,
          name: 'Ignite',
          dates: 'Apr 2025–Jul 2026',
          achieved: true,
          htpn: 'Started Apr 2025, ahead of the Cabinet directive. Leaders learned first, then our own syllabus. 1,300+ trained, 50+ apps, RM0 licensing. National Innovathon, 21 Jul 2026.',
          kkm: '15 external sessions in 12 months. Model adopted by Hospital Pulau Pinang, Kepala Batas, Sultanah Aminah, JKN Sarawak and the national O&G, FMS and Internal Medicine services.',
          doneWhen: '',
        },
        {
          n: 2,
          name: 'Protect & Showcase',
          dates: '19 Oct 2026',
          htpn: 'Workshop held: ~20 Innovathon participants.',
          kkm: 'Protect key innovations through MyIPO; enter Karnival Inovasi KKM for national exposure.',
          doneWhen: '',
        },
        {
          n: 3,
          name: 'Consolidate & Govern',
          dates: 'Nov 2026–Jun 2027',
          htpn: 'App registry with 3 risk tiers, build lifecycle, PDPA data governance with on-prem AI for sensitive data, impact baselines.',
          kkm: 'Tag every app by reach (facility, service, general).',
          doneWhen: 'every tool is registered, owned, and tagged by reach',
        },
        {
          n: 4,
          name: 'Integrate',
          dates: 'Jul 2027–Jun 2028',
          htpn: 'HTPN Command Centre.',
          kkm: 'Package general patient-journey apps as configurable templates other hospitals can deploy; service-specific apps offered through their national services.',
          doneWhen:
            'the Command Centre is used daily and flow beats baseline, and at least one general app runs at another KKM hospital',
        },
        {
          n: 5,
          name: 'Predict & Scale',
          dates: 'from Jul 2028',
          htpn: 'Forecasting, governed clinical AI.',
          kkm: 'A hub-and-spoke playbook for every hospital type, from 30-bed district to 1,000-bed state hospital.',
          doneWhen: 'other KKM sites adopt it',
        },
      ],
      milestone: {
        underway: 'Already under way',
        title: 'MyIPO & Innovation Workshop',
        where: '19 October 2026 · WCC, HTPN Kajang',
        attendance: '~20 Innovathon participants',
        speakers: [
          {
            name: 'Ts. Mohd Azirudin bin Sahhudin',
            role: 'Principal Lecturer, Politeknik Port Dickson',
          },
          {
            name: 'Puan Norshariza binti Jamhuri',
            role: 'Oncology Dietetics Specialist, Hospital Kuala Lumpur',
          },
        ],
        line: 'Protecting our innovations as IP, and preparing entries for Karnival Inovasi KKM.',
        stamp: 'Follow-up done',
      },
      enablers: [
        'people',
        'process',
        'technology',
        'data',
        'governance',
        'funding and partnerships',
      ],
    },
    cues:
      "Phase 1 in full, from sheets 3 to 8. Started April 2025, fourteen months before the Cabinet directive of 5 June 2026. Leaders learned first (Monash, EDLP with MIT Sloan and ASB, LSE); our own syllabus, so everyone leaves having built something; quick wins shipped in weeks; a national Innovathon to reward the builders. 1,300+ staff trained, 50+ in-house apps in active use, 35+ workshops (15 by external invitation), RM0 software licensing. Innovathon 2026, 21 July: 200 delegates, 28 finalists, 9 winners, 13 external judges, covered by BERNAMA. Done when. Phase 3: every tool is registered, owned, and tagged by reach. Phase 4: the Command Centre is used daily and flow beats baseline, and at least one general app runs at another KKM hospital. Phase 5: other KKM sites adopt it.",
    notes: `So the roadmap runs on two tracks. One is HTPN as the lighthouse; the other is KKM, scaling what travels. Phase one is everything you've just seen: we started before the mandate, trained thirteen hundred staff, built fifty apps, and other hospitals now run our model. Phase two has already started. On the nineteenth of October, twenty of our Innovathon builders learned how to protect their work as intellectual property and prepare for the KKM Innovation Carnival. Phase three governs what we've built, and tags every app by how far it can travel. Phase four builds our Command Centre and, in parallel, packages patient-journey apps for other hospitals. Phase five is a playbook for every hospital type in the Ministry.`,
  },

  {
    id: 'phase-registry',
    sheet: 'S-13',
    title: 'Phase 3: the registry',
    steps: 2,
    moment: 0,
    seconds: 58,
    content: {
      heading: 'A registry with governance in proportion to risk',
      kicker: 'Phase 3 · Consolidate and Govern · Nov 2026 – Jun 2027',
      note: 'All 50 apps registered · tiers proposed, for each owner to confirm',
      tiers: [
        {
          name: 'Experimental',
          body: 'Learning and testing with dummy or de-identified data. Built freely.',
        },
        {
          name: 'Departmental',
          body: 'Routine use in one unit. Needs a named owner, documentation and a backup maintainer.',
        },
        {
          name: 'Hospital-critical',
          body: 'Cross-department or patient safety. Full governance, security review and impact measures.',
        },
      ],
      footer: 'Experiments stay easy. Critical tools meet a full standard.',
    },
    notes: `Phase three turns grassroots tools into a portfolio the hospital can rely on. Every tool is registered and placed in one of three tiers. Experiments stay easy: dummy data, build freely. A tool used routinely in one unit needs a named owner, documentation and a backup. And anything hospital-critical, crossing departments or touching patient safety, gets full governance, a security review and impact measures. Governance in proportion to risk.`,
  },

  {
    id: 'phase-foundations',
    sheet: 'S-14',
    title: 'Phase 3: the foundations',
    steps: 2,
    moment: 0,
    seconds: 55,
    content: {
      heading: 'Four foundations under everything we build',
      piles: [
        {
          name: 'Build lifecycle',
          body: 'Version control, demo vs production, handover notes.',
        },
        {
          name: 'Data governance',
          body: 'PDPA data classes; on-premises AI for sensitive data.',
        },
        {
          name: 'Registration',
          body: 'RKB, MyIPO, and a standing link with JP ICT.',
          tick: 'MyIPO workshop held 19 Oct 2026',
        },
        {
          name: 'Impact baselines',
          body: 'Our 20-week roster study as the template.',
        },
      ],
      doneWhen:
        'Done when: every tool is registered, and every hospital-critical tool has an owner, a backup and a baseline.',
    },
    notes: `Underneath the registry sit four foundations nobody will see, and everything rests on them. A standard build lifecycle, so a tool survives its builder. Data governance under the PDPA, with an on-premises route for sensitive AI work. Formal registration and a standing partnership with our IT colleagues at JP ICT, and we've already started on intellectual property. And a standard way to measure impact, based on our own twenty-week roster study.`,
  },

  {
    id: 'command-centre',
    sheet: 'S-15',
    title: 'Command Centre',
    steps: 2,
    moment: 0,
    seconds: 64,
    content: {
      hub: {
        name: 'HTPN Command Centre',
        strapline: 'one real-time view of patient flow',
      },
      streams: [
        { name: 'Beds', source: 'Bed Watcher' },
        { name: 'Emergency department', source: 'ED dashboard' },
        { name: 'Theatres', source: 'OT scheduling' },
        { name: 'Transport', source: 'transfer requests' },
        { name: 'Discharge & step-down', source: 'SSU, Project BRIDGE' },
        { name: 'Staffing', source: 'roster' },
      ],
      alert: 'Automated surge alerts — our own dengue Yellow and Orange thresholds',
      evidence: [
        'Flow work at PDL and Ward 72 already cut boarding time 13.3%.',
        'The 2026 dengue surge ran on hand-gathered bed data.',
      ],
      footer:
        'Reads from existing tools · read-only HIS feeds · audit-logged access',
    },
    notes: `This is where we're going. The HTPN Command Centre. Six data streams we already own — beds, the emergency department, theatres, transport, discharge and staffing — into one real-time view of patient flow, with automatic surge alerts built on our own dengue thresholds. Why? Because focused flow work already cut boarding time by thirteen point three percent. And during this year's dengue surge, every decision ran on bed data gathered by hand. Never again.`,
  },

  {
    id: 'command-centre-build',
    sheet: 'S-16',
    title: 'Command Centre: how we build it',
    steps: 2,
    moment: 0,
    seconds: 57,
    content: {
      heading: 'Small first, governed from day one',
      kicker: 'Phase 4 · Integrate · Jul 2027 – Jun 2028',
      range: { from: 'Jul 2027', to: 'Jun 2028' },
      milestones: [
        'Minimum viable view: beds and ED flow first',
        'Automated surge alerts live before the 2027–2028 dengue season',
      ],
      rules: [
        'Reads from existing tools; read-only HIS feeds where agreed.',
        'Aggregate views for managers; audit-logged access to identifiable data.',
        'Alerts use our own dengue Yellow and Orange thresholds.',
        'An architecture review to choose an approved data layer as spreadsheets hit their limits.',
      ],
      doneWhen:
        'Done when: used in daily bed meetings, alerts are automatic, and boarding time and ED stay beat baseline.',
    },
    notes: `We won't build it all at once. A minimum viable view of beds and emergency department flow comes first, with surge alerts live before the next dengue season. It reads from the tools we already have, takes read-only feeds from the hospital information system where agreed, and logs every access to identifiable data. And because spreadsheets will hit their limits, Phase four includes an architecture review to choose a proper data layer. It's done when it's used every morning in the bed meeting, and the numbers beat baseline.`,
  },

  {
    id: 'predict-and-scale',
    sheet: 'S-17',
    title: 'Predict and scale',
    steps: 1,
    moment: 0,
    seconds: 44,
    content: {
      headline: { from: 'From seeing now', to: 'to anticipating next' },
      items: [
        'admission and bed-demand forecasting',
        'governed clinical AI with clinician sign-off (document checking, ICD-11 coding)',
        'innovation pipeline (facial PPG triage, specimen robots and drones, prison virtual clinic)',
        'a hub-and-spoke playbook for KKM',
      ],
    },
    notes: `With a year of clean, integrated data, we move from seeing now to anticipating next: forecasting admissions, putting clinical AI into production with a clinician always signing off, and packaging all of it as a playbook for every Ministry hospital.`,
  },

  {
    id: 'measuring-success',
    sheet: 'S-18',
    title: 'Measuring success',
    steps: 1,
    moment: 0,
    seconds: 43,
    content: {
      heading: "How we'll know it worked",
      columns: ['Phase', 'Indicators'],
      rows: [
        {
          n: 1,
          name: 'Ignite',
          achieved: true,
          indicators:
            '1,300+ trained; 50+ apps in use; national Innovathon; adoption by partner sites.',
        },
        {
          n: 2,
          name: 'Protect & Showcase',
          indicators:
            'MyIPO workshop held; key innovations protected through MyIPO; entries to Karnival Inovasi KKM.',
        },
        {
          n: 3,
          name: 'Consolidate & Govern',
          indicators:
            'All tools registered and tiered; all critical tools with owner, backup and baseline; governance endorsed.',
        },
        {
          n: 4,
          name: 'Integrate',
          indicators:
            'Command Centre in daily bed meetings; automated alerts live; boarding time, BOR and ED stay vs baseline.',
        },
        {
          n: 5,
          name: 'Predict & Scale',
          indicators:
            'Forecast accuracy; clinical AI in production with sign-off; KKM sites adopting the playbook.',
        },
      ],
      note: "Operational targets are set from Phase 3 baselines, grounded in HTPN's own data. Programme health is tracked too: active builders, tools with a backup maintainer, staff satisfaction.",
    },
    notes: `Every phase has indicators. You'll notice I haven't put a target on boarding time or length of stay. That's deliberate. Those targets will be set from our Phase three baselines, from our own data, not invented for a slide. And we track the health of the programme itself: active builders, tools with a backup, and how our staff feel. Because the biggest risk to this roadmap isn't technical.`,
  },

  {
    id: 'risks',
    sheet: 'S-19',
    title: 'Risks',
    steps: 2,
    moment: 0,
    seconds: 66,
    content: {
      stamp: 'The biggest risk is already here: key people.',
      columns: ['Risk', 'Mitigation'],
      first: {
        severity: 'High',
        risk: 'key-person dependency',
        mitigation:
          'protected time or formal posts; departmental champions; a backup maintainer for every tool.',
      },
      rest: [
        {
          risk: 'Seen as shadow IT',
          mitigation:
            'early partnership with the IT unit and JP ICT; a joint digital governance committee.',
        },
        {
          risk: 'Data protection breach',
          mitigation:
            'tiered data classes; de-identified by default; audit logs; human review of AI.',
        },
        {
          risk: 'Spreadsheets hit their limits',
          mitigation:
            'architecture review in Phase 4 to choose an approved data layer.',
        },
        {
          risk: 'Resistance to HIS integration',
          mitigation:
            'start with read-only feeds; prove value with our own data first.',
        },
        {
          risk: 'Builder burnout, lost momentum',
          mitigation:
            'keep the Innovathon; balance governance with new wins; proportionate rules.',
        },
      ],
    },
    notes: `I want to be candid. The biggest risk isn't in the future. It's here now. This whole office runs on a handful of people doing it on top of clinical and management work. So protected time, formal posts and champions in every department are not optional. The other risks: being seen as shadow IT, data protection, platform limits, resistance to integration, and burnout. None of them is a reason to slow down. Each is a reason to make the next phase about structure.`,
  },

  {
    id: 'lesson-and-close',
    sheet: 'S-20',
    title: 'Lesson & close',
    steps: 3,
    moment: 1,
    seconds: 61,
    content: {
      before: 'Phase 1 was won through culture.',
      strike: 'culture',
      after: 'Phases 2 to 5 must be won through architecture.',
      lines: [
        'Add structure, keep the spirit',
        'Make IT a partner',
        'Turn goodwill into roles',
      ],
      closing: ['Built from within.', 'Shared with all of KKM.'],
      thanks: 'Thank you.',
      codes: [
        { label: 'Showcase', url: 'https://htpn-showcase-v2.vercel.app/' },
        {
          label: 'Innovathon 2026',
          url: 'https://udppkhtpn-hue.github.io/innovathon2026/',
        },
      ],
    },
    notes: `Here's the lesson for me as a leader. Phase one was won through culture: energy, example, recognition. The next phases must be won through architecture: structure, governance, roles. You have built platforms at a scale we can only imagine, and that's exactly the conversation I'd love to have with you after this. We started before the policy required it. Now we'll turn that head start into an intelligent hospital, built from within, and shared with all of KKM. Thank you.`,
  },
]

// ─── Oxford: Akal Budi AI Conference ────────────────────────────────────────
//
// The EDLP talk with the sheets added from the "Akal Budi AI Conference
// Oxford" Google Slides. Every figure below is quoted from that deck, or from
// the EDLP source where a station reuses one (Innovathon counters, MyIPO).

const JOURNEY: Scene = {
  id: 'journey',
  sheet: 'S-02',
  title: 'The journey at a glance',
  steps: 15,
  moment: 1,
  seconds: 180,
  script: null,
  content: {
    kicker: 'Oct 2024 – Nov 2026',
    heading: 'The journey at a glance',
    chapters: ['Keep the hospital running', 'Build the capability', 'Spread, and the mandate', 'Reward the builders', 'Protect and scale'],
    close: { heading: 'The road so far' },
    events: [
      {
        on: '2024-10-01',
        chapter: 0,
        when: 'October',
        year: '2024',
        title: 'A fully manual hospital',
        body: 'From a fully manual hospital to a limited interim budget for the Hospital Information System (HIS).',
        chart: {
          kind: 'path',
          nodes: ['Fully manual', 'Limited interim HIS budget', 'In-house Code White IT & BCMS contingency plan'],
        },
        image: { photo: 'files', suggest: 'Paper case files at HTPN Kajang.' },
      },
      {
        on: '2025-02-01',
        chapter: 0,
        when: 'February',
        year: '2025',
        title: 'Bring Your Own Device',
        body: 'Staff use their own devices, with intranet‑only access.',
        chart: {
          kind: 'ring',
          value: 643,
          of: 1406,
          label: 'clinical staff using their own device',
          ofLabel: 'of 1,406',
        },
        image: { photo: 'byod', suggest: 'A nurse at the bedside, using her own phone.' },
      },
      {
        on: '2025-04-01',
        chapter: 1,
        when: 'April',
        year: '2025',
        title: 'Healthcare Intelligence Office established',
        body: 'A dedicated in-house team, set up to drive staff productivity.',
        image: { photo: 'hio', suggest: 'A group photograph at Hospital Kajang.' },
      },
      {
        on: '2025-04-15',
        chapter: 1,
        when: 'Apr – Aug',
        year: '2025',
        title: 'Our own AI workshop syllabus',
        body: 'Written in-house, then taught in-house.',
        chart: {
          kind: 'counts',
          items: [
            { value: 10, label: 'internal AI workshops', tone: 'signal' },
            { value: 20, label: 'quick-win projects', tone: 'signal' },
            { value: 200, suffix: '+', label: 'hospital staff trained', tone: 'signal' },
          ],
        },
        image: { photo: 'syllabus', suggest: 'An early internal workshop.' },
      },
      {
        on: '2025-09-01',
        chapter: 2,
        when: 'Sep 2025 – Jun',
        year: '2026',
        title: 'Invited by other centres',
        body: 'External invitations to run our AI workshops.',
        chart: {
          kind: 'counts',
          items: [
            { value: 32, label: 'internal and external AI workshops', tone: 'signal' },
            { value: 1285, label: 'staff trained nationwide', tone: 'signal' },
            { value: 30, suffix: '+', label: 'quick-win projects', tone: 'signal' },
          ],
        },
        image: { photo: 'sessions', suggest: 'An invited session, Putrajaya.' },
      },
      {
        on: '2026-06-05',
        chapter: 2,
        when: '5 June',
        year: '2026',
        title: 'PM directs all government digital services in-house',
        body: 'Fourteen months after HTPN began building in-house.',
        chart: {
          kind: 'tags',
          items: ['data sovereignty', 'access to source code', 'civil service talent'],
        },
        image: { photo: 'news', suggest: 'The Star, 5 June 2026.' },
      },
      {
        on: '2026-06-25',
        chapter: 3,
        when: '25–26 June',
        year: '2026',
        title: 'HTPN Pre-Innovathon Workshop',
        body: 'Teams shape their entries with external advisors.',
        image: { photo: 'preworkshop', suggest: 'Teams at the Pre-Innovathon Workshop.' },
      },
      {
        on: '2026-07-17',
        chapter: 3,
        when: '17 July',
        year: '2026',
        title: 'Judges’ round table',
        body: 'Project pre-assessment, before the day.',
        image: { photo: 'judges', suggest: 'The judges’ round table, 17 July 2026.' },
      },
      {
        on: '2026-07-21',
        chapter: 3,
        when: '21 July',
        year: '2026',
        title: 'Reward culture: the Innovathon',
        body: 'MPC & HTPN Productivity Intelligence Innovathon.',
        chart: {
          kind: 'counts',
          items: [
            { value: 200, label: 'delegates', tone: 'signal' },
            { value: 28, label: 'finalists', tone: 'signal' },
            { value: 9, label: 'winners', tone: 'signal' },
            { value: 13, label: 'external judges', tone: 'signal' },
          ],
        },
        image: { photo: 'innovathon', suggest: 'The Innovathon hall, 21 July 2026.' },
      },
      {
        on: '2026-10-01',
        chapter: 4,
        when: 'October',
        year: '2026',
        title: 'Deep Learning Lab launched',
        body: 'Wound Vision: computer vision for wound care.',
        chart: {
          kind: 'list',
          items: [
            { name: 'Diabetic foot ulcer', with: 'with Prof Sanjay Kinra & Prof Poppy Mallinson, LSHTM' },
            { name: 'Pressure injury', with: 'collaboration grant with Dr Hakiim (UPM), Prof Shukor (UiTM) & Dr Ishak (RayaTech Sdn Bhd)' },
          ],
        },
        image: { photo: 'woundVision', suggest: 'The Wound Vision screen, diabetic foot ulcer arm.' },
      },
      {
        on: '2026-10-19',
        chapter: 4,
        when: '19–20 October',
        year: '2026',
        title: 'MyIPO Workshop',
        body: 'Protecting our innovations as intellectual property.',
        chart: {
          kind: 'counts',
          items: [{ value: 20, prefix: '~', label: 'Innovathon participants', tone: 'signal' }],
        },
        image: { photo: 'myipo', suggest: 'KIK & MyIPO workshop, 19–20 October 2026.' },
      },
      {
        on: '2026-11-01',
        chapter: 4,
        when: 'Apr 2025 – Nov',
        year: '2026',
        title: 'Insourcing AI skills, nationwide',
        body: 'Every workshop transfers the capability. It stays inside KKM after we leave.',
        chart: {
          kind: 'counts',
          items: [
            { value: 40, suffix: '+', label: 'AI workshops', tone: 'signal' },
            { value: 1300, suffix: '+', label: 'MOH staff trained nationwide', tone: 'signal' },
            { value: 50, suffix: '+', label: 'quick-win projects', tone: 'signal' },
          ],
        },
        image: { photo: 'nationwide', suggest: 'Workshop participants, group photograph.' },
      },
    ],
  },
  notes: `First press: the building. Second: the road draws itself across it, chapter by chapter. Then one press per moment. October 2024: a fully manual hospital, a limited interim HIS budget, and our own Code White IT and BCMS contingency plan. February 2025: Bring Your Own Device, intranet only; 643 of 1,406 clinical staff now use their own device. April 2025: the Healthcare Intelligence Office. April to August 2025: our own syllabus; 10 internal workshops, 20 quick wins, over 200 staff. September 2025 to June 2026: other centres invite us; 32 workshops, 1,285 staff, over 30 quick wins. 5 June 2026: the Prime Minister directs all government digital services in-house, fourteen months after we started. June and July: the Pre-Innovathon Workshop with external advisors, the judges' round table, then the Innovathon on 21 July. October 2026: the Deep Learning Lab, and the MyIPO workshop on 19 and 20 October. In all: more than 40 workshops, more than 1,300 MOH staff, more than 50 quick-win projects.`,
}

const BYOD: Scene = {
  id: 'byod',
  sheet: 'S-00',
  title: 'Bring Your Own Device',
  steps: 2,
  moment: 0,
  seconds: 50,
  script: null,
  content: {
    kicker: 'February 2025 · keep the hospital running',
    heading: 'Bring Your Own Device',
    definition: 'Staff use their own devices, with intranet‑only access.',
    users: 643,
    total: 1406,
    usersLabel: 'clinical staff using their own device',
    rolesHeading: 'Who the 1,406 clinical staff are',
    roles: [
      { role: 'Nursing', n: 545 },
      { role: 'Medical Officer (permanent)', n: 332 },
      { role: 'Medical Assistant', n: 176 },
      { role: 'House Officer', n: 126 },
      { role: 'Specialist', n: 113 },
      { role: 'Jururawat Masyarakat', n: 82 },
      { role: 'Medical Officer (contract)', n: 32 },
    ],
  },
  notes: `With no hospital information system and only a limited interim budget, we started with the devices already in our staff's pockets. In February 2025 we launched Bring Your Own Device: staff use their own phones and laptops, with access to the intranet only. Today 643 of our 1,406 clinical staff do, about forty-five percent. That denominator is everyone: nurses, medical officers, medical assistants, house officers, specialists and community nurses.`,
}

const DBS: Scene = {
  id: 'dbs',
  sheet: 'S-00',
  title: 'DBS Singapore as role model',
  steps: 2,
  moment: 0,
  seconds: 55,
  script: null,
  content: {
    kicker: 'Our benchmark',
    heading: 'DBS Singapore as role model',
    flip: {
      from: '85% outsourced',
      to: '85% insourced',
      caption: 'Tech talent and infrastructure, brought in-house.',
    },
    how: [
      'Creating a tech DNA and capabilities',
      'Upskilling and reskilling employees to be future-ready',
      'Quick-win projects',
    ],
    algorithms: { value: 100, suffix: '+', label: 'AI and ML algorithms created by 2023', tone: 'signal' },
    experience: 'Customer experience improved through AI.',
    income: {
      caption: 'Total income, more than tripled',
      bars: [
        { year: '2009', value: 0.66, label: 'S$0.66bn' },
        { year: '2022', value: 2.24, label: 'S$2.24bn' },
      ],
    },
    closer: 'The same moves, inside a public hospital.',
  },
  notes: `Our benchmark is DBS in Singapore. DBS switched from eighty-five percent outsourcing of its tech talent and infrastructure to eighty-five percent insourcing. It did it by building a tech DNA, upskilling and reskilling its own people, and starting with quick wins. By 2023 it had created more than a hundred AI and machine-learning algorithms, and used them to improve customer experience. Its total income more than tripled, from 0.66 billion Singapore dollars in 2009 to 2.24 billion in 2022. We are making the same moves, inside a public hospital.`,
}

const WORKSHOP_REACH: Scene = {
  id: 'workshop-reach',
  sheet: 'S-00',
  title: 'Workshop reach',
  steps: 2,
  moment: 0,
  seconds: 60,
  script: null,
  content: {
    kicker: 'April 2025 – November 2026',
    heading: 'Insourcing AI skills nationwide',
    total: 40,
    internal: { n: 17, label: 'internal HTPN workshops' },
    external: { n: 23, label: 'invited external workshops' },
    trained: { value: 1300, prefix: '>', label: 'participants trained', tone: 'signal' },
    sitesHeading: 'External invitations: the model is spreading',
    groups: [
      {
        name: 'National services',
        sites: [
          'Internal Medicine Service (National)',
          'National O&G Service (National)',
          'Family Medicine Specialist Service (National & Sarawak)',
        ],
      },
      {
        name: 'Hospitals',
        sites: [
          'Hospital Pulau Pinang',
          'Hospital Kepala Batas (Seberang Perai Cluster)',
          'Hospital Sultanah Aminah',
          'Hospital Cyberjaya',
          'Hospital Port Dickson',
          'Hospital Raja Perempuan Zainab II',
        ],
      },
      {
        name: 'States and clusters',
        sites: ['JKN Sarawak', 'JKN Selangor', 'KPAS, JKNS', 'OMFS Cluster KKV4', 'Paediatric Dental KKV4'],
      },
      {
        name: 'Community',
        sites: ['St John Ambulance (WPKL)', 'Puspanita, HKL'],
      },
    ],
    closer: 'Every workshop insources skills and transfers technology: the capability stays inside KKM after we leave.',
  },
  notes: `From April 2025 to November 2026 we ran forty workshops. Seventeen were internal, here at HTPN. Twenty-three were by invitation: the national internal medicine, O&G and family medicine services; hospitals from Penang to Johor to Kelantan; the state health departments in Sarawak and Selangor; even St John Ambulance and Puspanita. More than thirteen hundred people trained. And every workshop transfers the skill, so the capability stays inside the Ministry after we leave.`,
}

const DEEP_LEARNING_LAB: Scene = {
  id: 'deep-learning-lab',
  sheet: 'S-00',
  title: 'Deep Learning Lab',
  steps: 2,
  moment: 0,
  seconds: 60,
  script: null,
  content: {
    kicker: 'Launched October 2026',
    heading: 'Wound Vision',
    lead: 'Computer vision for wound care, built in-house: catch a wound earlier, and grade it the same way every time.',
    arms: [
      {
        name: 'Diabetic foot ulcer',
        partners: 'with Prof Sanjay Kinra & Prof Poppy Mallinson, LSHTM',
        shot: 'dfu',
        qr: 'dfu',
        url: 'htpn-clinical-checker.vercel.app/dfu',
      },
      {
        name: 'Pressure injury',
        partners: 'collaboration grant with Dr Hakiim (UPM), Prof Shukor (UiTM) & Dr Ishak (RayaTech Sdn Bhd)',
        shot: 'dfu-pi',
        qr: 'dfuPi',
        url: 'htpn-clinical-checker.vercel.app/dfu/?arm=pi',
      },
    ],
    safeguardsHeading: 'Safeguards before wider adoption',
    safeguards: [
      'Runs on the device',
      'No identifiable photographs',
      'Supports the clinician, never replaces them',
      'Under evaluation until validated',
    ],
  },
  notes: `In October 2026 we launched a Deep Learning Lab. Its first product is Wound Vision: computer vision that helps catch a wound earlier and grade it consistently. There are two arms. Diabetic foot ulcer, with Professor Sanjay Kinra and Professor Poppy Mallinson at the London School of Hygiene and Tropical Medicine. And pressure injury, under a collaboration grant with UPM, UiTM and RayaTech. The safeguards come first: it runs on the device, no identifiable photographs, it supports the clinician and never replaces them, and it stays under evaluation until the validation is done.`,
}

// ─── Hospital Rehabilitasi Cheras visit: introducing the hospital ───────────

const WHO_WE_ARE: Scene = {
  id: 'who-we-are',
  sheet: 'S-00',
  title: 'Who we are',
  steps: 2,
  moment: 0,
  seconds: 30,
  script: null,
  content: {
    kicker: 'Renamed by HRH the Sultan of Selangor · 13 February 2025',
    from: 'Hospital Kajang',
    to: 'Hospital Tengku Permaisuri Norashikin',
    servicesHeading: 'Clinical services added',
    services: ['Paediatric surgery', 'Respiratory medicine', 'Speech therapy'],
  },
  notes: `First, a short introduction to our hospital. Many of you will know us as Hospital Kajang. Today we are Hospital Tengku Permaisuri Norashikin, or HTPN. His Royal Highness the Sultan of Selangor gave us the new name on 13 February 2025. The name is new, and so are some of the services behind it: paediatric surgery, respiratory medicine and speech therapy.`,
}

const AT_A_GLANCE: Scene = {
  id: 'at-a-glance',
  sheet: 'S-00',
  title: 'The hospital at a glance',
  steps: 1,
  moment: 0,
  seconds: 45,
  script: null,
  content: {
    kicker: 'HTPN in four numbers',
    items: [
      { text: '1889', label: 'the year we were founded, on 16 hectares' },
      { figure: { value: 658, tone: 'signal' }, label: 'official beds' },
      {
        figure: { value: 1406, tone: 'signal' },
        label: 'clinical staff, 113 of them specialists',
      },
      {
        figure: { value: 500, suffix: '+', tone: 'signal' },
        label: 'births a month in the new Women & Children Centre',
      },
    ],
  },
  notes: `Our hospital in four numbers. We were founded in 1889, and we stand on sixteen hectares. We have 658 official beds. We have 1,406 clinical staff, and 113 of them are specialists. And in the new Women and Child Centre, more than five hundred babies are born every month.`,
}

const BED_WAITING: Scene = {
  id: 'bed-waiting',
  sheet: 'S-00',
  title: 'The pressure we face',
  steps: 2,
  moment: 0,
  seconds: 40,
  script: null,
  content: {
    kicker: 'Average bed waiting time, minutes',
    heading: 'How long a patient waits for a bed',
    bars: [
      { when: '2024', minutes: 473, label: '473' },
      { when: '2025', minutes: 805, label: '805' },
      { when: 'Jan–Jun 2026', minutes: 505.68, label: '505.68' },
    ],
    target: { minutes: 480, label: 'Target ≤ 480' },
    change: { value: '−37%', label: 'from 2025 to the first half of 2026' },
    still: 'Better, and still above the target.',
    closer: 'This is the pressure our digital work has to answer.',
  },
  notes: `This is the pressure we live with. In 2024 a patient waited 473 minutes on average for a bed, just inside the target of 480. In 2025 that rose to 805 minutes. In the first half of this year it came down to about 506: better, but still above the target. This is the pressure our digital work has to answer.`,
}

const PROFILE: ProfileScene[] = [
  {
    id: 'history',
    sheet: 'S-00',
    title: 'Our history',
    steps: 1,
    moment: 0,
    seconds: 60,
    script: null,
    content: {
      kicker: '1889 – today',
      heading: 'From wooden wards to a new tower',
      body: {
        kind: 'photos',
        items: [
          { photo: 'hosp-1890', when: '1890', caption: 'The first hospital buildings' },
          { photo: 'hosp-1984', when: '1984', caption: 'Hospital Daerah Kajang' },
          { photo: 'hosp-kajang', when: 'Before 2025', caption: 'Hospital Kajang' },
          {
            photo: 'hosp-htpn',
            when: '2025',
            caption: 'Hospital Tengku Permaisuri Norashikin',
          },
        ],
      },
    },
    notes: `We were founded in 1889. These are our wooden buildings in 1890. By 1984 we were the Kajang District Hospital. Then came the Hospital Kajang many of you remember, and today, HTPN with its new Women and Children Centre.`,
  },
  {
    id: 'vision-mission',
    sheet: 'S-00',
    title: 'Vision and mission',
    steps: 1,
    moment: 0,
    seconds: 40,
    script: null,
    content: {
      kicker: 'What we stand for',
      heading: 'Quality health care for all',
      body: {
        kind: 'cards',
        columns: 2,
        items: [
          { big: 'Vision', title: 'To make HTPN a centre of excellence for holistic care.' },
          {
            big: 'Mission',
            title: 'To provide efficient, quality services through a caring culture, professionalism and teamwork, in a safe environment.',
          },
        ],
      },
    },
    notes: `Our vision is to be a centre of excellence for holistic care. Our mission is efficient, quality service, delivered with a caring culture, professionalism and teamwork, in a safe environment.`,
  },
  {
    id: 'objectives',
    sheet: 'S-00',
    title: 'Objectives and quality policy',
    steps: 1,
    moment: 0,
    seconds: 45,
    script: null,
    content: {
      kicker: 'How we hold ourselves to it',
      heading: 'Five objectives, four commitments',
      body: {
        kind: 'lists',
        lists: [
          {
            head: 'Objectives',
            items: [
              'Professional care that meets patients’ needs',
              'Services in line with current standards',
              'Skills built through continuous training',
              'Delivery strengthened by continuous monitoring',
              'A comfortable, safe place for patients and staff',
            ],
          },
          {
            head: 'Quality policy',
            items: [
              'Efficient, quality and safe care',
              'High professionalism, clear communication, teamwork',
              'Meeting patients’ needs within our current means',
              'Continuous improvement of our quality system',
            ],
          },
        ],
      },
    },
    notes: `We have five objectives and four quality commitments. The thread through all of them is continuous training, continuous monitoring and continuous improvement. Keep that in mind, because it is exactly what our digital work is built on.`,
  },
  {
    id: 'leadership',
    sheet: 'S-00',
    title: 'Our leadership',
    steps: 1,
    moment: 0,
    seconds: 40,
    script: null,
    content: {
      kicker: 'Top management',
      heading: 'Who leads the hospital',
      body: {
        kind: 'cards',
        columns: 2,
        items: [
          {
            title: 'Dr Hj Muhd Siv Azhar Merican bin Abdullah',
            sub: 'Hospital Director · since March 2023',
          },
          {
            title: 'Dr Ferwahn Fairis bin Ab Karim',
            sub: 'Deputy Director (Medical) I · since December 2026',
          },
          {
            title: 'Dr Naim bin Abdul Malek',
            sub: 'Deputy Director (Medical) II · since December 2026',
          },
          {
            title: 'Pn Uma a/p Annamalai',
            sub: 'Deputy Director (Management) · since July 2025',
          },
        ],
      },
    },
    notes: `Our hospital is led by our Director, Dr Siv Azhar, supported by three deputies: two medical, and one for management.`,
  },
  {
    id: 'bed-growth',
    sheet: 'S-00',
    title: 'How we have grown',
    steps: 1,
    moment: 0,
    seconds: 50,
    script: null,
    content: {
      kicker: 'Official beds',
      heading: 'From 250 beds to 658',
      body: {
        kind: 'bars',
        bars: [
          { when: '1970s', value: 250, label: '250' },
          { when: '2019', value: 326, label: '326' },
          { when: '2021', value: 346, label: '346' },
          { when: '2024', value: 386, label: '386' },
          { when: '2026', value: 658, label: '658' },
        ],
        points: [
          { big: '+272', text: 'beds with the Women & Children Centre' },
          { big: '14', text: 'labour rooms and 6 operating theatres in the new centre' },
        ],
      },
    },
    notes: `In the 1970s we had 250 beds. By 2024 we had 386. Then the Women and Children Centre added 272 more, to reach 658, with fourteen labour rooms and six operating theatres. That is a seventy percent jump in two years.`,
  },
  {
    id: 'services',
    sheet: 'S-00',
    title: 'What we offer',
    steps: 1,
    moment: 0,
    seconds: 55,
    script: null,
    content: {
      kicker: 'Scope of services',
      heading: '21 specialties under one roof',
      body: {
        kind: 'lists',
        lists: [
          {
            head: 'Specialties',
            columns: 2,
            items: [
              'General medicine',
              'Respiratory medicine',
              'General surgery',
              'Paediatric surgery',
              'Emergency & trauma',
              'Orthopaedics',
              'Paediatric orthopaedics',
              'Obstetrics & gynaecology',
              'Anaesthesia',
              'Paediatrics',
              'Pathology',
              'Radiology',
              'Psychiatry',
              'Forensics',
              'Nephrology',
              'Endocrinology',
              'Infectious disease',
              'Rehabilitation medicine',
              'Oral & maxillofacial surgery',
              'Paediatric dentistry',
              'Special care dentistry',
            ],
          },
          {
            head: 'Through our cluster',
            items: [
              'Dermatology',
              'Urology',
              'Ophthalmology',
              'Otorhinolaryngology',
              'Plastic surgery',
            ],
          },
          {
            head: 'Therapy and support',
            items: [
              'Physiotherapy',
              'Occupational therapy',
              'Speech therapy',
              'Psychology',
              'Counselling',
              'Medical social work',
              'Dietetics',
              'Pharmacy',
            ],
          },
        ],
      },
    },
    notes: `We run twenty-one specialties ourselves, and that includes rehabilitation medicine, which matters to today's conversation. Dermatology, urology, eye, ENT and plastic surgery come to us through our cluster hospitals. And behind them is a full therapy team: physiotherapy, occupational therapy, speech therapy, psychology and more.`,
  },
  {
    id: 'facilities',
    sheet: 'S-00',
    title: 'Our facilities',
    steps: 1,
    moment: 0,
    seconds: 45,
    script: null,
    content: {
      kicker: 'Main building and Women & Children Centre',
      heading: 'What we work with',
      body: {
        kind: 'cards',
        columns: 4,
        items: [
          { big: '10', title: 'operating theatres', sub: '4 main · 6 WCC' },
          { big: '14', title: 'labour rooms', sub: 'all in WCC' },
          { big: '28', title: 'day-care places', sub: '12 main · 16 WCC' },
          { big: '25', title: 'haemodialysis machines' },
          { big: '2', title: 'CT scanners', sub: '1 main · 1 WCC' },
          { big: '1', title: 'mammogram', sub: 'main building' },
          { big: '11', title: 'ambulances' },
        ],
      },
    },
    notes: `Across the two buildings we have ten operating theatres, fourteen labour rooms, twenty-eight day-care places, twenty-five haemodialysis machines, two CT scanners, one mammogram and eleven ambulances.`,
  },
  {
    id: 'cluster',
    sheet: 'S-00',
    title: 'Klang Valley Cluster 4',
    steps: 1,
    moment: 0,
    seconds: 45,
    script: null,
    content: {
      kicker: 'Established 2023 · led by Hospital Sultan Idris Shah',
      heading: 'Five hospitals, shared resources',
      body: {
        kind: 'photos',
        items: [
          { photo: 'kkv4-hsis', when: 'Lead', caption: 'Hospital Sultan Idris Shah' },
          { photo: 'kkv4-htpn', caption: 'HTPN, Kajang' },
          { photo: 'kkv4-cyberjaya', caption: 'Hospital Cyberjaya' },
          { photo: 'kkv4-ikn', caption: 'Institut Kanser Negara' },
          { photo: 'kkv4-putrajaya', caption: 'Hospital Putrajaya' },
        ],
      },
    },
    notes: `We don't work alone. Since 2023 we have been part of Klang Valley Cluster 4, led by Hospital Sultan Idris Shah, with Cyberjaya, the National Cancer Institute and Putrajaya. The purpose is simple: share resources and coordinate services around what patients need.`,
  },
  {
    id: 'outpatients',
    sheet: 'S-00',
    title: 'Outpatient demand',
    steps: 1,
    moment: 0,
    seconds: 50,
    script: null,
    content: {
      kicker: 'Outpatient attendances a year',
      heading: 'Up 54% in five years',
      body: {
        kind: 'bars',
        bars: [
          { when: '2021', value: 159395, label: '159,395' },
          { when: '2022', value: 201740, label: '201,740' },
          { when: '2023', value: 211074, label: '211,074' },
          { when: '2024', value: 216607, label: '216,607' },
          { when: '2025', value: 245722, label: '245,722' },
        ],
        points: [
          { big: '109,318', text: 'emergency & trauma visits in 2025, up from 68,524 in 2021' },
          { big: '20,693', text: 'psychiatry visits in 2025, up from 11,483 in 2021' },
        ],
      },
    },
    notes: `Demand keeps climbing. Outpatient attendances went from about 159,000 in 2021 to nearly 246,000 in 2025, up fifty-four percent. Emergency is the busiest, at more than 109,000. And psychiatry has almost doubled.`,
  },
  {
    id: 'inpatients',
    sheet: 'S-00',
    title: 'Inpatient demand',
    steps: 1,
    moment: 0,
    seconds: 55,
    script: null,
    content: {
      kicker: 'January – June, year on year',
      heading: 'More patients, fuller beds',
      body: {
        kind: 'compare',
        from: '2025',
        to: '2026',
        rows: [
          { name: 'Admissions', from: '17,377', to: '19,875', change: '+14%' },
          { name: 'Bed occupancy', from: '77.57%', to: '87.83%', change: '+10 points' },
          { name: 'Operations', from: '2,743', to: '3,699', change: '+35%' },
          { name: 'Births', from: '2,681', to: '3,117', change: '+16%' },
          { name: 'Average stay', from: '3.55 days', to: '3.61 days', change: 'steady' },
        ],
      },
    },
    notes: `Compare the first half of last year with the first half of this year. Admissions are up fourteen percent. Bed occupancy went from 78 to 88 percent. Operations are up thirty-five percent, and births sixteen percent. The average stay has held steady at 3.6 days, so we are treating more patients without keeping them longer.`,
  },
  {
    id: 'disciplines',
    sheet: 'S-00',
    title: 'Where the pressure sits',
    steps: 1,
    moment: 0,
    seconds: 45,
    script: null,
    content: {
      kicker: 'Admissions by discipline · January – June 2026',
      heading: 'Five disciplines carry most of the load',
      body: {
        kind: 'rows',
        rows: [
          { name: 'General medicine', value: 5386, label: '5,386', note: '90% occupied' },
          { name: 'Obstetrics', value: 3995, label: '3,995', note: '91% occupied' },
          { name: 'Paediatrics', value: 3409, label: '3,409', note: '99.9% occupied' },
          { name: 'Neonatology', value: 2411, label: '2,411', note: '97% occupied' },
          { name: 'General surgery', value: 1557, label: '1,557', note: '91% occupied' },
        ],
      },
    },
    notes: `This is where the pressure sits. General medicine admitted more than five thousand patients in six months. Obstetrics, paediatrics, neonatology and general surgery follow. Every one of them is at ninety percent occupancy or more, and paediatrics is effectively full.`,
  },
  {
    id: 'kpi',
    sheet: 'S-00',
    title: 'How we perform',
    steps: 1,
    moment: 0,
    seconds: 50,
    script: null,
    content: {
      kicker: 'Key performance indicators · January – June 2026',
      heading: '60 of 68 indicators achieved',
      body: {
        kind: 'cards',
        columns: 3,
        items: [
          { big: '43/47', title: 'Clinical service quality', sub: 'CLiSQI · 91.49%' },
          { big: '13/14', title: 'Hospital accountability', sub: 'HPIA · 92.86%' },
          { big: '4/7', title: 'State health director', sub: 'PKN / TPKN · 57.14%' },
        ],
      },
      footer: 'The shortfall that keeps recurring: bed waiting time.',
    },
    notes: `We measure ourselves on sixty-eight indicators, and we met sixty of them in the first half of this year. Clinical quality is at ninety-one percent. Where we fall short, one problem keeps appearing: how long a patient waits for a bed.`,
  },
  {
    id: 'certificates',
    sheet: 'S-00',
    title: 'Recognition',
    steps: 1,
    moment: 0,
    seconds: 40,
    script: null,
    content: {
      kicker: 'Certificates and programmes',
      heading: 'Standards we are certified against',
      body: {
        kind: 'cards',
        columns: 4,
        items: [
          { title: 'MS ISO 9001', sub: '2023 – 2026' },
          { title: 'HACCP / GMP / MeSTI', sub: '2024 – 2027' },
          { title: 'BeSS / Trust My Catering', sub: '2024 – 2027' },
          { title: 'Halal', sub: '2024 – 2026' },
          { title: 'Pain Free Hospital', sub: '2024 – 2028' },
          { title: 'Energy Management, 3 stars', sub: '2025 – 2027' },
          { title: 'Hospital Mesra Ibadah', sub: '2022 – 2025' },
          { title: 'Baby-Friendly Hospital', sub: '2026 – 2028' },
        ],
      },
    },
    notes: `These are the standards we have been certified against, from ISO quality management to food safety, pain-free care, energy management and baby-friendly status.`,
  },
  {
    id: 'upgrades',
    sheet: 'S-00',
    title: 'Upgrade works',
    steps: 1,
    moment: 0,
    seconds: 50,
    script: null,
    content: {
      kicker: 'Engineering projects 2026',
      heading: 'Renewing an old campus',
      body: {
        kind: 'lists',
        lists: [
          {
            head: '5 completed',
            items: [
              'Specialist Clinic 2',
              'Emergency & trauma roof',
              'Haematology laboratory',
              'Pharmacy enforcement store',
              'Staff quarters, phase 1',
            ],
          },
          {
            head: '3 under way',
            items: [
              'Air handling for the TPN room',
              'Staff quarters, phase 2',
              'Asbestos roof replacement',
            ],
          },
          {
            head: '3 to come',
            items: [
              'Wards 1, 2, 3, 4, 7 and 8: contract award',
              'Medical gas system: planning',
              'Fire safety system: planning',
            ],
          },
        ],
      },
    },
    notes: `While we build digitally, we are also renewing the physical campus. Five projects are completed, three are under way, one is at the contract stage, the refurbishment of six wards, and two more are being planned: medical gas and fire safety.`,
  },
  {
    id: 'paper-to-digital',
    sheet: 'S-00',
    title: 'From paper to digital',
    steps: 1,
    moment: 0,
    seconds: 45,
    script: null,
    content: {
      kicker: 'Women & Children Centre · from 2024',
      heading: 'SSPAI replaces the manual record',
      body: {
        kind: 'lists',
        lists: [
          {
            head: 'Paper records',
            items: ['Paper files', 'Hard to find', 'Slower to process', 'Need storage space'],
          },
          {
            head: 'SSPAI',
            items: [
              'Quick, easy access',
              'More accurate and secure',
              'Supports quality care',
              'More efficient management',
            ],
          },
        ],
      },
      footer: 'The rest of the hospital needed an answer too.',
    },
    notes: `One more change brings us to today's story. From 2024 the Women and Children Centre began using SSPAI, a patient information system, in place of the manual record. The rest of the hospital needed an answer too. That is where our digital journey begins.`,
  },
]

const profile = (id: ProfileId): Scene => PROFILE.find((s) => s.id === id)!

/** Oxford's own figures where they have moved on since the EDLP talk. */
function oxfordOverride(s: Scene): Scene {
  if (s.id === 'cold-open') {
    return {
      ...s,
      content: {
        ...s.content,
        title: 'HRC Visit',
        subtitle: 'Built From Within · HTPN Digital Roadmap 2025–2028',
        lines: ['A public hospital.', '137 years old.', 'No vendor to wait for.'],
      },
      script: null,
      notes: s.notes.replace('a hundred and thirty-five years old', 'a hundred and thirty-seven years old'),
    }
  }
  if (s.id === 'results') {
    return {
      ...s,
      script: null,
      content: {
        ...s.content,
        figures: [
          { value: 1300, suffix: '+', label: 'healthcare staff trained', tone: 'signal' },
          { value: 50, suffix: '+', label: 'in-house apps in active use', tone: 'signal' },
          { value: 40, suffix: '+', label: 'workshops, 23 by external invitation', tone: 'signal' },
          { value: 0, prefix: 'RM', label: 'software licensing cost', tone: 'signal' },
        ],
        footnote: 'Figures as of November 2026.',
      },
      notes: `Nineteen months in: more than thirteen hundred staff trained, more than fifty apps in daily use, forty workshops, twenty-three of them because other hospitals and services invited us. And zero ringgit in software licences.`,
    }
  }
  if (s.id === 'where-weve-taught') {
    return {
      ...s,
      script: null,
      content: {
        ...s.content,
        subline: 'The first 15 invitations, mapped. 23 by November 2026.',
      },
      notes: `Here are the first fifteen of those invitations on the map, in the order they arrived: hospitals, community groups and whole national services, from Alor Setar to Johor Bahru, and across the sea to Kuching. By November there were twenty-three. And here's what happened next. The hospitals we taught started building their own tools, in Marudi, Sri Aman, Mukah, Penang and Johor. We taught. They built.`,
    }
  }
  if (s.id === 'portfolio') {
    return {
      ...s,
      steps: s.steps + 1,
      content: {
        ...s.content,
        pages: [
          ...s.content.pages,
          {
            title: 'Apps 51–52',
            rows: [
              { no: '51', name: 'Patient Journey within Hospital', by: 'htpn', category: 'Patient journey' },
              { no: '52', name: 'ED status for public view', by: 'htpn', category: 'Patient journey' },
            ],
            links: [
              { qr: 'patientJourney', label: '51 · Patient Journey', url: 'patient-journey-by-htpn.vercel.app' },
              { qr: 'edStatus', label: '52 · ED status', url: 'prototype, MOH only' },
            ],
          },
        ],
        total: '52 apps in the registry',
        legend: { htpn: '19 built at HTPN', partner: '33 built by the hospitals we taught' },
      },
      notes: `${s.notes} And two more since October: a patient journey app that guides patients through the hospital, and a prototype that shows the public how busy our emergency department is.`,
    }
  }
  return s
}

/** Sheets are numbered by position; each keeps its EDLP script entry. */
const renumber = (list: Scene[]): Scene[] =>
  list.map((s, i) => ({
    ...s,
    sheet: `S-${String(i + 1).padStart(2, '0')}`,
    script: s.script === undefined ? s.sheet : s.script,
  }))

const edlp = (id: SceneId) => oxfordOverride(EDLP_SCENES.find((s) => s.id === id)!)

/**
 * The EDLP order, with Oxford's four sheets set beside the ones they expand.
 * For the Hospital Rehabilitasi Cheras visit it opens with the hospital itself.
 */
const OXFORD_SCENES: Scene[] = renumber([
  edlp('cold-open'),
  WHO_WE_ARE,
  profile('history'),
  profile('vision-mission'),
  profile('objectives'),
  profile('leadership'),
  AT_A_GLANCE,
  profile('bed-growth'),
  profile('services'),
  profile('facilities'),
  profile('cluster'),
  profile('outpatients'),
  profile('inpatients'),
  profile('disciplines'),
  profile('kpi'),
  BED_WAITING,
  profile('certificates'),
  profile('upgrades'),
  profile('paper-to-digital'),
  edlp('three-forces'),
  JOURNEY,
  edlp('how-we-led-it'),
  // Ahead of the mandate is left out: the journey already tells it.
  BYOD,
  DBS,
  edlp('results'),
  WORKSHOP_REACH,
  edlp('where-weve-taught'),
  edlp('portfolio'),
  edlp('innovathon'),
  DEEP_LEARNING_LAB,
  ...EDLP_SCENES.slice(EDLP_SCENES.findIndex((s) => s.id === 'the-gap')).map(oxfordOverride),
])

export const SCENES: Scene[] = DECK === 'oxford' ? OXFORD_SCENES : EDLP_SCENES

/**
 * Every scene module is imported whichever deck runs, and reads its content
 * at load. The running deck's version wins; the other deck's is the fallback
 * for sheets this deck never shows.
 */
export const ALL_SCENES: Scene[] = [...SCENES, ...EDLP_SCENES, ...OXFORD_SCENES]

/** Total clicker presses across the talk. */
export const TOTAL_STEPS = SCENES.reduce((n, s) => n + s.steps, 0)

/** Planned running time in seconds. */
export const PLANNED_SECONDS = SCENES.reduce((n, s) => n + s.seconds, 0)

/** Shown in the title block as "S-04 / 12". */
export const SHEET_COUNT = SCENES.length
