import { useRef, useState, useEffect } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import './case-studies.css'

interface PeachwebCaseStudiesProps {
  onGetStarted: () => void
  onNavigateToShowroom?: () => void
}

interface Project {
  id: string
  name: string
  category: string
  description: string
  detail: string
  highlights: string[]
  stack: string[]
  accent: string
  image?: string
  imageCaption?: string
  demoLabel?: string
  art?: 'market' | 'studio' | 'invoice' | 'ai' | 'robotics' | 'media'
  demo?: 'showroom'
}

const CASES: Project[] = [
  { id: 'local-bazar', name: 'Local Bazar', category: 'Local commerce', description: 'A warm neighborhood discovery experience for independent shops, makers, and local favorites.', detail: 'A responsive discovery concept designed around the joy of shopping close to home. Its visual storytelling, browsing cues and scroll progression make independent businesses feel approachable.', highlights: ['Neighborhood-focused discovery', 'Responsive business landing page', 'Scroll-linked visual storytelling'], stack: ['HTML', 'CSS', 'JavaScript'], accent: '#b6a07e', image: '/projects/previews/local-bazar.webp', imageCaption: 'Local demo preview' },
  { id: 'coffea', name: 'Coffea', category: 'Hospitality · 3D storefront', description: 'An immersive coffee shop concept with speciality coffee, bakery and product discovery.', detail: 'A sensory hospitality experience that uses 3D and animation to bring a cafe’s brand and menu to life, with distinct coffee, bakery and shop sections.', highlights: ['Three.js 3D visuals', 'GSAP scroll animation', 'Coffee and bakery storefront'], stack: ['Three.js', 'GSAP', 'Vite'], accent: '#b6a07e', image: '/projects/previews/coffea.webp', imageCaption: 'Local demo preview' },
  { id: 'nord-studio', name: 'Nord Studio', category: 'Immersive studio website', description: 'Our own interactive website and 3D product showroom — design and engineering in one experience.', detail: 'Explore a sculptural, scroll-choreographed 3D scene and a dedicated product showroom. This is our canvas for testing the intersection of visual storytelling and usable interfaces.', highlights: ['Scroll-driven 3D choreography', 'Interactive product showroom', 'Responsive studio experience'], stack: ['React', 'Three.js', 'Framer Motion'], accent: '#c0bcb0', image: '/projects/previews/nord-studio.webp', imageCaption: 'Original 3D Lab preview', demo: 'showroom' },
  { id: 'biller-in', name: 'Biller.in', category: 'Fintech · SaaS', description: 'A business invoicing and billing application built with a modern web stack.', detail: 'Invoice management is a practical challenge for businesses. Biller explores a structured workflow for customer information, invoices and financial records. Its backend integrations require configuration for live use.', highlights: ['Invoice management', 'Next.js and Supabase architecture', 'Payment and email integration architecture'], stack: ['Next.js', 'Supabase', 'Tailwind CSS'], accent: '#b6c5a4', image: '/projects/previews/biller.webp', imageCaption: 'Portfolio demo · fictional invoice', demoLabel: 'Open invoice concept' },
  { id: 'llm-project', name: 'LLM Project', category: 'Generative AI · Interface concept', description: 'An offline interface concept for large language model workflows, based on the available project documentation.', detail: 'The original repository contains project documentation but runnable source was unavailable. The accompanying concept illustrates a client-server language model workflow with prewritten examples only; it does not connect to a live AI model.', highlights: ['Client-server architecture concept', 'Prepared language-model interaction examples', 'Web-based user experience'], stack: ['HTML', 'CSS', 'JavaScript'], accent: '#b6babd', image: '/projects/previews/llm.webp', imageCaption: 'Offline interface concept', demoLabel: 'Open interface concept' },
  { id: 'idostem-robotics', name: 'IDOSTEM Robotics', category: 'STEM · Interactive commerce', description: 'An educational robotics storefront and interactive product discovery experience.', detail: 'An educational STEM site with a canvas-based homepage, kit catalogue, learning portal, quotation and community pages. The portfolio focuses on the web experience and educational product presentation.', highlights: ['Canvas-driven product presentation', 'Educational kit catalogue', 'Learning and quotation pages'], stack: ['HTML', 'CSS', 'JavaScript'], accent: '#b1bda1', image: '/projects/previews/idostem.webp', imageCaption: 'Offline storefront preview', demoLabel: 'Open storefront preview' },
  { id: 'melodify', name: 'Melodify', category: 'Media · Player interface', description: 'A music player interface concept for browsing tracks, managing playlists and controlling playback.', detail: 'A responsive media interface built around browsing, search, playlists and intuitive playback controls. This case study presents the interface; it is not a licensed streaming service or a public music catalogue.', highlights: ['Responsive media interface', 'Track search and playlists', 'Playback control design'], stack: ['React', 'TypeScript', 'Tailwind CSS'], accent: '#c4b4ad', image: '/projects/previews/melodify.webp', imageCaption: 'Silent interface demo', demoLabel: 'Open silent UI demo' },
]

