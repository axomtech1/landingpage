import { useId } from 'react'
import { CodeXml, Cloud, Database, Globe, MousePointer2, Smartphone, Workflow, PenTool, Layers, Check, Server, Braces, Monitor, Palette, Bell } from 'lucide-react'

export const serviceIcons = [
  [Globe, CodeXml, MousePointer2],
  [Smartphone, Bell, Check],
  [Workflow, Database, Braces],
  [PenTool, Palette, MousePointer2],
  [Cloud, Server, Database],
  [Layers, Monitor, Smartphone]
]

export function ServiceArt({index}:{index:number}) {
  const [Main, Left, Right] = serviceIcons[index]
  const prefix = useId()
  return <svg viewBox="0 0 480 190" className="service-art" aria-hidden="true">
    <defs>
      <linearGradient id={prefix+'panel'} x2="1" y2="1">
        <stop stopColor="#337cff"/><stop offset=".65" stopColor="#10399d"/><stop offset="1" stopColor="#071f58"/>
      </linearGradient>
      <linearGradient id={prefix+'rim'} x2="1" y2="1">
        <stop stopColor="#ecffff"/><stop offset=".65" stopColor="#51bfff"/><stop offset="1" stopColor="#3869ff"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="#609fff" strokeOpacity=".35">
      {[174,202,230].map(r=><ellipse key={r} cx="240" cy="98" rx={r} ry={r*.29} transform="rotate(-10 240 98)"/>)}
      <path className="signal" stroke="#78eeff" strokeWidth="2" d="M8 136H77L142 71H343L392 120H472"/>
    </g>
    <g className="device" stroke={'url(#'+prefix+'rim)'} strokeWidth="1.4">
      <g transform="translate(240 93) skewY(-7)">
        {index===1 ? <>
          <rect x="-42" y="-80" width="84" height="160" rx="16" fill={'url(#'+prefix+'panel)'}/>
          <path d="M-13 -69H13M-10 69H10" stroke="white" strokeWidth="3"/>
        </> : index===5 || index===4 ? <>
          {[40,20,0].map(y=><path key={y} transform={'translate(0 '+(y-18)+')'} d="M-107 0L0 -54 107 0 0 54Z" fill={'url(#'+prefix+'panel)'}/>)}
        </> : <>
          <rect x="-104" y="-52" width="198" height="128" rx="10" fill="#102867"/>
          <rect x="-94" y="-62" width="198" height="128" rx="10" fill={'url(#'+prefix+'panel)'}/>
          <path d="M-94 -42H104"/>
          {[-81,-73,-65].map(x=><circle key={x} cx={x} cy="-52" r="2" fill="white"/>)}
          {index===2 && [18,31,44].map((h,i)=><rect key={h} x={52+i*12} y={44-h} width="7" height={h} fill="#62e4ff"/>)}
          {index===3 && ['#36caff','#ffbd73','#ff8ea0'].map((color,i)=><circle key={color} cx="72" cy={i*23-16} r="9" fill={color}/>)}
        </>}
        <Main x="-27" y={index>=4?-47:-19} size={56} color="white" strokeWidth={1.4}/>
      </g>
    </g>
    {[Left,Right].map((Glyph,i)=><g key={i} transform={i?'translate(367 125) rotate(9)':'translate(112 65) rotate(-9)'}>
      <g className="satellite">
        <rect x="-27" y="-27" width="54" height="54" rx="13" fill={'url(#'+prefix+'panel)'} stroke={'url(#'+prefix+'rim)'}/>
        <Glyph x="-14" y="-14" size={28} color="#c3faff"/>
      </g>
    </g>)}
  </svg>
}
