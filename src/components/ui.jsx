import {useState,useEffect,useRef} from 'react'

export const img=p=>(window.__IMG&&window.__IMG[p])||p

export const ini=n=>n.split(' ').map(w=>w[0]).join('').slice(0,2)

export function R({children,d=0}){const ref=useRef(),[on,setOn]=useState(false)
 useEffect(()=>{const o=new IntersectionObserver(([e])=>e.isIntersecting&&(setOn(true),o.disconnect()),{threshold:.12});o.observe(ref.current);return()=>o.disconnect()},[])
 return <div ref={ref} className={'reveal'+(on?' in':'')} style={{transitionDelay:d+'ms'}}>{children}</div>}

export function Avatar({p,name,size=120,sq,tall}){const[bad,setBad]=useState(!p)
 const st={width:size,height:tall?size*1.3:sq?size*1.1:size,borderRadius:sq?24:'50%',fontSize:size/3}
 return bad?<div className="avatar" style={st}>{ini(name)}</div>:<img className="avatar" style={st} src={img(p)} alt={name} onError={()=>setBad(true)}/>}

export const Logo=({h=44,chip})=><img src={img('/logo.jpg')} alt="HerRise Ethiopia" style={{height:h}} className={'logo'+(chip?' chip-logo':'')} onError={e=>e.target.style.display='none'}/>

export function Stars(){return <div className="stars" aria-hidden>{Array.from({length:14},(_,i)=><span key={i} style={{left:(i*61%100)+'%',animationDelay:i*.8+'s',animationDuration:7+i%5*2+'s',fontSize:10+i%4*6}}>✦</span>)}</div>}

export function Count({to}){const ref=useRef(),[n,setN]=useState(0)
 useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();let k=0;const t=setInterval(()=>{k++;setN(k);if(k>=to)clearInterval(t)},140)},{threshold:.5});o.observe(ref.current);return()=>o.disconnect()},[to])
 return <span ref={ref}>{n}</span>}

export const Page=({title,sub,children})=><><section className="phead"><Stars/><div className="wrap"><h1>{title}</h1><p>{sub}</p></div></section><div className="wrap sec">{children}</div></>