function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`nord-project-visual nord-visual-${project.art || 'image'}`} aria-hidden="true">
      {project.image ? <img src={project.image} alt="" loading="lazy" decoding="async" /> :
        project.art === 'market' ? (
          <svg className="nord-market-art" viewBox="0 0 500 320" fill="none">
            <defs>
              <linearGradient id="market-warm" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#ffdfba"/><stop offset="1" stopColor="#cf786e"/></linearGradient>
              <linearGradient id="market-wall" x1="0" x2="1"><stop stopColor="#f6c2a6"/><stop offset="1" stopColor="#a55358"/></linearGradient>
            </defs>
            <path d="M45 249 246 158l212 97-201 44Z" fill="#532632" opacity=".65"/>
            <g stroke="#42212c" strokeWidth="2">
              <path d="M111 108 280 75v151l-169 33Z" fill="url(#market-wall)"/>
              <path d="M280 75 388 113v150l-108-37Z" fill="#a7565b"/>
              <path d="M95 90 268 57l39 21-174 35Z" fill="#f8dcb5"/>
              <path d="m95 90 38 23v30l-38-19Z" fill="#9a4c50"/>
              <path d="m133 113 174-35v30l-174 35Z" fill="url(#market-warm)"/>
              {[0,1,2,3,4,5].map(i => <path key={i} d={`M${140+i*26} ${112-i*5.25}v30`} stroke="#a35e61" strokeWidth="8"/>)}
              <path d="m155 156 81-16v68l-81 16Z" fill="#4d2834"/>
              <path d="m170 169 51-10v32l-51 10Z" fill="#f3b999"/>
              <path d="m247 140 23-5v100l-23 4Z" fill="#5b3038"/>
              <path d="m302 130 64 22v60l-64-22Z" fill="#6e353c"/>
              <path d="m312 144 44 15v39l-44-15Z" fill="#e7b38d"/>
            </g>
            <ellipse cx="87" cy="245" rx="22" ry="10" fill="#d49b73"/><path d="m72 244 4-46h23l5 46" fill="#c27c62"/><path d="M87 216c-5-3-22-20-19-32 13 6 20 13 19 32Zm0-4c-2-22 6-31 21-37 0 19-8 31-21 37Z" fill="#77a883"/>
            <text x="250" y="42" fontSize="12" textAnchor="middle" fill="#fff3e7" letterSpacing="4" fontFamily="monospace">NEIGHBORHOOD / NO. 01</text>
          </svg>
        ) : project.art === 'studio' ? (
          <div className="nord-studio-art"><span/><span/><span/><img src="/brand/nord-logo-icon.svg" alt="" /></div>
        ) : (
          <div className={`nord-editorial-art nord-editorial-${project.art}`}>
            <div className="nord-art-browser"><div className="nord-art-browser-top"><i/><i/><i/><span>{project.name.toUpperCase()}</span></div>
              {project.art === 'invoice' ? <div className="nord-art-invoice"><aside><b>B.</b><span>Overview</span><span>Invoices</span><span>Customers</span></aside><div><small>BILLING / OVERVIEW</small><strong>Invoices</strong><div className="nord-art-line"/><div className="nord-art-line"/><div className="nord-art-line"/><div className="nord-art-line"/></div></div>
              : project.art === 'ai' ? <div className="nord-art-ai"><small>LANGUAGE MODEL WORKSPACE</small><strong>Ask. Explore. Create.</strong><i/><i/><i className="nord-art-prompt">Type a question</i></div>
              : project.art === 'robotics' ? <div className="nord-art-robotics"><div><small>STEM / LEARNING</small><strong>Ideas you can build.</strong><span>Explore educational kits</span></div><svg viewBox="0 0 140 140" fill="none" stroke="currentColor" strokeWidth="4"><path d="M28 105 75 97l38 12-46 10-39-14Z"/><path d="M65 95 60 58l17-7 7 46M59 57l-25-25 12-13L78 49M34 31 19 19l7-10 20 10"/><circle cx="69" cy="57" r="11"/><circle cx="40" cy="25" r="10"/></svg></div>
              : <div className="nord-art-media"><div className="nord-art-disc"><span/></div><div><small>MELODIFY / PLAYER</small><strong>Listen differently.</strong><div className="nord-art-line"/><div className="nord-art-line"/><span className="nord-art-controls">◀ &nbsp; ▶ &nbsp; ▷</span></div></div>}
            </div>
          </div>
        )}
      <div className="nord-project-scrim" />
      <span className="nord-art-caption">{project.imageCaption || 'Illustrative concept artwork'}</span>
    </div>
  )
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const root = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const revealY = useSpring(useTransform(scrollYProgress, [0, .3, .8, 1], [24, 0, 0, -10]), { stiffness: 140, damping: 30 })
  const artY=useTransform(scrollYProgress,[0,.5,1],[-13,0,13])
  const artScale=useTransform(scrollYProgress,[0,.5,1],[1.13,1.02,1.13])
  const rx = useSpring(useMotionValue(0), { stiffness: 170, damping: 24 })
  const ry = useSpring(useMotionValue(0), { stiffness: 170, damping: 24 })
  function trackPointer(event: PointerEvent<HTMLButtonElement>) {
    if (prefersReduced || event.pointerType !== 'mouse') return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    rx.set((.5 - (event.clientY - top) / height) * 7)
    ry.set(((event.clientX - left) / width - .5) * 7)
  }

  return (
    <motion.article ref={root} className="nord-project-card" style={{ '--project-accent': project.accent, y: prefersReduced ? 0 : revealY } as CSSProperties}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5 }}>
      <motion.button className="nord-project-button" type="button" aria-label={`Preview ${project.name} website`} onClick={onOpen} onPointerMove={trackPointer} onPointerLeave={() => { rx.set(0); ry.set(0) }}
        style={{ rotateX: prefersReduced ? 0 : rx, rotateY: prefersReduced ? 0 : ry }}>
        <div className="nord-project-shell">
          <div className="nord-project-frame"><motion.div style={{y:prefersReduced?0:artY,scale:prefersReduced?1:artScale}}><ProjectArtwork project={project} /></motion.div></div>
          <div className="nord-project-info">
            <div className="nord-project-meta"><span>{String(index + 1).padStart(2, '0')} / 07</span><span>{project.category}</span></div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="nord-project-bottom"><span>{project.stack.slice(0, 2).join(' · ')}</span><span className="nord-card-arrow" aria-hidden="true">→</span></div>
          </div>
        </div>
      </motion.button>
    </motion.article>
  )
}

