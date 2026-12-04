import {SOCIAL,PHONE,EMAIL,LOCATION,FORM_URL} from '../data.js'
import {R,Page} from '../components/ui.jsx'
import {SV} from '../components/Footer.jsx'

const LBL={whatsapp:'WhatsApp',telegram:'Telegram',instagram:'Instagram',tiktok:'TikTok',linkedin:'LinkedIn'}

export function Contact(){return <Page title="Contact" sub="We would love to hear from you.">
 <div className="grid4">
  <R><a className="card ct lift" href={'tel:'+PHONE.replace(/\s/g,'')}><div className="ico">📞</div><small>Call us</small><h3>{PHONE}</h3></a></R>
  <R d={70}><a className="card ct lift" href={'mailto:'+EMAIL}><div className="ico">✉️</div><small>Email us</small><h3 className="em">{EMAIL}</h3></a></R>
  <R d={140}><a className="card ct lift" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/'+encodeURIComponent(LOCATION)}><div className="ico">📍</div><small>Find us</small><h3>{LOCATION}</h3></a></R>
  <R d={200}><a className="card ct fill lift" target="_blank" rel="noreferrer" href={FORM_URL}><div className="ico">📝</div><small>Register</small><h3>Join HerRise</h3><span className="btn bl">Open the form →</span></a></R></div>
 <R><h2>Follow us</h2><div className="socrow">{Object.keys(SV).map(k=><a key={k} href={SOCIAL[k]} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" fill="currentColor"><path d={SV[k]}/></svg>{LBL[k]}</a>)}</div></R></Page>}
