import { motion, useReducedMotion } from 'framer-motion'

const PRINCIPLES = [
 {number:'01',title:'Designed around the customer',description:'We build a clear journey from the first impression to a useful next step. Every section earns its place.',note:'STRATEGY / EXPERIENCE'},
 {number:'02',title:'3D with a purpose',description:'Give visitors a closer look at products, materials and detail through interactive models. Not every website needs the same kind of motion.',note:'VISUAL DESIGN / 3D'},
 {number:'03',title:'Motion that guides',description:'Scroll-driven storytelling can reveal information at the right moment without getting in the way of the content.',note:'INTERACTION / MOTION'},
 {number:'04',title:'Made for everyday devices',description:'A considered mobile layout, keyboard-friendly controls and a readable experience matter as much as the desktop version.',note:'RESPONSIVE / QA'}
]
export default function PeachwebApproach(){
 const reduced=useReducedMotion()
 return <section id="approach" style={{position:'relative',background:'#ebe7de',color:'#23231e',padding:'clamp(80px,12vh,140px) clamp(22px,5vw,64px)', width:'100%'}}>
  <div style={{maxWidth:1200,margin:'0 auto'}}>
   <div style={{maxWidth:820,marginBottom:'clamp(35px,5vw,70px)'}}><span style={{font:"500 .7rem 'JetBrains Mono',monospace",letterSpacing:'.13em',color:'#64665b'}}>OUR APPROACH / DESIGN PRINCIPLES</span><h2 style={{font:"400 clamp(2.8rem,6vw,5.5rem)/1.02 Georgia,serif",letterSpacing:'-.055em',margin:'18px 0'}}>Thoughtful by design.<br/>Different by nature.</h2><p style={{fontSize:'1rem',lineHeight:1.65,color:'#595b50',maxWidth:620}}>The goal isn't to make every site look like a technology demo. It's to make your brand feel unmistakably yours.</p></div>
   <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:1,background:'#c8c3b6',border:'1px solid #c8c3b6'}}>
    {PRINCIPLES.map((item,index)=><motion.article key={item.number} initial={reduced?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.48,delay:reduced?0:index*.06}} style={{display:'flex', flexDirection:'column',padding:'clamp(22px,4vw,38px)',background:'#ebe7de',minHeight:260}}>
      <span style={{font:"500 .75rem 'JetBrains Mono',monospace",color:'#77796a'}}>{item.number} /</span><h3 style={{fontSize:'1.37rem',fontWeight:600,letterSpacing:'-.025em',lineHeight:1.18,margin:'30px 0 12px'}}>{item.title}</h3><p style={{fontSize:'.93rem',lineHeight:1.6,color:'#57594e',margin:0,flex:1}}>{item.description}</p><span style={{font:"500 .61rem 'JetBrains Mono',monospace",letterSpacing:'.06em',color:'#767568',paddingTop:'2rem'}}>{item.note}</span></motion.article>)}
   </div>
  </div>
 </section>
}
