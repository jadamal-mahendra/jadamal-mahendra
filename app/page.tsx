import Link from 'next/link';
import {CaseCards,Capabilities} from '@/components/Content';
import {HeroArt} from '@/components/EngineeringArt';
import {site,experience,projects} from '@/lib/profile';
import {publicHighlights} from '@/lib/professional';
import {posts} from '@/lib/blog';
import {metadata as pageMetadata} from '@/lib/seo';
export const metadata=pageMetadata(site.name,site.description,'/');

const focus=[{label:'Applied AI',value:'Agents & knowledge systems'},{label:'Engineering',value:'Enterprise platforms & APIs'},{label:'Leadership',value:'Architecture & delivery'}];
function SectionHeading({index,title,description,href,action}:{index:string;title:string;description?:string;href?:string;action?:string}){
 return <div className="home-section-heading"><div><p className="eyebrow"><span className="section-index">{index}</span> {title}</p>{description&&<h2>{description}</h2>}</div>{href&&<Link className="section-link" href={href}>{action}<span aria-hidden="true">↗</span></Link>}</div>;
}
export default function Home(){
 const person={'@context':'https://schema.org','@type':'ProfilePage',mainEntity:{'@type':'Person',name:site.name,url:site.url,description:site.description,jobTitle:site.title,sameAs:[site.linkedin,site.github]}};
 const insights=posts().slice(0,3);
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,'\\u003c')}}/>
 <div className="wrap home">
 <section className="hero home-hero">
  <div className="hero-main">
   <p className="identity-line"><span className="identity-mark">MJ</span><span><strong>{site.name}</strong><span className="identity-location">ENGINEERING LEADERSHIP / PUNE, INDIA</span></span></p>
   <h1>AI engineering.<br/>Enterprise architecture.<br/><em>Technical leadership.</em></h1>
   <p className="hero-description">I build intelligent software systems and lead their delivery — connecting applied AI, full-stack engineering and business requirements to create practical enterprise solutions.</p>
   <div className="hero-keywords"><span>Agentic AI</span><span>System design</span><span>Full-stack engineering</span></div>
   <div className="actions"><Link className="button primary" href="/work">Explore selected work <span aria-hidden="true">↗</span></Link><Link className="button" href="/recruiters">For recruiters <span aria-hidden="true">→</span></Link></div>
   <div className="hero-social"><a href={site.linkedin}>LinkedIn ↗</a><a href={site.github}>GitHub ↗</a><Link href="/contact">Get in touch ↗</Link></div>
  </div>
  <div className="hero-visual"><HeroArt/><div className="visual-caption"><span>001 — INTELLIGENT SYSTEMS</span><span>Original concept artwork</span></div></div>
 </section>
 <div className="focus-strip" aria-label="Professional focus">{focus.map(f=><div key={f.label}><p>{f.label}</p><strong>{f.value}</strong></div>)}</div>
 <section className="audience-gateway" aria-label="Choose your visitor journey"><Link href="/recruiters" className="gateway-card"><p className="eyebrow">FOR RECRUITERS</p><h2>Evaluate my experience.</h2><p>Résumé, technical evidence, professional history and AI role-fit analysis.</p><span className="gateway-action">Open recruiter hub ↗</span></Link><Link href="/consulting" className="gateway-card"><p className="eyebrow">PROJECT COLLABORATION</p><h2>Discuss an engineering challenge.</h2><p>AI solutions, architecture, enterprise applications and technical delivery.</p><span className="gateway-action">Explore collaboration ↗</span></Link></section><section className="home-section highlights-section"><SectionHeading index="01" title="Engineering scope" description="Documented contributions."/><div className="highlight-grid">{publicHighlights.map(h=><Link href={h.href} className="highlight-card" key={h.label}><strong>{h.value}</strong><h3>{h.label}</h3><p>{h.context}</p></Link>)}</div><p className="small">Previously documented scope indicators, not independently verified outcomes.</p></section><section className="home-section" id="work">
 <SectionHeading index="02" title="Selected work" description="Engineering complex systems." href="/work" action="All case studies"/>
 <p className="section-description">Selected examples of applied AI, data engineering and enterprise software — with an emphasis on the problem, technical approach and delivery.</p>
 <CaseCards/>
 </section>
 <section className="home-section home-lab" id="ai-lab">
 <div className="lab-intro"><p className="eyebrow"><span className="section-index">03</span> INTERACTIVE AI LAB</p><h2>Explore my experience through AI.</h2><p>Go beyond a static résumé. Explore documented experience or compare a role against the professional evidence in this portfolio.</p><Link className="section-link" href="/lab">Explore AI Lab <span aria-hidden="true">↗</span></Link></div>
 <div className="lab-tool-grid">
 <Link href="/lab/ask" className="lab-tool"><div className="tool-symbol" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M5 6h22v16H15l-7 5v-5H5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M10 12h12M10 16h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg></div><h3>Ask Mahendra</h3><p>Explore skills, architecture and professional experience.</p><span className="tool-action">Open assistant ↗</span></Link>
 <Link href="/lab/role-fit" className="lab-tool"><div className="tool-symbol" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><rect x="6" y="4" width="20" height="24" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="m10 12 2 2 4-4m-6 10 2 2 4-4M19 12h3m-3 8h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></div><h3>Recruiter role-fit</h3><p>Compare a job description with documented capabilities.</p><span className="tool-action">Assess a role ↗</span></Link>
 </div></section>
 <section className="home-section" id="expertise"><SectionHeading index="04" title="Expertise" description="What I bring to engineering teams." href="/expertise" action="Skills & evidence"/><Capabilities/></section>
 <section className="home-section" id="experience"><SectionHeading index="05" title="Professional experience" description="A career built around delivery." href="/experience" action="Full experience"/>
 <div className="career-grid">{experience.map((e,i)=><article key={e.company} className="career-card"><p className="career-period">{e.period}</p><h3>{e.company}</h3><p className="career-role">{e.title}</p><p>{e.summary}</p><div className="tags">{e.skills.slice(0,3).map(s=><span className="tag" key={s}>{s}</span>)}</div></article>)}</div></section>
 <section className="home-section" id="projects"><SectionHeading index="06" title="Independent work" description="Building beyond the day job." href="/projects" action="All personal projects"/><div className="project-grid">{projects.map(p=><article className="home-project" key={p.name}><p className="project-status">{p.status}</p><h3>{p.name}</h3><p>{p.summary}</p></article>)}</div></section>
 {insights.length>0&&<section className="home-section" id="insights"><SectionHeading index="07" title="Technical insights" description="Writing about engineering." href="/blog" action="Browse the archive"/><div className="insight-grid">{insights.map(p=><Link href={'/blog/'+p.slug} key={p.slug} className="insight-card"><p className="eyebrow">{p.tags[0]||'ENGINEERING'} · {p.date.slice(0,4)}</p><h3>{p.title}</h3><span>Read article ↗</span></Link>)}</div></section>}
 <section className="home-section contact-band"><div><p className="eyebrow">08 / CONNECT</p><h2>Let's build something meaningful.</h2><p>AI engineering, enterprise architecture, technical leadership and collaboration.</p></div><div className="contact-actions"><Link className="button primary" href="/contact">Get in touch ↗</Link><a className="button" href={site.linkedin}>LinkedIn ↗</a></div></section>
 </div></>;
}
