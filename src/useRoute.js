import {useState,useEffect} from 'react'

export function useRoute(){const g=()=>location.hash.slice(1)||'home';const[r,s]=useState(g())
 useEffect(()=>{const f=()=>{s(g());scrollTo({top:0})};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return r}
