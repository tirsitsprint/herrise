import {ABOUT,VALUES,WHAT,GOALS,ROLES} from '../data.js'
import {R,Page} from '../components/ui.jsx'
import {Intro} from '../components/Intro.jsx'
import {Founders} from '../components/Founders.jsx'

export function About(){return <Page title="About HerRise" sub="A student-led initiative empowering girls to learn, lead, and rise.">
 <Intro/>
 <div className="grid2 gap">{['Vision','Mission'].map((k,i)=><R key={k} d={i*120}><div className="card lift fill leaf"><h3>Our {k}</h3><p>{ABOUT[k]}</p></div></R>)}</div>
 <R><h2>Our core values</h2></R><div className="grid3">{VALUES.map(([a,b],i)=><R key={a} d={i%3*90}><div className={'oval tilt v'+(i%3)+(i%2?' morph':'')}><h3>{a}</h3><p>{b}</p></div></R>)}</div>
 <R><h2>What we do</h2></R><div className="chips">{WHAT.map((w,i)=><span className={'tag t'+i%3} key={w}>{w}</span>)}</div>
 <R><h2>How our teams work</h2><p className="sub">Eight specialized teams, each led by three roles.</p></R>
 <div className="grid3">{ROLES.map(([a,b],i)=><R key={a} d={i*100}><div className="card lift arch"><span className="num">0{i+1}</span><h3>{a}</h3><p>{b}</p></div></R>)}</div>
 <R><h2>Our future goals</h2></R><div className="grid2">{GOALS.map((x,i)=><R key={x} d={i%2*80}><div className="goal"><span>{i+1}</span>{x}</div></R>)}</div>
 <R><h2>Words from our founders</h2></R><Founders/></Page>}
