'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
export function Header() {
  const [open,setOpen]=useState(false),[dark,setDark]=useState(false);
  const path=usePathname();
  useEffect(()=>{const v=localStorage.getItem('portfolio-theme'); const d=v==='dark'||(!v&&window.matchMedia('(prefers-color-scheme: dark)').matches);setDark(d);document.documentElement.dataset.theme=d?'dark':'light';},[]);
  function theme(){const d=!dark;setDark(d);document.documentElement.dataset.theme=d?'dark':'light';localStorage.setItem('portfolio-theme',d?'dark':'light');}
  const nav=[['Work','/work'],['AI Lab','/lab'],['Expertise','/expertise'],['Experience','/experience'],['Insights','/blog'],['Recruiters','/recruiters']];
  return <header className="header"><div className="nav wrap"><Link className="brand" href="/" onClick={()=>setOpen(false)} aria-label="Jadamal Mahendra home"><span className="brand-monogram">MJ<span>.</span></span><span className="brand-name">Jadamal Mahendra<small>AI &amp; Engineering</small></span></Link><button className="menu" aria-expanded={open} aria-controls="site-navigation" onClick={()=>setOpen(!open)}>Menu</button><nav id="site-navigation" className={open?'navlinks open':'navlinks'} aria-label="Primary">{nav.map(([n,p])=><Link key={p} href={p} aria-current={path===p||path.startsWith(p+'/')?'page':undefined} onClick={()=>setOpen(false)}>{n}</Link>)}<Link className="nav-resume" href="/consulting" onClick={()=>setOpen(false)}>Work with me ↗</Link></nav><button className="theme" aria-label={dark?'Use light theme':'Use dark theme'} onClick={theme}>{dark?'☀':'◐'}</button></div></header>;
}
export function Footer(){return <footer className="wrap footer"><div><strong>Jadamal Mahendra</strong><p>Engineering · AI · Leadership</p></div><nav aria-label="Footer"><Link href="/recruiters">Recruiters</Link><Link href="/consulting">Work with me</Link><Link href="/projects">Projects</Link><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><a href="https://github.com/jadamal-mahendra">GitHub ↗</a></nav></footer>}
