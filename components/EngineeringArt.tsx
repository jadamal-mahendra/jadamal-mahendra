import {useId} from 'react';

const mono = 'ui-monospace, SFMono-Regular, Consolas, monospace';
function IsoLayer({y,active=false}:{y:number;active?:boolean}){
  return <g transform={'translate(0 '+y+')'}>
    <path d="M200 18 356 98 200 178 44 98Z" fill={active?'var(--art-accent-soft)':'var(--art-surface)'} stroke="var(--art-line)" strokeWidth="1"/>
    <path d="M44 98v13l156 80v-13ZM200 178v13l156-80V98Z" fill="var(--art-edge)" stroke="var(--art-line)" strokeWidth="1"/>
    <path d="m83 78 156 80m-117-100 156 80m-117-100 156 80M83 118 239 38m-117 100 156-80m-117 100 156-80" stroke="var(--art-line)" opacity=".44" fill="none"/>
    <path d="M200 58 278 98 200 138 122 98Z" fill="none" stroke="var(--art-accent)" strokeWidth={active?1.8:1.1} opacity={active?1:.65}/>
    {[[200,58],[278,98],[200,138],[122,98]].map(([x,z],i)=><circle key={i} cx={x} cy={z} r="3" fill="var(--art-accent)"/>)}
    {active&&<><path d="M200 75 245 98 200 121 155 98Z" fill="var(--art-accent)" opacity=".92"/><path d="M184 98l11 6 20-11" fill="none" stroke="var(--art-surface)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></>}
  </g>
}
export function HeroArt(){
 const id=useId().replace(/:/g,'');
 return <div className="hero-art engineering-hero" aria-hidden="true">
 <div className="art-caption"><span><i className="art-dot"/> SYSTEMS THINKING</span><span>FIG. 01 / CONCEPT</span></div>
 <svg viewBox="0 0 400 402" fill="none" focusable="false">
 <defs><pattern id={id+'dots'} width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="var(--art-line)" opacity=".5"/></pattern><radialGradient id={id+'fade'}><stop stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient><mask id={id+'mask'}><rect width="400" height="402" fill={'url(#'+id+'fade)'}/></mask></defs>
 <rect width="400" height="402" fill={'url(#'+id+'dots)'} mask={'url(#'+id+'mask)'}/>
 <g stroke="var(--art-line)" strokeWidth="1" strokeDasharray="3 5" opacity=".8"><path d="M44 108v154M356 108v154M200 28v154M200 188v154"/></g>
 <IsoLayer y={164}/><IsoLayer y={87} active/><IsoLayer y={10}/>
 <g stroke="var(--art-accent)" strokeWidth="1.3" fill="none"><path d="M200 67v-23h94"/><path d="M122 185H25v33"/><path d="M278 262h93v39"/></g>
 <g fontFamily={mono} fontSize="10" fill="var(--art-text)" letterSpacing=".55"><text x="298" y="39" textAnchor="end">01 / CONTEXT</text><text x="25" y="232">02 / INTELLIGENCE</text><text x="372" y="315" textAnchor="end">03 / DELIVERY</text></g>
 <g transform="translate(40 366)" stroke="var(--art-line)"><path d="M0 0H320M0-4V4M80-3V3M160-4V4M240-3V3M320-4V4"/></g>
 <text x="200" y="389" textAnchor="middle" fontFamily={mono} fontSize="9" letterSpacing="1.2" fill="var(--art-text)">COMPOSE · VALIDATE · DELIVER</text>
 </svg><div className="art-caption art-footer"><span>CONTEXT → ARCHITECTURE → OUTCOMES</span><span>MJ / 01</span></div>
 </div>
}
function Node({x,y,w=76,h=37,label,sub,active=false}:{x:number;y:number;w?:number;h?:number;label:string;sub?:string;active?:boolean}){
 return <g><rect x={x} y={y} width={w} height={h} rx="5" fill={active?'var(--art-accent-soft)':'var(--art-surface)'} stroke={active?'var(--art-accent)':'var(--art-line)'} strokeWidth="1.1"/><text x={x+w/2} y={y+(sub?15:h/2+3)} textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--art-text)">{label}</text>{sub&&<text x={x+w/2} y={y+27} textAnchor="middle" fontFamily={mono} fontSize="7.5" fill="var(--art-muted)">{sub}</text>}</g>
}
function FlowArt(){return <>
 <g stroke="var(--art-line)" strokeWidth="1.5" fill="none"><path d="M88 59h20v-25h20M108 59v51h20M204 34h20v38h18M204 110h20V72M280 91v46H50V78" strokeLinejoin="round"/><path d="m124 30 4 4-4 4m0 68 4 4-4 4m114-42 4 4-4 4M46 82l4-4 4 4" stroke="var(--art-accent)"/></g>
 <Node x={12} y={40} label="Context" sub="requirements"/><Node x={128} y={15} label="Plan" sub="orchestrate" active/><Node x={128} y={91} label="Build" sub="implement" active/><Node x={242} y={53} label="Review" sub="validate"/>
 <text x="164" y="151" textAnchor="middle" fontFamily={mono} fontSize="8" fill="var(--art-muted)">FEEDBACK / ITERATION</text>
 </>}
