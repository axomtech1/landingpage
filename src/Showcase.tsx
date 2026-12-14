import { ServiceArt, serviceIcons } from './ServiceArt'
import { useState } from 'react'
import { Landmark, Wallet, MessagesSquare, ChartColumn, ChevronDown, Check } from 'lucide-react'
import { ArrowUpRight, GraduationCap, CodeXml, ArrowRight, Workflow, PenTool, Layers, MapPin, Monitor, Server, Headphones, Target } from 'lucide-react'
import { EDUCATION_CATEGORIES } from './data/products'
import { DIGITAL_SERVICES } from './data/services'
import { ENGAGEMENT_PROCESS } from './data/process'
import { TEAM_MEMBERS } from './data/team'

export const services = [...DIGITAL_SERVICES,{
  id:'general-consulting', title:'Full Digital Ecosystem',
  shortDesc:'Connect your website, ERP and mobile apps in one system.',
  deliverables:['Website integration','ERP integration','Connected mobile apps']
}]
const categoryIcons = [Landmark, GraduationCap, Wallet, MessagesSquare, ChartColumn]
const totalModules = EDUCATION_CATEGORIES.reduce((sum,c)=>sum+c.modules.length,0)
const strengths = [
  [MapPin,'Assam expertise','Local workflows, languages and education boards inform our designs.'],
  [Layers,'Modular software','Start with the features you need and add more as you grow.'],
  [Monitor,'Usable interfaces','Clear screens for students, staff and business teams.'],
  [Server,'Cloud infrastructure','Plan for data migration, access controls and backups.'],
  [Headphones,'Local support','Get help with onboarding, staff training and maintenance.'],
  [Target,'Practical outcomes','Focus on fewer manual steps and clearer reporting.']
] as const

type Props = {selected:string[], setSelected:(ids:string[])=>void, inquire:(id:string)=>void}
export function Offerings({selected,setSelected,inquire}:Props){
  const [details,show] = useState(false)
  const [active,setActive] = useState(0)
  const service = services[active]

  return <>
    <section className="band" id="products"><div className="wrap campus">
      <div className="campus-intro">
        <div className="eyebrow"><GraduationCap/> Products</div>
        <h2>Education <em>ERP &amp; CRM</em></h2>
        <p>Manage admissions, attendance, fees and academics in one place. Choose modules for your school, college or university.</p>
        <CampusArt/>
      </div>
      <div className="catalog">
        {EDUCATION_CATEGORIES.map((c,i)=>{
          const Glyph = categoryIcons[i]
          const chosen = c.modules.filter(m=>selected.includes(m.id)).length
          return <details key={c.id} open={i===0}>
            <summary>
              <Glyph aria-hidden="true"/>{c.title}
              <small aria-label={chosen+' of '+c.modules.length+' selected'}>{chosen}/{c.modules.length}</small>
              <ChevronDown aria-hidden="true"/>
            </summary>
            <div className="catalog-options enter">
              {c.modules.map(m=><label key={m.id}>
                <input type="checkbox" checked={selected.includes(m.id)} onChange={e=>setSelected(e.target.checked?[...selected,m.id]:selected.filter(id=>id!==m.id))}/>
                <span>{m.name}{details&&<small>{m.description}</small>}</span>
              </label>)}
            </div>
          </details>
        })}
        <div className="catalog-tools">
          <button aria-pressed={details} onClick={()=>show(!details)}>{details?'Hide':'Show'} module details</button>
          <button disabled={!selected.length} onClick={()=>setSelected([])}>Clear all</button>
        </div>
      </div>
      <div className="demo-summary">
        <button className="btn" onClick={()=>inquire('education-erp')}>Request a demo <ArrowUpRight/></button>
        <span role="status">{selected.length} of {totalModules} modules selected</span>
      </div>
    </div></section>
    <section id="services" className="wrap space">
      <div className="eyebrow"><CodeXml/> Services</div>
      <div className="engineering-heading">
        <h2>Digital Engineering</h2>
        <p>Custom websites, apps and software for businesses, from small teams to enterprises.</p>
      </div>
      <div className="engineering">
        <div className="service-list" role="group" aria-label="Choose a service">
          {services.map((s,i)=>{
            const [Glyph] = serviceIcons[i]
            return <button key={s.id} aria-pressed={i===active} aria-controls="service-preview" onClick={()=>setActive(i)}>
              <Glyph aria-hidden="true"/>{s.title}<ArrowRight aria-hidden="true"/>
            </button>
          })}
        </div>
        <select className="service-select" aria-label="Choose a service" value={active} onChange={e=>setActive(Number(e.target.value))}>
          {services.map((s,i)=><option key={s.id} value={i}>{s.title}</option>)}
        </select>
        <div id="service-preview">
          <div className="service-stage">
            <ServiceArt key={service.id} index={active}/>
          </div>
          <div className="service-copy" aria-live="polite">
            <div key={service.id} className="enter">
              <h3>{service.title}</h3>
              <p>{service.shortDesc}</p>
              <ul>{service.deliverables.map(d=><li key={d}><Check size={16} aria-hidden="true"/>{d}</li>)}</ul>
            </div>
            <button className="btn" onClick={()=>inquire(service.id)}>Start a project <ArrowUpRight/></button>
          </div>
        </div>
      </div>
    </section>
  </>
}

import { Search, Rocket, ArrowLeft, ClipboardCheck } from 'lucide-react'

const stageIcons = [Search,Workflow,PenTool,CodeXml,Rocket,Headphones]

