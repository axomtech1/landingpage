import { FormEvent, useId, useRef, useState } from 'react'
import { Mail, UserRound, Building2, Phone, ChevronDown, Layers, GraduationCap, BriefcaseBusiness } from 'lucide-react'
import { services } from './Showcase'
import { validateLeadForm } from './lib/leadService'
import type { LeadFormData, OrganizationType } from './types/lead'

const organizations: Record<OrganizationType,string> = {
  school:'School (K–12)', college:'College', university:'University',
  sme:'Business / SME', enterprise:'Enterprise', other:'Other'
}

const fields = [
  ['fullName','Your name','text','name',UserRound,'Full name'],
  ['organizationName','Organization','text','organization',Building2,'Organization name'],
  ['email','Email','email','email',Mail,'you@example.com'],
  ['phone','Phone','tel','tel',Phone,'Phone number'],
  ['message','Project brief','textarea','off',null,'What would you like to build?']
] as const
const options = [{id:'education-erp',title:'Education ERP & CRM'},...services]
export function Inquiry({modules,initial,modal=false,standalone=false}:{modules:string[],initial:string,modal?:boolean,standalone?:boolean}){
  const home = !modal && !standalone
  const organizationType = <label className={home ? undefined : "wide"}>Organization type<select name="orgType">{Object.entries(organizations).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
  const Heading = standalone ? 'h2' : 'h3'
  const [interest,choose] = useState(initial)
  const [errors,setErrors] = useState<Record<string,string>>({})
  const [status,setStatus] = useState<'idle'|'sending'|'sent'|'failed'>('idle')
  const [fallback,setFallback] = useState('')
  const sending = useRef(false)
  const prefix = useId()
  const summary = useRef<HTMLDivElement>(null)
  const demo = interest==='education-erp'
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    if(sending.current || status==='sent') return
    const data = Object.fromEntries(new FormData(e.currentTarget)) as unknown as LeadFormData
    const issues = validateLeadForm(data)
    setErrors(issues)
    if(Object.keys(issues).length){
      requestAnimationFrame(()=>summary.current?.focus())
      return
    }
    const title = options.find(s=>s.id===interest)?.title
    const subject = (demo?'Demo request':'Project inquiry')+' — '+title
    const body = [data.message,'',data.fullName,data.organizationName,organizations[data.orgType],data.email,data.phone]
    if(demo && modules.length)body.push('Modules: '+modules.join(', '))
    setFallback('mailto:contact@axomtech.co.in?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.join('\r\n')))
    sending.current=true
    setStatus('sending')
    const controller = new AbortController()
    const timeout = window.setTimeout(()=>controller.abort(),15000)
    try {
      const response = await fetch('/api/inquiry.php',{
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...data,selectedModules:demo?modules:[]}),
        signal:controller.signal
      })
      if(!response.ok || (await response.json()).success!==true) throw new Error('Request not confirmed')
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      sending.current=false
      window.clearTimeout(timeout)
    }
  }
  function field([name,label,type,autoComplete,Icon,placeholder]:typeof fields[number]){
    const props={name,id:prefix+name,required:true,autoComplete,'aria-invalid':!!errors[name],'aria-describedby':errors[name]?prefix+name+'-error':undefined}
    return <label key={name} className={name==='message'?'wide':''}>{label}
      {type==='textarea'?<textarea {...props} rows={3} maxLength={750} placeholder={demo?'Which workflows would you like to see in the demo?':placeholder}/>:
        <span className="field-input"><Icon aria-hidden="true"/><input {...props} type={type} placeholder={placeholder} maxLength={100}/></span>}
      {errors[name]&&<small id={prefix+name+'-error'}>{errors[name]}</small>}
    </label>
  }
  return <form className={home ? 'home-inquiry' : undefined} noValidate onSubmit={submit} onChange={e=>{
    setStatus('idle')
    const name=(e.target as HTMLInputElement).name
    if(errors[name])setErrors(old=>{const next={...old};delete next[name];return next})
  }}>
    <Heading className="wide inquiry-title" id={modal?'title':undefined}>{demo?<GraduationCap aria-hidden="true"/>:<BriefcaseBusiness aria-hidden="true"/>}{demo?'Request a demo':'Start a project'}</Heading>
    <fieldset disabled={status==='sending'} className="inquiry-fields">
    {!!Object.keys(errors).length&&<div className="wide issues" tabIndex={-1} ref={summary}>Please check {fields.filter(([k])=>errors[k]).map(([k,label])=><button type="button" key={k} onClick={()=>document.getElementById(prefix+k)?.focus()}>{label}</button>)}</div>}
    <label className={home ? undefined : "wide"}>Interested in<select name="primaryInterest" value={interest} onChange={e=>choose(e.target.value)}>
      {options.map(s=><option value={s.id} key={s.id}>{s.title}</option>)}
    </select></label>
    {home && organizationType}
    {demo&& !standalone &&<details className="wide"><summary><Layers aria-hidden="true"/>{modules.length} {modules.length===1?'module':'modules'} selected<ChevronDown aria-hidden="true"/></summary>{modules.join(' · ')||'General platform demo'}</details>}
    {fields.slice(0,4).map(field)}
    {!home && organizationType}
    {field(fields[4])}
    </fieldset>
    <div className="wide hint" role="status">
      {status==='idle' && 'All fields are required. Your request goes to contact@axomtech.co.in.'}
      {status==='sending' && 'Sending your request…'}
      {status==='sent' && 'Thank you. Your request was accepted for delivery to AxomTech.'}
      {status==='failed' && <>We couldn’t confirm delivery. Try again or <a href={fallback}>open a draft in your email app</a> and send it to contact@axomtech.co.in.</>}
    </div>
    <button disabled={status==='sending'||status==='sent'} className="btn wide"><Mail/> {status==='sending'?'Sending…':status==='sent'?'Request sent':demo?'Send demo request':'Send project inquiry'}</button>
  </form>
}