export default function PeachwebCaseStudies({ onGetStarted, onNavigateToShowroom }: PeachwebCaseStudiesProps) {
  const [selected, setSelected] = useState<Project | null>(null)
  const [previewSize,setPreviewSize]=useState<'fit'|'mobile'>('fit')
  const [iframeLoaded,setIframeLoaded]=useState(false)
  const collection=useRef<HTMLElement>(null)
  const {scrollYProgress:collectionProgress}=useScroll({target:collection,offset:['start 80%','end 25%']})
  const [chapter,setChapter]=useState(0)
  useMotionValueEvent(collectionProgress,'change',value=>setChapter(Math.min(CASES.length-1,Math.max(0,Math.floor(value*CASES.length)))))
  const openProject=(project:Project)=>{setPreviewSize('fit');setIframeLoaded(false);setSelected(project)}
  const [demoLinks,setDemoLinks]=useState<Record<string,string>>({})
  useEffect(()=>{
    const abort=new AbortController()
    fetch('/demos/manifest.json',{signal:abort.signal}).then(r=>r.ok?r.json():{}).then((manifest:Record<string,unknown>)=>{
      const links:Record<string,string>={}
      for(const [id,path] of Object.entries(manifest)) if(CASES.some(p=>p.id===id) && typeof path==='string' && /^\/demos\/[a-z0-9-]+\/$/.test(path)) links[id]=path
      setDemoLinks(links)
    }).catch(()=>{})
    return()=>abort.abort()
  },[])
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [selected])
  const previewUrl=selected?.demo==='showroom'?'/showroom/?embed=1':selected?demoLinks[selected.id]:undefined
  function wireEmbedEscape(frame:HTMLIFrameElement){
    setIframeLoaded(true)
    try{
      frame.contentDocument?.addEventListener('keydown',event=>{
        if(event.key==='Escape'){event.preventDefault();dialog.current?.close()}
      })
    }catch{ /* Preview content is same-origin; native close remains available. */ }
  }

  return (
    <section id="work" className="nord-case-studies">
      <div className="nord-case-inner">
        <header className="nord-work-heading">
          <div>
            <span className="nord-work-kicker"><span/> THE COLLECTION / 01 — 07</span>
            <h2>Selected work.<br/><em>Built to be explored.</em></h2>
            <p>From immersive 3D storefronts to useful business applications. Seven projects, each with a distinct purpose and visual identity.</p>
          </div>
          <button type="button" className="nord-work-cta" onClick={onGetStarted}>Discuss your project <span aria-hidden="true">↗</span></button>
        </header>
        <section ref={collection} className="nord-collection">
          <div className="nord-collection-guide" aria-hidden="true"><div><span>COLLECTION / {String(chapter+1).padStart(2,'0')} — 07</span><strong>{CASES[chapter].name}</strong></div><div className="nord-collection-track"><motion.span style={{scaleX:collectionProgress}}/></div><span className="nord-collection-hint">Scroll to explore · Click to preview in-page</span></div>
          <div className="nord-project-grid">
            {CASES.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={() => openProject(project)} />)}
          </div>
        </section>
        <div className="nord-work-end"><span>07 / SELECTED PROJECTS</span><span>DESIGN · INTERACTION · ENGINEERING</span></div>
      </div>
      <dialog ref={dialog} className={`nord-case-dialog ${previewUrl ? 'nord-live-dialog' : ''}`} aria-labelledby="nord-case-title" onClose={() => {setSelected(null);setIframeLoaded(false)}} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close() }}>
        {selected && <div className="nord-case-content" style={{ '--project-accent': selected.accent } as CSSProperties}>
          <div className="nord-case-dialog-top"><div><h2 id="nord-case-title">{selected.name}</h2><span>{selected.category}</span></div><button type="button" aria-label="Close project preview" onClick={() => dialog.current?.close()}>×</button></div>
          {previewUrl ? <>
            <div className="nord-embed-toolbar">
              <div><span className="nord-embed-live"><i/> {selected.demoLabel || 'Interactive project demo'}</span><span className="nord-embed-scroll">Scroll and interact inside the preview.</span></div>
              <div className="nord-embed-tools"><div role="group" aria-label="Preview size"><button type="button" aria-pressed={previewSize==='fit'} onClick={()=>setPreviewSize('fit')}>Fit</button><button type="button" aria-pressed={previewSize==='mobile'} onClick={()=>setPreviewSize('mobile')}>Mobile</button></div><a className="nord-embed-fallback" href={selected.demo==='showroom'?'/showroom/':previewUrl} target="_blank" rel="noopener noreferrer">Open separately ↗</a></div>
            </div>
            <div className={`nord-embed-stage nord-embed-${previewSize}`}>
              {!iframeLoaded&&<span role="status" className="nord-embed-loading">Preparing interactive preview…</span>}
              <iframe key={previewUrl} title={`${selected.name} interactive website preview`} src={previewUrl} loading="eager" sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" onLoad={e=>wireEmbedEscape(e.currentTarget)}/>
            </div>
          </> : <ProjectArtwork project={selected}/>}
          <div className="nord-case-detail"><div className="nord-detail-heading"><span>ABOUT THIS PROJECT</span></div><p>{selected.detail}</p>
            <h3>Experience highlights</h3><ul>{selected.highlights.map(feature => <li key={feature}>{feature}</li>)}</ul>
            <div className="nord-case-tags">{selected.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
            <div className="nord-case-actions">
              {!previewUrl && <span className="nord-preview-status">Full web demo in preparation</span>}
              {selected.demo === 'showroom' && onNavigateToShowroom && !previewUrl && <button className="nord-work-cta" type="button" onClick={()=>{dialog.current?.close();onNavigateToShowroom()}}>Explore 3D Lab ↗</button>}
              <button type="button" className="nord-work-cta nord-work-cta-secondary" onClick={() => { dialog.current?.close(); onGetStarted() }}>Start a similar project ↗</button>
            </div>
          </div>
        </div>}
      </dialog>
    </section>
  )
}
