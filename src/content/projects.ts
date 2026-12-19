import { profile } from './profile'

type Screenshot = {
  file: string
  alt: string
  caption: string
  width: number
  height: number
  small?: string
}

export type Project = {
  slug: string
  repo: string
  name: string
  category: string
  status: string
  description: string
  problem: string
  stack: string[]
  contribution: string
  decisions: { title: string; body: string }[]
  flow: { icon: 'browser' | 'server' | 'data' | 'activity' | 'image' | 'layers'; name: string; detail: string }[]
  screenshots?: Screenshot[]
  proof: { label: string; path: string }[]
  walkthrough: string
  resume: string[]
}

export const projects: readonly Project[] = [
  {
    slug: 'careeros', repo: 'dsa-tracker', name: 'CareerOS',
    category: 'Learning & interview preparation', status: 'Maintained · Local demo',
    description: 'A full-stack workspace for coding practice, spaced revision, and technical interviews.',
    problem: 'Interview prep often spreads across problem lists, notes, and calendar reminders. CareerOS keeps attempts, recall prompts, and the next review together so a learner can resume a study session with context.',
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'Vite'],
    contribution: 'Built the study workspace, problem library, revision and interview workflows, and the code paths for workspace backup and recovery.',
    decisions: [
      { title: 'Track each curriculum entry independently', body: 'The same exercise can appear in more than one topic. Each occurrence keeps its own notes, status, and schedule. Search and filters help users find the relevant occurrence across 938 seed entries in three curricula.' },
      { title: 'Recover edits when a save fails', body: 'Autosave sends edits to the API while the browser keeps eligible drafts. Conflicting saves keep a local copy for review. Workspace backups are versioned and support a dry run before restoration.' },
      { title: 'Separate demos from durable study data', body: 'The demo launcher uses in-memory fixtures. The private workspace uses MongoDB for persistent records and requires transaction support for workspace snapshots.' },
      { title: 'Connect practice with review', body: 'Timed interview checkpoints keep server-confirmed answers. The same workspace brings together due reviews, a study planner, activity analytics, and interactive theory lessons.' },
    ],
    flow: [
      { icon: 'browser', name: 'React workspace', detail: 'Library, planner, and drafts' },
      { icon: 'server', name: 'Express API', detail: 'Study records and review scheduling' },
      { icon: 'data', name: 'Workspace storage', detail: 'MongoDB or isolated demo memory' },
    ],
    screenshots: [
      { file: '/projects/careeros.webp', small: '/projects/careeros-small.webp', width: 1360, height: 900, alt: 'CareerOS study overview showing the navigation, today’s focus, and the weekly plan', caption: 'Study overview in the isolated CareerOS demo' },
      { file: '/projects/careeros-theory.webp', small: '/projects/careeros-theory-small.webp', width: 1360, height: 900, alt: 'CareerOS Theory Studio catalog with lesson paths and study topics', caption: 'Theory Studio in the isolated CareerOS demo' },
    ],
    proof: [
      { label: 'Architecture notes', path: '/blob/master/docs/careeros-architecture.md' },
      { label: 'Curriculum audit', path: '/blob/master/docs/curriculum-audit.md' },
      { label: 'Regression tests', path: '/tree/master/tests' },
    ],
    walkthrough: 'Run npm run dev:demo in the source repository and choose Open Demo Workspace. Browse the problem library and revision queue, then open Theory Studio or start a timed practice session. Run npm run audit:catalog to reproduce the curriculum counts.',
    resume: [
      'Built a study and interview workspace for 938 curriculum entries with searchable problems, scheduled revision, interactive lessons, and timed interview checkpoints.',
      'Implemented autosave, browser draft recovery, and versioned workspace backups with restore previews. Isolated the demo from persistent MongoDB study data.',
    ],
  },
  {
    slug: 'faceflux', repo: 'FaceFlux', name: 'FaceFlux',
    category: 'Applied AI & media processing', status: 'Local-only · In development',
    description: 'An on-device workspace for photo and video editing with background jobs and live progress.',
    problem: 'Media jobs can take long enough that a blocking request gives users little feedback. FaceFlux runs the processing on the same machine and lets the interface track each job as it moves from submission to export.',
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'FFmpeg'],
    contribution: 'Built the web interface and local processing workflow, including progress reporting and Apple Silicon runtime support. A newer local iteration adds photo editing, separate output versions, and edit provenance.',
    decisions: [
      { title: 'Separate the workspace from processing', body: 'The Next.js interface submits work to FastAPI. Video processing uses frame-level computer vision and FFmpeg for media I/O. The API streams job status with Server-Sent Events. The newer local client can fall back to polling.' },
      { title: 'Keep local runs inspectable', body: 'The newer macOS iteration stores job metadata in SQLite, reports interrupted jobs on restart, and exports edits separately from the originals. Ordinary photo adjustments can export without face model files.' },
      { title: 'Set explicit runtime and distribution limits', body: 'This is a local application. The newer photo workspace is under development. Optional face processing requires separately authorized model weights and permission from the people depicted. Public pretrained weights used by the project carry non-commercial research restrictions.' },
    ],
    flow: [
      { icon: 'browser', name: 'Next.js workspace', detail: 'Submit media and review results' },
      { icon: 'activity', name: 'FastAPI jobs', detail: 'Queue work and stream progress' },
      { icon: 'image', name: 'Local processing', detail: 'Computer vision and FFmpeg' },
    ],
    screenshots: [
      { file: '/projects/faceflux.webp', small: '/projects/faceflux-small.webp', width: 1440, height: 1234, alt: 'FaceFlux Studio comparing the original procedural illustration with a cropped, rotated, and blurred export', caption: 'Model-free edits on a synthetic image' },
    ],
    proof: [
      { label: 'Video processing source', path: '/tree/master/backend/app/pipelines' },
      { label: 'API tests', path: '/tree/master/backend/tests' },
    ],
    walkthrough: 'Follow the public repository’s local setup with media you have permission to use. Submit a video job, watch the streamed stages, and inspect the exported file. The source includes API tests. The newer photo workspace was reviewed in the local checkout.',
    resume: [
      'Built a local media workflow with Next.js, FastAPI, computer vision, and FFmpeg. Streamed asynchronous job progress to the browser with Server-Sent Events.',
      'Added Apple Silicon runtime support and developed a local photo workflow with SQLite job history and separate edited exports.',
    ],
  },
  {
    slug: 'chatify', repo: 'chatify-app', name: 'Chatify',
    category: 'Real-time communication', status: 'Project prototype',
    description: 'Direct messaging with conversation history, image attachments, and online presence.',
    problem: 'A conversation should still be there after a reconnect. Chatify combines a persistent history with live delivery to connected recipients.',
    stack: ['React', 'Express', 'Socket.IO', 'MongoDB', 'Zustand'],
    contribution: 'Developed the public full-stack chat prototype, combining the React conversation UI with message routes, database persistence, and socket events.',
    decisions: [
      { title: 'Save once, then notify', body: 'The Express route stores a message in MongoDB before emitting it to the recipient over Socket.IO. The client can fetch historical messages separately.' },
      { title: 'Make sending responsive', body: 'Zustand holds the active conversation. The client inserts a provisional message, replaces it after the API confirms the write, and restores the previous list on failure. Cloudinary handles optional image uploads.' },
    ],
    flow: [
      { icon: 'browser', name: 'React client', detail: 'History and provisional messages' },
      { icon: 'activity', name: 'Express + Socket.IO', detail: 'Save messages and notify peers' },
      { icon: 'data', name: 'MongoDB', detail: 'Persistent conversation records' },
    ],
    proof: [
      { label: 'Message controller', path: '/blob/main/backend/src/controllers/message.controller.js' },
      { label: 'Client message store', path: '/blob/main/frontend/src/store/useChatStore.js' },
    ],
    walkthrough: 'Read the message controller alongside the client store to trace a text or image send from optimistic rendering through persistence and delivery. A full local run needs configured database and media services.',
    resume: [
      'Built direct messaging with persistent MongoDB history, Socket.IO message delivery and presence, and Cloudinary image uploads. Implemented optimistic sends with a rollback path.',
    ],
  },
  {
    slug: 'book-partner', repo: 'Book_partner_demo', name: 'Book Partner',
    category: 'Backend & data modeling', status: 'Backend demo',
    description: 'A publishing catalog demo that models titles, authors, and related business records.',
    problem: 'A publishing catalog has relationships that simple independent lists cannot represent, including multiple authors per title and title-specific royalties.',
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Thymeleaf'],
    contribution: 'Implemented the public Spring MVC demo with relational entities, transactional services, validation, and server-rendered catalog screens.',
    decisions: [
      { title: 'Model relationships explicitly', body: 'The title-author join uses a composite key. The publishing schema also models publishers, stores, sales, and royalty schedules.' },
      { title: 'Keep validation and persistence out of templates', body: 'MVC controllers bind validated DTOs. Services manage data operations through JPA repositories, while Thymeleaf renders views. The test suite covers title service behavior and exception handling.' },
    ],
    flow: [
      { icon: 'browser', name: 'Thymeleaf views', detail: 'Catalog screens and validated forms' },
      { icon: 'layers', name: 'Spring MVC + JPA', detail: 'Controllers and transactional services' },
      { icon: 'data', name: 'MySQL schema', detail: 'Publishing records and relations' },
    ],
    proof: [
      { label: 'Schema and templates', path: '/tree/master/src/main/resources' },
      { label: 'JUnit tests', path: '/tree/master/src/test/java' },
    ],
    walkthrough: 'Review schema.sql and the title-author model, then follow TitleController to the title service and repository. Run the Maven test suite to exercise the checked-in tests.',
    resume: [
      'Modeled publishing records with Spring Data JPA and MySQL, including a composite title-author key. Built validated Spring MVC forms and wrote service and exception-handling tests.',
    ],
  },
]

export function sourceUrl(project: Project) {
  return `${profile.github}/${project.repo}`
}

export function projectPath(project: Project) {
  return `/work/${project.slug}/`
}
