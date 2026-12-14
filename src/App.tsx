import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X, ArrowUp, MapPin, Phone } from 'lucide-react'
import { TEAM_MEMBERS } from './data/team'
import { EDUCATION_CATEGORIES } from './data/products'
import { BlueWave, Offerings, Company } from './Showcase'
import { Inquiry } from './Inquiry'

const isContact = ['/contact','/contact/','/contact/index.html'].includes(location.pathname)
const links = [
  ['products','Products'], ['services','Services'],
  ['why-us','About'], ['process','Process'], ...(TEAM_MEMBERS.length ? [['team','Team']] : [])
]
function Logo(){
  return <a className="logo" href={isContact?"/#hero":"#hero"} aria-label="AxomTech home"><span><img width="1592" height="988" src="/assets/axomtech-logo.png" alt="AxomTech — We Code Your Vision"/></span></a>
}
function SiteLinks({header=false}:{header?:boolean}){
  return <>
    {links.map(([id,name])=><a key={id} href={(isContact?'/':'')+'#'+id}>{name}</a>)}
    <a aria-current={header && isContact ? 'page' : undefined} href="/contact">Contact</a>
  </>
}
function Nav(){
  const [open,setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return <header onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <div className="wrap bar" onClick={e=>{if((e.target as Element).closest('a'))setOpen(false)}}>
      <Logo/>
      <button className="menu" ref={toggle} aria-expanded={open} aria-controls="links" aria-label="Navigation menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="links" className={open?'open':''}><SiteLinks header/></nav>
    </div>
  </header>
}
export default function App(){
  const dialog = useRef<HTMLDialogElement>(null)
  const [interest,setInterest] = useState('')
  useEffect(()=>{
    if(interest && !dialog.current?.open) dialog.current?.showModal()
  },[interest])
  const [selected,setSelected] = useState(['admissions','students','attendance','fees','online-pay','exams','sms-alerts'])
  const modules = EDUCATION_CATEGORIES.flatMap(c=>c.modules).filter(m=>selected.includes(m.id)).map(m=>m.name)
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Nav/>
    <main id="main">
      {!isContact && <><section id="hero" className="wrap hero">
        <div className="intro">
          <div className="eyebrow">Technology company · Assam, India</div>
          <h1>Software for education <em>&amp; enterprise.</em></h1>
          <BlueWave hero/>
          <p>We build modular ERP &amp; CRM for educational institutions and custom digital products for businesses.</p>
        </div>
      </section>
      <Offerings selected={selected} setSelected={setSelected} inquire={setInterest}/>
      <Company/></>}
      <section id="contact" className={isContact ? "band contact-page" : "band"}><div className="wrap duo">
        <div>{isContact ? <>
            <div className="eyebrow"><span/>AxomTech</div>
            <h1>Contact <em>Us</em></h1>
          </> : <><div className="eyebrow">Contact</div><h2>Let’s talk.</h2></>}
          <p>Request an education platform demo or tell us about your next project.</p>
          <a className="email" href="mailto:contact@axomtech.co.in"><span>Email : contact@axomtech.co.in</span> <ArrowUpRight/></a>
          <address className="flex flex-col items-start gap-2 not-italic">
            <a href="tel:+919678632898"><Phone size={18} aria-hidden="true"/>+91 96786 32898</a>
            <span className="flex items-center gap-2"><MapPin size={18} aria-hidden="true"/>Mangaldai Town, Assam, India</span>
          </address>
        </div>
        <Inquiry modules={isContact ? [] : modules} initial="education-erp" standalone={isContact}/>
      </div></section>
    </main>
    <footer><div className="wrap"><div className="bar"><Logo/><SiteLinks/><a href="#main" aria-label="Back to top"><ArrowUp/></a></div>
      <div className="bar"><small>© {new Date().getFullYear()} AxomTech</small><a href="mailto:contact@axomtech.co.in">contact@axomtech.co.in</a></div>
    </div></footer>
    {interest && <dialog ref={dialog} aria-labelledby="title" onClose={()=>setInterest('')} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <div className="sheet">
        <button aria-label="Close" className="close" onClick={()=>dialog.current?.close()}><X/></button>
        <Inquiry key={interest} initial={interest} modules={modules} modal/>
      </div>
    </dialog>}
  </>
}
