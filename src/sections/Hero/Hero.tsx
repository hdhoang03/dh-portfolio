import { ArrowDown, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { personalInfo as me } from '../../data/portfolioData'
import { InteractiveDotGrid } from '../../components/common/InteractiveDotGrid'

function StackArt() {
  return (
    <svg className="stack-art" viewBox="0 0 500 440" aria-hidden="true">
      <defs>
        <linearGradient id="face" x2="1" y2="1">
          <stop stopColor="#163880"/><stop offset=".55" stopColor="#0d2350"/><stop offset="1" stopColor="#1559ab"/>
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#2768ff"/><stop offset=".48" stopColor="#1437a4"/><stop offset=".52" stopColor="#071f59"/><stop offset="1" stopColor="#168dea"/>
        </linearGradient>
        <path id="plate" d="M84 130L232 53Q250 44 268 53L416 130Q434 140 416 150L268 227Q250 236 232 227L84 150Q66 140 84 130Z"/>
        <pattern id="mesh" width="42" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 0L42 22M0 22L42 0" stroke="#76c5ff" opacity=".23" strokeWidth=".8"/>
        </pattern>
      </defs>
      <g fill="none" stroke="#418cff" opacity=".5">
        <use href="#plate" transform="translate(-63 186) scale(1.25 1)" strokeDasharray="4 5"/>
        {[90,250,410].map(x=><path key={x} d={`M${x} 60v300`} strokeDasharray="3 6"/>)}
      </g>
      {[145,73,0].map(y=><g key={y} transform={`translate(0 ${y})`}>
        <path d="M75 140v20q0 6 9 11l148 77q18 9 36 0l148-77q9-5 9-11v-20" fill="url(#edge)" stroke="#488fff"/>
        <use href="#plate" fill="url(#face)" stroke="#75dfff" strokeWidth="2"/>
        <use href="#plate" fill="url(#mesh)"/>
        <path d="M98 165l42 22" stroke="#59eaff" strokeWidth="3" strokeLinecap="round"/>
        {[0,1,2].map(i=><circle key={i} cx={393-i*10} cy={172+i*5} r="2.5" fill="#78ffff"/>)}
      </g>)}
      <path d="M211 117l-44 23 44 23m78-46 44 23-44 23m-19-59-40 72" stroke="#dafbff" fill="none" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round"/>
      {['React','Spring Boot','Redis'].map((label,i)=><g key={label} transform={['translate(329 47)','translate(4 228)','translate(351 335)'][i]}>
        <rect width={i===1?134:94} height="34" rx="8" fill="#0a1933" stroke="#3864a3"/>
        <circle cx="16" cy="17" r="3" fill="#56daff"/><text x="28" y="22" fill="#d4eaff" fontFamily="monospace" fontSize="14">{label}</text>
      </g>)}
    </svg>
  )
}

export function Hero() {
  return (
    <section id="hero">
      <InteractiveDotGrid />
      <div className="intro">
        <div>
          <div className="availability">Available for opportunities</div>
          <h1>{me.name}<span>.</span></h1>
          <h2 className="gradient-text">{me.title}</h2>
          <p>I build web applications with Java, Spring Boot and React, from real-time messaging to music streaming.</p>
          <div className="actions">
            <a href="#projects">View projects <ArrowDown size={17}/></a>
            <a href={me.cv} target="_blank" rel="noreferrer">View CV <ArrowUpRight size={17}/></a>
          </div>
          <div className="profiles">
            <a href={me.github} aria-label="GitHub"><i className="devicon-github-original"/> GitHub</a>
            <a href={me.linkedin} aria-label="LinkedIn"><i className="devicon-linkedin-plain"/> LinkedIn</a>
            <a href={'mailto:'+me.email}><Mail size={16}/> Email</a>
          </div>
          <small className="flex items-center gap-2 mt-4"><MapPin size={14}/>{me.location}</small>
        </div>
        <StackArt/>
      </div>
    </section>
  )
}
