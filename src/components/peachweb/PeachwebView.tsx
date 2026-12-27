import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import PeachwebCaseStudies from './PeachwebCaseStudies'
import ProductStoryCanvas from './ProductStoryCanvas'
import './studio-light.css'

interface PeachwebViewProps { onNavigateToShowroom?: () => void }
const FINISHES=[
  {name:'Sand',color:'#b9ac94'},
  {name:'Ivory',color:'#ded9c7'},
  {name:'Sage',color:'#8f9c82'},
  {name:'Slate',color:'#555d55'},
]
const STORY=[
  {title:'See the product.',text:'A clean presentation gives visitors a reason to pause.'},
  {title:'Explore the detail.',text:'Scroll and drag to see the original 3D model from a new angle.'},
  {title:'Make a choice.',text:'Try a material finish. Interaction can answer questions before a sale.'},
]
const SERVICES=[
  ['01','Brand & business websites','A considered website that looks and speaks like your business. Built around the customers you want to reach.','Local business · Hospitality · Retail'],
  ['02','Interactive 3D experiences','Give your products, spaces and collections a closer look through expressive, meaningful interaction.','Product viewers · Scroll-led storytelling'],
  ['03','Web applications','Clear, usable interfaces for the everyday tools that keep a business moving.','Business tools · SaaS · Prototypes'],
]
const PROCESS=[
  ['01','Discover','We agree on the goals, audience and what the site needs to communicate.'],
  ['02','Design','We create a visual direction and define how visitors move through the experience.'],
  ['03','Build & refine','We develop the site and test responsive layouts and user interactions.'],
  ['04','Launch','We deliver a clear handoff with hosting and ongoing support discussed upfront.'],
]
function BrandMark(){return <a href="#top" className="studio-brand" aria-label="Nord Studio home"><img src="/brand/nord-logo-icon.svg" alt=""/><span>NORD<span>Studio</span></span></a>}

function SiteHeader({onNavigateToShowroom}:{onNavigateToShowroom?:()=>void}){
 const [menu,setMenu]=useState(false)
 useEffect(()=>{
  const dismiss=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)}
  window.addEventListener('keydown',dismiss);return()=>window.removeEventListener('keydown',dismiss)
 },[])
 const links=<><a href="#work" onClick={()=>setMenu(false)}>Work</a><a href="#services" onClick={()=>setMenu(false)}>Services</a><a href="#process" onClick={()=>setMenu(false)}>Process</a>{onNavigateToShowroom&&<button type="button" onClick={()=>{setMenu(false);onNavigateToShowroom()}}>3D Lab ↗</button>}</>
 return <header className="studio-header"><div className="studio-header-inner">
   <BrandMark/>
   <nav className="studio-nav" aria-label="Main navigation">{links}</nav>
   <a href="#contact" className="studio-header-cta">Discuss a project <span aria-hidden="true">↗</span></a>
   <button type="button" onClick={()=>setMenu(v=>!v)} aria-label="Toggle menu" aria-expanded={menu} aria-controls="studio-mobile-nav" className="studio-menu-button">{menu?'Close':'Menu'}<span aria-hidden="true">{menu?'×':'☰'}</span></button>
  </div>{menu&&<nav id="studio-mobile-nav" className="studio-mobile-nav" aria-label="Mobile navigation">{links}<a href="#contact" onClick={()=>setMenu(false)}>Contact Nord Studio ↗</a></nav>}
 </header>
}