export function BlueWave({hero=false}:{hero?:boolean}){
  const ridge = hero ? 'hero-ridge' : 'ridge'
  return <svg className="terrain" viewBox={hero ? "0 22 540 178" : "0 0 540 200"} fill="none" aria-hidden="true">
  <defs><linearGradient id={ridge}><stop stopColor="#1761ff"/><stop offset=".52" stopColor={hero ? "#00a9e5" : "#50e7ff"}/><stop offset="1" stopColor="#205bff"/></linearGradient></defs>
  {Array.from({length:26},(_,i)=>
    <path key={i} stroke={`url(#${ridge})`} opacity={.88-i*.028}
      d={`M0 ${135+i*2} Q85 ${30+i*7} 180 ${96+i*3} T340 ${82+i*3} Q435 ${-42+i*9} 540 ${104+i*3}`}/>
  )}
  {!hero && <>
    <circle cx="340" cy="82" r="16" fill="#52ddff" className="beacon"/>
    <circle cx="340" cy="82" r="5" fill="white" stroke="#52ddff" strokeWidth="3"/>
  </>}
</svg>
}

function Strengths(){
  return <section id="why-us" className="night space">
    <div className="wrap roots">
      <div className="roots-intro">
        <div className="eyebrow"><MapPin/>Why AxomTech</div>
        <h2>Rooted in <span>Assam.</span></h2>
        <p>We design software around the way local schools and businesses work.</p>
        <BlueWave/>
      </div>
      <div className="benefits">
        {strengths.map(([Icon,title,body])=><article key={title}>
          <Icon aria-hidden="true"/><div><h3>{title}</h3><p>{body}</p></div>
        </article>)}
      </div>
    </div>
  </section>
}

export function Company(){
  const [step,select] = useState(0)
  const stage = ENGAGEMENT_PROCESS[step]
  const count = ENGAGEMENT_PROCESS.length
  return <>
    <Strengths/>
    <section id="process" className="wrap space">
      <div className="eyebrow"><ClipboardCheck aria-hidden="true"/>Our process</div>
      <h2>From idea to rollout.</h2>
      <p>Explore how we plan, build and support your software in six steps.</p>
      <div className="timeline" role="group" aria-label="Project stages">
        <div className="track"><span style={{transform:'scaleX('+step/(count-1)+')'}}/></div>
        {ENGAGEMENT_PROCESS.map((s,i)=>{
          const Icon = stageIcons[i]
          return <button key={s.step} aria-pressed={step===i} aria-controls="process-preview" onClick={()=>select(i)}>
            <span className="step-icon"><Icon aria-hidden="true" strokeWidth={1.9}/></span>
            {s.title}
          </button>
        })}
      </div>
      <div id="process-preview">
        <div aria-live="polite" aria-atomic="true">
          <div key={step} className="enter milestone">
            <strong aria-hidden="true">{stage.step}</strong>
            <div><h3>{stage.tagline}</h3><p>{stage.description}</p></div>
          </div>
        </div>
        <div className="stage-controls">
          <button aria-label="Previous stage" onClick={()=>select((step+count-1)%count)}><ArrowLeft/></button>
          <button aria-label="Next stage" onClick={()=>select((step+1)%count)}><ArrowRight/></button>
        </div>
      </div>
    </section>
    {!!TEAM_MEMBERS.length&&<section className="wrap space" id="team"><h2>Our team</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{TEAM_MEMBERS.map(m=><article key={m.id}>
      {m.photoUrl&&<img className="aspect-[4/5] object-cover w-full mb-4" src={m.photoUrl} alt="" loading="lazy"/>}
      <h3>{m.name}</h3><p>{m.role}</p><small>{m.specialization}</small>
    </article>)}</div></section>}
  </>
}

function CampusArt(){
  return <svg className="campus-art" viewBox="0 0 460 180" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="230" cy="122" r="104" fill="#dfebff" stroke="none"/>
    <path d="M101 44q6 -2 10 5 3 -7 10 -6m-45 19q5 -2 8 4 3 -6 8 -5m255 -31q6 -2 10 5 3 -7 10 -6" stroke="#739fee"/>
    <path d="M230 47V9q13 7 31 1v17q-15 6 -31 -1" fill="currentColor"/>
    {[0,1].map(side=><g key={side} transform={side?'translate(460) scale(-1 1)':undefined}>
      <path d="M74 93h107v70H74z" fill="white"/>
      <path d="M69 93l14 -18h94v18z" fill="#87b6ff"/>
      {[86,109,132,155].map(x=><path key={x} transform={'translate('+x+' 104)'} d="M0 0h10v16H0zM0 29h10v16H0z" fill="#cbe2ff"/>)}
      <path d="M50 152c-32 0 -10 -69 0 -69s32 69 0 69Z" fill="#a7ceff"/>
      <path d="M50 111v52m-7 -39 7 9 7 -9"/>
      <path d="M62 163a13 13 0 0 1 17 -15 12 12 0 0 1 21 15" fill="#689aff"/>
    </g>)}
    <path d="M172 82h116v72H172z" fill="white"/>
    <path d="M156 81l74 -37 74 37v7H156z" fill="currentColor"/>
    <path d="M176 78l54 -27 54 27z" fill="white"/>
    <circle cx="230" cy="67" r="7"/><path d="M230 63v4l3 1"/>
    <path d="M215 154v-31a15 15 0 0 1 30 0v31z" fill="currentColor"/>
    {[178,198,254,274].map(x=><path key={x} transform={'translate('+x+' 94)'} d="M0 0h8v59H0z" fill="#bdd8ff"/>)}
    <path d="M161 163v-5h6v-5h126v5h6v5" fill="white"/>
    <path d="M14 163h432m-315 8h198m-254 0h28m250 0h31"/>
  </svg>
}
