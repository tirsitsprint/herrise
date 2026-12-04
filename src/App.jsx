import {useState,useEffect} from 'react'
import {Nav} from './components/Nav.jsx'
import {Footer} from './components/Footer.jsx'
import {Home} from './pages/Home.jsx'
import {About} from './pages/About.jsx'
import {Teams} from './pages/Teams.jsx'
import {Team} from './pages/Team.jsx'
import {Contact} from './pages/Contact.jsx'
import {useRoute} from './useRoute.js'
import {Opportunities} from './pages/Opportunities.jsx'

export default function App(){const r=useRoute()
 const[theme,setTheme]=useState(()=>{let s;try{s=localStorage.getItem('hr-theme')}catch(e){}return s||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('hr-theme',theme)}catch(e){}},[theme])
 useEffect(()=>{const mv=e=>{const t=e.target.closest&&e.target.closest('.tilt');if(!t)return;const b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;t.style.setProperty('--ry',x*14+'deg');t.style.setProperty('--rx',-y*14+'deg');t.style.setProperty('--mx',(x+.5)*100+'%');t.style.setProperty('--my',(y+.5)*100+'%')},lv=e=>{const t=e.target.closest&&e.target.closest('.tilt');if(t&&!t.contains(e.relatedTarget)){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}};addEventListener('pointermove',mv);addEventListener('pointerout',lv);return()=>{removeEventListener('pointermove',mv);removeEventListener('pointerout',lv)}},[])
 const page=r==='contact'?<Contact/>:r==='about'?<About/>:r==='teams'?<Teams/>:r.startsWith('team-')?<Team id={r.slice(5)}/>:r==='opportunities'?<Opportunities/>:<Home/>
 return <><Nav route={r} theme={theme} setTheme={setTheme}/><main key={r} className="page">{page}</main><Footer/></>}
