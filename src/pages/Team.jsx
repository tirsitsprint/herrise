import {TEAMS} from '../data.js'
import {img,R,Avatar,Stars,Page} from '../components/ui.jsx'

export function Team({id}){const i=TEAMS.findIndex(t=>t.id===id),t=TEAMS[i]
 if(!t)return <Page title="Team not found" sub=""><a className="btn" href="#teams">All teams</a></Page>
 const ph=p=>p[3]?`/team/${t.id}-${p[3]}.jpg`:'',lead=t.people[0]
 return <><section className="phead tb"><Stars/><div className="wrap tb-in"><div><a href="#teams" className="btn bl back">← All teams</a><span className="eyebrow">Team 0{i+1}</span><h1>{t.name} Team</h1><p>{t.tag}</p></div><div className="frame sm"><img src={img(`/img/${t.id}.jpg`)} alt=""/></div></div></section>
 <div className="wrap sec">
  <R><p className="big">{t.summary}</p></R>
  <R><div className="grid2 gap"><div className="card fill"><h3>Why it matters</h3><p>{t.why}</p></div><div className="card"><h3>Skills developed</h3><div className="chips">{t.skills.map((s,i)=><span className={'tag t'+i%3} key={s}>{s}</span>)}</div></div></div></R>
  <R><h2>Responsibilities</h2></R><div className="grid3">{t.groups.map(([h,b],k)=><R key={h} d={k*100}><div className="card lift"><span className="num">0{k+1}</span><h3>{h}</h3><ul>{b.map(x=><li key={x}>{x}</li>)}</ul></div></R>)}</div>
  <R><h2>Meet the team</h2></R>
  <R><div className="card lead"><Avatar p={ph(lead)} name={lead[0]} size={250} tall/><div><span className="eyebrow">Team Leader</span><h3>{lead[0]}</h3><blockquote className="quote">“{lead[2]}”</blockquote></div></div></R>
  <div className="grid3">{t.people.slice(1).map((p,k)=><R key={p[0]} d={k*120}><div className="card member tilt"><Avatar p={ph(p)} name={p[0]} size={120} sq/><blockquote className="quote sm">“{p[2]}”</blockquote><b>{p[0]}</b><small>{p[1]}</small></div></R>)}</div>
  <R><h2>Explore other teams</h2><div className="chips">{TEAMS.filter(x=>x.id!==id).map((x,i)=><a key={x.id} className={'tag link t'+i%3} href={'#team-'+x.id}>{x.name}</a>)}</div></R></div></>}
