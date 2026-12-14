import Link from 'next/link';
import type { ReactNode } from 'react';
import { cases,capabilities } from '@/lib/profile';
import { CaseArt } from './EngineeringArt';
export function Intro({eyebrow,title,children}:{eyebrow:string,title:string,children:ReactNode}){return <div className="intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><div className="lede">{children}</div></div>}
export function CaseCards(){return <div className="case-grid">{cases.map((c,i)=><Link className="case-card" key={c.slug} href={'/work/'+c.slug}><CaseArt slug={c.slug} index={i}/><div className="case-copy"><p className="eyebrow">{c.label}</p><h3>{c.title}</h3><p>{c.summary}</p><div className="case-skills">{c.skills.slice(0,3).map(s=><span key={s}>{s}</span>)}</div><div className="case-action">Explore case study <span aria-hidden="true">↗</span></div></div></Link>)}</div>}
export function Capabilities(){return <div className="cap-grid">{capabilities.map((c,i)=><article key={c.title}><span className="number" aria-hidden="true">0{i+1}</span><h3>{c.title}</h3><p>{c.text}</p></article>)}</div>}
