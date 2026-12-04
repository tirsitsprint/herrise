import {OPP_TYPES,OPP_PILLARS} from '../data.js'
import {R,Page} from '../components/ui.jsx'

export function Opportunities(){return <Page title="Opportunities" sub="How HerRise connects members with growth opportunities.">
 <div className="grid4">{OPP_TYPES.map(([i,n,d],k)=><R key={n} d={k%4*80}><div className="card lift leaf"><div className="ico">{i}</div><h3>{n}</h3><p>{d}</p></div></R>)}</div>
 <R><h2>How the Opportunity Team helps</h2></R><div className="grid3">{OPP_PILLARS.map(([a,b],k)=><R key={a} d={k*100}><div className="card lift fill"><span className="num">0{k+1}</span><h3>{a}</h3><p>{b}</p></div></R>)}</div>
 <R><a className="btn bl" href="#team-opportunity">Meet the Opportunity Team</a></R></Page>}