function ProductStory({onNavigateToShowroom}:{onNavigateToShowroom?:()=>void}){
 const ref=useRef<HTMLElement>(null)
 const reduced=!!useReducedMotion()
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']})
 const productProgress=useTransform(scrollYProgress,[0,.88,1],[0,1,1])
 const [step,setStep]=useState(0)
 const [finish,setFinish]=useState(FINISHES[0].color)
 const [manualAngle,setManualAngle]=useState(0)
 const chosenFinish=useRef(false)
 useMotionValueEvent(productProgress,'change',v=>{if(!reduced){const next=v<.3?0:v<.68?1:2;setStep(next);if(!chosenFinish.current)setFinish(FINISHES[next===2?2:0].color)}})
 const current=STORY[step]
 return <section ref={ref} id="top" className="studio-hero">
   <div className="studio-hero-inner">
    <div className="studio-hero-copy">
      <div className="studio-kicker"><span/> INDEPENDENT WEB DESIGN STUDIO / INDIA</div>
      <h1>Websites that feel<br className="studio-desktop-br"/> unmistakably <em>yours.</em></h1>
      <p className="studio-hero-lead">We combine distinctive design, purposeful motion and interactive 3D to create engaging websites for ambitious brands and local businesses.</p>
      <div className="studio-hero-actions"><a className="studio-button" href="#work">Explore our work <span aria-hidden="true">↗</span></a><a href="#contact" className="studio-text-link">Let's talk about your site <span aria-hidden="true">→</span></a></div>
      <div className="studio-hero-specs"><span>Web design</span><span>3D product stories</span><span>Responsive development</span></div>
    </div>
    <div className="studio-hero-visual">
      <div className="studio-browser">
        <div className="studio-browser-top"><div className="studio-browser-dots" aria-hidden="true"><i/><i/><i/></div><span>Product experience / original concept</span><span className="studio-live-indicator"><i/> Interactive</span></div>
        <div className="studio-product-stage"><div className="studio-product-info"><span>01 / PRODUCT VIEWER</span><strong>Oak lounge chair</strong><p>Explore the form and finish.</p></div>
          <ProductStoryCanvas finish={finish} progress={productProgress} manualAngle={manualAngle} reduced={reduced}/>
          <div className="studio-rotate-hint">Drag to rotate</div>
        </div>
        <div className="studio-product-controls"><div><span>FINISH</span><div className="studio-finish-list">{FINISHES.map(f=><button key={f.name} type="button" aria-label={`Select ${f.name} finish`} title={f.name} aria-pressed={finish===f.color} style={{background:f.color}} onClick={()=>{chosenFinish.current=true;setFinish(f.color);setStep(2)}}/>)}</div></div><button type="button" className="studio-rotate-button" onClick={()=>{setManualAngle(a=>a+Math.PI/3);setStep(1)}}>Rotate view <span aria-hidden="true">↻</span></button></div>
      </div>
      <div className="studio-story-caption"><div><span className="studio-kicker">0{step+1} / 03</span><strong>{current.title}</strong><p>{current.text}</p></div><div className="studio-story-steps" aria-label="Product story progress">{STORY.map((_,i)=><span key={i} className={i===step?'active':''}/>)}</div></div>
      {onNavigateToShowroom&&<button type="button" className="studio-text-link studio-lab-link" onClick={onNavigateToShowroom}>Explore all six original 3D product studies <span aria-hidden="true">↗</span></button>}
    </div>
   </div>
 </section>
}

export default function PeachwebView({onNavigateToShowroom}:PeachwebViewProps){
 const reduced=!!useReducedMotion()
 const scrollToContact=()=>document.getElementById('contact')?.scrollIntoView({behavior:reduced?'instant':'smooth'})
 return <div className="studio-home">
   <SiteHeader onNavigateToShowroom={onNavigateToShowroom}/>
   <main>
    <ProductStory onNavigateToShowroom={onNavigateToShowroom}/>
    <section className="studio-proof" aria-label="Portfolio summary"><div><strong>07</strong><span>Selected projects</span></div><div><strong>Custom</strong><span>Design & interaction</span></div><div><strong>QA-led</strong><span>Responsive development</span></div><div className="studio-proof-note">Thoughtful websites, not one-size-fits-all templates.</div></section>
    <PeachwebCaseStudies onGetStarted={scrollToContact} onNavigateToShowroom={onNavigateToShowroom}/>
    <section id="services" className="studio-services studio-section"><div className="studio-section-heading"><div><span className="studio-kicker">SERVICES / WHAT WE DO</span><h2>Built around<br/><em>your business.</em></h2></div><p>Whether you're opening a boutique, launching a product, or improving an existing website, we start with what your visitors need to accomplish.</p></div>
      <div className="studio-service-grid">{SERVICES.map(([n,title,desc,examples])=><motion.article key={n} initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.5}}><span className="studio-kicker">{n} /</span><h3>{title}</h3><p>{desc}</p><small>{examples}</small></motion.article>)}</div>
    </section>
    <section id="process" className="studio-process studio-section"><div className="studio-section-heading"><div><span className="studio-kicker">PROCESS / FROM IDEA TO WEBSITE</span><h2>Clear steps.<br/><em>Considered details.</em></h2></div><p>A transparent process that keeps the focus on your goals. We use 3D and motion only when they add value.</p></div><div className="studio-process-list">{PROCESS.map(([n,title,desc])=><motion.article key={n} initial={reduced?false:{opacity:0,x:-10}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.3}} transition={{duration:.45}}><span className="studio-kicker">{n}</span><h3>{title}</h3><p>{desc}</p></motion.article>)}</div></section>
    <section id="contact" className="studio-contact studio-section"><div><span className="studio-kicker">CONTACT / LET'S BUILD SOMETHING</span><h2>Have a project<br/>in mind?</h2><p>Tell us about your business, the website you envision, and what you want it to do. We'll discuss the scope and the right approach.</p></div><div className="studio-contact-action"><a className="studio-button" href="mailto:hello.nordstudios@gmail.com?subject=Nord%20Studio%20project%20inquiry">Request a project discussion <span aria-hidden="true">↗</span></a><a href="mailto:hello.nordstudios@gmail.com" className="studio-email">hello.nordstudios@gmail.com</a></div></section>
   </main>
   <footer className="studio-footer"><BrandMark/><div><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></div><span>© 2026 Nord Studio · India</span></footer>
 </div>
}
