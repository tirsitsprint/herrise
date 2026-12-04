import {TEAMS} from '../data.js'
import {img,R} from './ui.jsx'

export function TeamCards(){return <div className="grid8">{TEAMS.map((t,i)=><R key={t.id} d={i%4*90}><a href={'#team-'+t.id} className={'tcard tilt h'+((i+Math.floor(i/4))%4)}><img src={img(`/img/${t.id}.jpg`)} alt={t.name+' team'}/><div className="info"><h3><b>0{i+1}</b>{t.name}</h3><span className="vt">View team <i>→</i></span></div></a></R>)}</div>}
