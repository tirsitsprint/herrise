import {useState,useEffect} from 'react'
import {Logo} from './ui.jsx'

export function Nav({route,theme,setTheme}){const[open,setOpen]=useState(false),[sc,setSc]=useState(false)
 useEffect(()=>{const f=()=>setSc(scrollY>20);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
 const L=[['home','Home'],['about','About'],['teams','Teams'],['opportunities','Opportunities'],['contact','Contact']]
 return <header className={'nav'+(sc?' sc':'')}><a href="#home" className="brand"><Logo h={42}/><b>HerRise</b></a>
  <nav id="primary-navigation" className={open?'open':''} onClick={()=>setOpen(false)}>{L.map(([h,t])=><a key={h} href={'#'+h} className={route===h||(h==='teams'&&route.startsWith('team-'))?'act':''}>{t}</a>)}</nav>
  <button className="tg" aria-label="Toggle dark mode" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'☀':'☾'}</button>
  <button className="burger" type="button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button></header>}
