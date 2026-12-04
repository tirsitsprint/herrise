import {FOUNDERS} from '../data.js'
import {R,Avatar} from './ui.jsx'

export function Founders(){return <div className="grid3">{FOUNDERS.map(([n,r,q,p],i)=><R key={n} d={i*150}><div className="card founder tilt"><Avatar p={p} name={n} size={240} tall/><blockquote className="quote">“{q}”</blockquote><b>{n}</b><small>{r}</small></div></R>)}</div>}
