import { useState } from 'react'
import type { FormEvent } from 'react'

const BUSINESS_EMAIL = 'hello.nordstudios@gmail.com'

export default function ContactSection() {
  const [fields, setFields] = useState({ from_name:'', from_email:'', budget:'', message:'' })
  const [composing, setComposing] = useState(false)
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = [`Name: ${fields.from_name}`, `Email: ${fields.from_email}`, `Budget: ${fields.budget || 'Not specified'}`, '', fields.message].join('\n')
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=Nord%20Studio%20project%20inquiry&body=${encodeURIComponent(body)}`
    setComposing(true)
  }
  const fieldStyle = { display:'block', width:'100%', boxSizing:'border-box', padding:12, borderRadius:5, border:'1px solid #555', background:'#1c1b18', color:'#eee', margin:'6px 0 16px' } as const
  return (
    <section id="contact" style={{ padding:'6rem 6vw', maxWidth:1000, margin:'0 auto', color:'#eee' }}>
      <h2 style={{ fontSize:'clamp(2rem,5vw,4rem)', lineHeight:1.1, margin:'0 0 1rem' }}>Tell us about your project.</h2>
      <p style={{ color:'#ccc' }}>Email <a href={`mailto:${BUSINESS_EMAIL}`} style={{color:'#eee',textDecoration:'underline'}}>{BUSINESS_EMAIL}</a> or prepare an inquiry below.</p>
      <form onSubmit={handleSubmit} style={{ maxWidth:540, marginTop:30 }}>
        <label>Name<input name="from_name" required value={fields.from_name} onChange={e => setFields(f => ({...f,from_name:e.target.value}))} style={fieldStyle}/></label>
        <label>Email<input name="from_email" type="email" required value={fields.from_email} onChange={e => setFields(f => ({...f,from_email:e.target.value}))} style={fieldStyle}/></label>
        <label>Budget<select name="budget" value={fields.budget} onChange={e => setFields(f => ({...f,budget:e.target.value}))} style={fieldStyle}><option value="">Let's talk</option><option value="Under ₹5K">Under ₹5K</option><option value="₹5K – ₹50K">₹5K – ₹50K</option><option value="₹50K – ₹1L">₹50K – ₹1L</option><option value="₹1L+">₹1L+</option></select></label>
        <label>Project details<textarea name="message" rows={5} required value={fields.message} onChange={e => setFields(f => ({...f,message:e.target.value}))} style={fieldStyle}/></label>
        <button type="submit" id="contact-submit" style={{ background:'#e5ded0', color:'#171611', padding:'12px 20px', borderRadius:6, fontWeight:600 }}>Open email draft</button>
        {composing && <p role="status">Your email app should open a draft. Review and send the message yourself.</p>}
      </form>
    </section>
  )
}