function DataArt(){return <>
 <g stroke="var(--art-line)" strokeWidth="1.4" fill="none"><path d="M51 50v20h114v14M165 50v34M279 50v20H165M165 121v16M165 137H51v12M165 137H279v12"/><path d="m161 79 4 5 4-5" stroke="var(--art-accent)"/></g>
 {[[12,'Devices'],[127,'Events'],[242,'Sources']].map(([x,label])=><Node key={label} x={Number(x)} y={14} w={78} label={String(label)} sub="ingest"/>)}
 <Node x={108} y={84} w={114} label="Data platform" sub="model / validate" active/>
 <Node x={12} y={149} w={78} h={28} label="Storage"/><Node x={242} y={149} w={78} h={28} label="Insights"/>
 </>}
function RecruitArt(){return <>
 <g stroke="var(--art-line)" strokeWidth="1.4" fill="none"><path d="M89 43h24v44h15M89 131h24V87M204 87h25V43h13M229 87v44h13"/><path d="m124 83 4 4-4 4m114-48 4 4-4 4m0 80 4 4-4 4" stroke="var(--art-accent)"/></g>
 <Node x={13} y={24} label="Role" sub="requirements"/><Node x={13} y={112} label="Profile" sub="evidence"/>
 <Node x={128} y={68} label="Match" sub="AI assist" active/>
 <Node x={242} y={24} label="Review" sub="human"/><Node x={242} y={112} label="Decision" sub="workflow"/>
 </>}
const titles:Record<string,string>={'enterprise-ai-workflows':'AGENT WORKFLOW','industrial-data-architecture':'DATA PIPELINE','ai-recruitment-platform':'ROLE-AWARE WORKFLOW'};
export function CaseArt({slug,index=0,detail=false}:{slug:string;index?:number;detail?:boolean}){
 const id=useId().replace(/:/g,'');
 return <div className={'case-art engineering-case'+(detail?' engineering-detail':'')} aria-hidden="true">
 <div className="art-caption"><span>{titles[slug]||'SYSTEM CONCEPT'}</span><span>0{index+1}</span></div>
 <svg viewBox="0 0 332 190" fill="none" focusable="false" fontFamily="system-ui, sans-serif"><defs><pattern id={id+'grid'} width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" stroke="var(--art-line)" opacity=".24"/></pattern></defs><rect width="332" height="190" fill={'url(#'+id+'grid)'}/>{slug==='enterprise-ai-workflows'?<g transform="translate(0 14)"><FlowArt/></g>:slug==='industrial-data-architecture'?<DataArt/>:<g transform="translate(0 10)"><RecruitArt/></g>}</svg>
 <div className="art-caption art-footer"><span>ILLUSTRATIVE CONCEPT</span><span>↗</span></div>
 </div>
}
