import './styles/hero-concepts.css'

const choice = new URLSearchParams(location.search).get('hero')
type Variant = 'glass' | 'minimal' | 'motion'
export const heroConcept = choice === 'glass' || choice === 'minimal' ? choice : 'motion'

const particles = [[56,255,4],[135,196,7],[207,81,3],[473,94,6],[531,145,3],[646,164,5],[628,323,7],[589,367,3],[324,435,5],[234,489,3],[101,514,6]]

function LightTrails(){
  return <g fill="none" strokeLinecap="round">
    {[-1,0,1].map(i=><g key={i} transform={`translate(0 ${i*16})`}>
      <path id={`sweep${i}`} d="M-12 467C138 615 496 76 723 237" stroke="url(#signal)" strokeWidth="2" opacity=".55"/>
      <use href={`#sweep${i}`} className="light-streak" stroke="url(#signal)" strokeWidth="5" style={{animationDelay:i*1.1+'s'}}/>
    </g>)}
    {particles.map(([x,y,r],i)=><circle key={x} cx={x} cy={y} r={r} fill={i%2?'#1260fe':'#00b8ff'} className="spark" style={{animationDelay:-i*.47+'s'}}/>)}
  </g>
}

export function HeroConcept({variant}:{variant:Variant}){
  const glass = variant==='glass'
  const motion = variant==='motion'
  return <div aria-hidden="true" className={'concept concept-'+variant}>
    <svg viewBox="0 0 700 560" width="700" height="560">
      <defs>
        {/* Isolate the original A above the tagline, excluding the adjoining wordmark. */}
        <clipPath id="symbol-crop"><path d="M0 40H690V238H646V485H0Z"/></clipPath>
        <g id="brand-face" clipPath="url(#symbol-crop)">
          <image href="/assets/logos/axomtech-color-transparent.png" x="-70" y="-160" width="1592" height="988"/>
        </g>
        <linearGradient id="signal">
          <stop stopColor="#004cff" stopOpacity="0"/><stop offset=".12" stopColor="#00caff"/>
          <stop offset=".5" stopColor="#064aff"/><stop offset=".88" stopColor="#009aff"/>
          <stop offset="1" stopColor="#185aff" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="polish" x2=".9" y2=".4">
          <stop stopColor="#fff" stopOpacity=".05"/><stop offset=".36" stopColor="#fff" stopOpacity=".03"/>
          <stop offset=".48" stopColor="#fff" stopOpacity=".42"/><stop offset=".5" stopColor="#fff" stopOpacity=".06"/>
          <stop offset=".8" stopColor="#7edfff" stopOpacity=".2"/><stop offset="1" stopColor="#fff" stopOpacity="0"/>
        </linearGradient>
        <mask id="brand-alpha" style={{maskType:'alpha'}}><use href="#brand-face"/></mask>
      </defs>
      {motion && <LightTrails/>}
      <g className="concept-symbol">
        {glass && <g mask="url(#brand-alpha)" transform="translate(0 14)">
          <rect width="700" height="520" fill="url(#signal)"/>
        </g>}
        <use href="#brand-face" className="concept-face"/>
        {glass && <rect width="700" height="520" fill="url(#polish)" mask="url(#brand-alpha)"/>}
      </g>
      {motion && <path className="light-streak" d="M42 428C161 536 494 124 666 219" stroke="#b5faff" strokeWidth="4" strokeLinecap="round" fill="none"/>}
    </svg>
  </div>
}
