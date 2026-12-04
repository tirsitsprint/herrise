import {PILLARS,MVV} from '../data.js'
import {img,R,Stars} from '../components/ui.jsx'
import {Intro} from '../components/Intro.jsx'
import {TeamCards} from '../components/TeamCards.jsx'
import {Founders} from '../components/Founders.jsx'

export function Home(){
 return <>
 <section className="hero"><Stars/><div className="wrap hero-in">
  <div className="hero-t"><span className="eyebrow">A student-led initiative</span><h1>Every girl deserves a chance to <em>rise.</em></h1><p className="mot">Learn. <span>Lead.</span> Rise.</p>
   <div className="row"><a className="btn" href="#teams">Meet our teams</a><a className="btn bl" href="#about">Our story</a></div></div>
  <div className="hero-art"><div className="blob"/><div className="orbit"/><div className="tilt soft"><div className="frame"><img src={img('/img/hero.jpg')} alt="A young Ethiopian woman looking toward the sunrise"/></div></div><span className="chip c1">✦ Learn</span><span className="chip c2">Lead</span><span className="chip c3">Rise ↑</span></div></div></section>
 <section className="wrap sec"><Intro/></section>
 <section className="wrap sec"><R><h2>Four ways we help her rise</h2></R>
  <div className="fan">{PILLARS.map(([a,b],i)=><R key={a} d={i*120}><div className={'pc p'+(i+1)} tabIndex="0"><span className="n">0{i+1}</span><h3>{a}</h3><p>{b}</p></div></R>)}</div></section>
 <section className="band"><div className="wrap sec"><R><h2>Vision, mission &amp; values</h2></R>
  <div className="grid3">{MVV.map(([a,b],i)=><R key={a} d={i*120}><div className={'oval big tilt v'+i}><h3>{a}</h3><p>{b}</p></div></R>)}</div></div></section>
 <section className="wrap sec"><R><h2>Our eight teams</h2></R><TeamCards/></section>
 <section className="band dark"><div className="wrap sec"><R><h2>Words from our founders</h2></R><Founders/></div></section></>}
