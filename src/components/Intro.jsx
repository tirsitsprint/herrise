import {TEAMS,PILLARS,VALUES} from '../data.js'
import {R,Count} from './ui.jsx'

export function Intro(){return <div className="intro"><R><span className="eyebrow">Introduction</span><h2>Meet HerRise Ethiopia</h2>
 <p className="big">HerRise Ethiopia is a student-led initiative that empowers girls and young women to learn, lead, connect and create positive change. Through education, mentorship, leadership, innovation, technology and research, we help every girl discover her potential and rise.</p></R>
 <div className="stats">{[[TEAMS.length,'Teams'],[PILLARS.length,'Pillars'],[VALUES.length,'Core values']].map(([n,l],i)=><R key={l} d={i*150}><div className={'stat s'+i}><b><Count to={n}/></b><span>{l}</span></div></R>)}</div></div>}
