export default function PeachwebTestimonials() {
  const principles = [
    ['01','Clarity before effects','We begin with the customer journey, your brand and what the website needs to accomplish.'],
    ['02','Purposeful interaction','Motion and 3D guide attention and make products easier to explore. The interface comes first.'],
    ['03','Thoughtful delivery','We plan responsive layouts, accessibility and functional testing, and discuss ongoing support before launch.'],
  ]
  return (
    <section id="testimonials" aria-labelledby="studio-principles-heading" style={{ position:'relative', width:'100%', padding:'clamp(80px,12vh,140px) clamp(24px,5vw,64px)', color:'#fff', background:'#171714' }}>
      <div style={{ maxWidth:1200, margin:'0 auto' }}>
        <span style={{ fontFamily:"'JetBrains Mono',monospace", letterSpacing:'.14em', fontSize:'.7rem', color:'#b7ac97' }}>OUR COMMITMENT</span>
        <h2 id="studio-principles-heading" style={{ fontSize:'clamp(2.5rem,5vw,4.3rem)', fontWeight:700, letterSpacing:'-.045em', lineHeight:1.08, margin:'16px 0 30px' }}>The details make the difference.</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 260px),1fr))', gap:16 }}>
          {principles.map(([n,title,description]) => <article key={n} style={{ padding:'clamp(22px,4vw,34px)', border:'1px solid #494741', borderRadius:8, background:'#211f1b' }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", color:'#b7ac97', fontSize:'.7rem' }}>{n} /</span>
            <h3 style={{ fontSize:'1.45rem', fontWeight:600, letterSpacing:'-.025em', margin:'20px 0 12px' }}>{title}</h3>
            <p style={{ fontSize:'.96rem', lineHeight:1.65, color:'#d1cec7', margin:0 }}>{description}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}
