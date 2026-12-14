import Link from 'next/link';
import { CaseCards,Capabilities } from '@/components/Content';
import { HeroArt } from '@/components/EngineeringArt';
import { site,experience } from '@/lib/profile';
import { metadata as pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(site.name,site.description,'/');
export default function Home(){
  const person={ '@context':'https://schema.org','@type':'ProfilePage',mainEntity:{'@type':'Person',name:site.name,url:site.url,description:site.description,sameAs:[site.linkedin,site.github]}};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,'\\u003c')}}/><div className="wrap">
  <section className="hero"><div><p className="eyebrow"><span className="dot"/> ENGINEERING / ARTIFICIAL INTELLIGENCE</p><h1>Building intelligent systems.<br/><em>Leading engineering teams.</em></h1><p className="hero-name">{site.name} <span>— {site.title}</span></p><p className="lede">{site.description}</p><div className="actions"><Link className="button primary" href="/work">Explore my work ↗</Link><Link className="button" href="/lab/ask">Ask my AI assistant</Link></div></div><HeroArt/></section>
  <section className="section"><div className="section-head"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Engineering in practice.</h2></div><Link href="/work">All work ↗</Link></div><CaseCards/></section>
  <section className="section lab-strip"><div><p className="eyebrow">02 / INTERACTIVE AI</p><h2>Explore the evidence.</h2><p>Ask about professional experience or compare a role description with the portfolio's documented capabilities.</p></div><div className="lab-links"><Link href="/lab/ask">Ask Mahendra <span>↗</span></Link><Link href="/lab/role-fit">Recruiter role-fit <span>↗</span></Link></div></section>
  <section className="section"><p className="eyebrow">03 / CAPABILITIES</p><h2>From architecture to delivery.</h2><Capabilities/></section>
  <section className="section"><div className="section-head"><div><p className="eyebrow">04 / EXPERIENCE</p><h2>Professional journey.</h2></div><Link href="/experience">Full experience ↗</Link></div>{experience.map(e=><div key={e.company} className="timeline"><strong>{e.company}</strong><span>{e.title}</span><span>{e.period}</span></div>)}</section>
  <section className="section closing"><p className="eyebrow">05 / CONTACT</p><h2>Let's discuss the next engineering challenge.</h2><Link className="button primary" href="/contact">Get in touch ↗</Link><Link className="text-link" href="/blog">Read technical insights</Link></section>
  </div></>;
}
