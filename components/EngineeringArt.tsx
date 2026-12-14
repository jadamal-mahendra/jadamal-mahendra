import {useId} from 'react';

const mono = 'ui-monospace, SFMono-Regular, Consolas, monospace';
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
function DiagramArt({slug,index=0,detail=false}:{slug:string;index?:number;detail?:boolean}){
 const id=useId().replace(/:/g,'');
 return <div className={'case-art engineering-case'+(detail?' engineering-detail':'')} aria-hidden="true">
 <div className="art-caption"><span>{titles[slug]||'SYSTEM CONCEPT'}</span><span>0{index+1}</span></div>
 <svg viewBox="0 0 332 190" fill="none" focusable="false" fontFamily="system-ui, sans-serif"><defs><pattern id={id+'grid'} width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" stroke="var(--art-line)" opacity=".24"/></pattern></defs><rect width="332" height="190" fill={'url(#'+id+'grid)'}/>{slug==='enterprise-ai-workflows'?<g transform="translate(0 14)"><FlowArt/></g>:slug==='industrial-data-architecture'?<DataArt/>:<g transform="translate(0 10)"><RecruitArt/></g>}</svg>
 <div className="art-caption art-footer"><span>ILLUSTRATIVE CONCEPT</span><span>↗</span></div>
 </div>
}

// Original editorial vector artwork. All shapes are deterministic, local and conceptual.
type V3 = [number,number,number];
const TAU=Math.PI*2;
function projection([x,y,z]:V3):V3{
 const a=-.30,b=.65;
 const x1=x*Math.cos(a)-y*Math.sin(a), y1=x*Math.sin(a)+y*Math.cos(a);
 const y2=y1*Math.cos(b)-z*Math.sin(b), z2=y1*Math.sin(b)+z*Math.cos(b);
 const s=1+z2/900;
 return [x1*s,y2*s,z2];
}
function torus(u:number,v:number):V3{
 const radius=112+42*Math.cos(v);
 return projection([radius*Math.cos(u),radius*Math.sin(u),42*Math.sin(v)]);
}
function mesh(){
 const result:{d:string;z:number;light:number}[]=[];
 const U=56,V=16;
 for(let i=0;i<U;i++)for(let j=0;j<V;j++){
  const u=i*TAU/U,v=j*TAU/V,du=TAU/U,dv=TAU/V;
  const p=[torus(u,v),torus(u+du,v),torus(u+du,v+dv),torus(u,v+dv)];
  const normal=projection([Math.cos(u+du/2)*Math.cos(v+dv/2),Math.sin(u+du/2)*Math.cos(v+dv/2),Math.sin(v+dv/2)]);
  const light=Math.max(0,Math.min(1,.48+.38*(-normal[0]*.52-normal[1]*.67+normal[2]*.53)));
  result.push({d:p.map(([x,y],k)=>(k?'L':'M')+(x+230).toFixed(2)+' '+(y+210).toFixed(2)).join(' ')+'Z',z:p.reduce((s,k)=>s+k[2],0)/4,light});
 }
 return result.sort((a,b)=>a.z-b.z);
}
const facets=mesh();
function tone(n:number){return 'rgb('+Math.round(25+n*150)+','+Math.round(47+n*155)+','+Math.round(83+n*164)+')'}
export function HeroArt(){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,'');
 return <div className="hero-art editorial-hero" aria-hidden="true">
 <svg viewBox="0 0 460 454" fill="none" focusable="false">
 <defs>
 <radialGradient id={id+'bg'} cx=".55" cy=".40" r=".75"><stop stopColor="#273b58"/><stop offset=".55" stopColor="#111b2a"/><stop offset="1" stopColor="#0b111b"/></radialGradient>
 <radialGradient id={id+'core'} cx=".28" cy=".22" r=".9"><stop stopColor="#edf7ff"/><stop offset=".25" stopColor="#a6d3f9"/><stop offset=".58" stopColor="#4275bb"/><stop offset="1" stopColor="#142943"/></radialGradient>
 <linearGradient id={id+'arc'} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#9cd2ff" stopOpacity=".1"/><stop offset=".5" stopColor="#b4d8ff" stopOpacity=".85"/><stop offset="1" stopColor="#769bcf" stopOpacity=".15"/></linearGradient>
 <radialGradient id={id+'shadow'}><stop stopColor="#000" stopOpacity=".75"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
 <pattern id={id+'grid'} width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" stroke="#9db1cb" strokeOpacity=".075"/></pattern>
 </defs>
 <rect width="460" height="454" fill={'url(#'+id+'bg)'}/><rect width="460" height="454" fill={'url(#'+id+'grid)'}/>
 <ellipse cx="230" cy="357" rx="166" ry="43" fill={'url(#'+id+'shadow)'}/>
 <g stroke="#96b7df" strokeOpacity=".18"><circle cx="230" cy="210" r="185" strokeDasharray="2 7"/><circle cx="230" cy="210" r="164"/><path d="M230 23v374M43 210h374"/></g>
 <g transform="rotate(-27 230 210)"><ellipse cx="230" cy="210" rx="200" ry="77" stroke={'url(#'+id+'arc)'} strokeWidth="1.2"/><circle cx="411" cy="177" r="3.6" fill="#b4d8ff"/><circle cx="52" cy="245" r="2.5" fill="#91aaca"/></g>
 <g>{facets.filter(p=>p.z<0).map((p,i)=><path key={i} d={p.d} fill={tone(p.light)} stroke={tone(p.light)} strokeWidth=".65" strokeLinejoin="round"/>)}</g>
 <circle cx="230" cy="210" r="53" fill="#73b6ff" opacity=".06"/><circle cx="230" cy="210" r="43" fill={'url(#'+id+'core)'} stroke="#b9ddfa" strokeOpacity=".65"/>
 <path d="M195 209c8-23 30-36 52-29" stroke="#eef7ff" strokeOpacity=".7" strokeWidth="1.2" strokeLinecap="round"/>
 <g>{facets.filter(p=>p.z>=0).map((p,i)=><path key={i} d={p.d} fill={tone(p.light)} stroke={tone(p.light)} strokeWidth=".65" strokeLinejoin="round"/>)}</g>
 <g stroke="#b4d0f1" strokeOpacity=".48" fill="none"><path d="M36 72h22m-22 0v22M424 72h-22m22 0v22M36 367h22m-22 0v-22M424 367h-22m22 0v-22"/><path d="M329 99l28-28h58M130 313l-29 31H44"/></g>
 <g fontFamily={mono} fontSize="9" fill="#9fb7d4" letterSpacing="1"><text x="26" y="32">MJ / 001</text><text x="434" y="32" textAnchor="end">SYSTEMS STUDY</text><text x="415" y="64" textAnchor="end">01 / CONNECTION</text><text x="44" y="358">02 / CONTINUITY</text></g>
 <g transform="translate(26 407)"><path d="M0 0H408" stroke="#91aacd" strokeOpacity=".3"/><text x="0" y="18" fill="#f1f6ff" fontSize="12" fontWeight="600" letterSpacing=".4">Intelligence is a system.</text><text x="408" y="18" fill="#9fb7d4" fontFamily={mono} fontSize="9" textAnchor="end">FORM / FUNCTION</text></g>
 </svg></div>
}
function Plane({x,y,w=114,h=54,depth=16,color='#7199cb',top='#d8e6f8'}:{x:number;y:number;w?:number;h?:number;depth?:number;color?:string;top?:string}){
 return <g transform={'translate('+x+' '+y+')'}><path d={'M0 0 '+w/2+' '+(-h/2)+' '+w+' 0 '+w/2+' '+h/2+'Z'} fill={top} stroke="#e9f2ff" strokeOpacity=".48"/><path d={'M0 0v'+depth+'l'+w/2+' '+h/2+'v-'+depth+'Z'} fill={color}/><path d={'M'+w/2+' '+h/2+'v'+depth+'l'+w/2+' '+(-h/2)+'v-'+depth+'Z'} fill={color} opacity=".64"/></g>
}
function AiCover({id}:{id:string}){return <>
 <defs><radialGradient id={id+'orb'} cx=".28" cy=".2" r=".92"><stop stopColor="#e7f5ff"/><stop offset=".48" stopColor="#7caee6"/><stop offset="1" stopColor="#233f71"/></radialGradient></defs>
 <g fill="none" stroke="#aecaf1" strokeOpacity=".24"><circle cx="180" cy="115" r="95"/><circle cx="180" cy="115" r="80" strokeDasharray="2 5"/><path d="M64 115H296M180 20v190"/></g>
 <g transform="rotate(-26 180 115)"><ellipse cx="180" cy="115" rx="114" ry="38" stroke="#a6d4ff" strokeWidth="1.5"/><circle cx="281" cy="97" r="7" fill="#9bcdff" stroke="#d6eaff"/></g>
 <g transform="rotate(50 180 115)"><ellipse cx="180" cy="115" rx="110" ry="38" stroke="#a6d4ff" strokeOpacity=".55" strokeWidth="1.3"/><circle cx="81" cy="132" r="6" fill="#abc9ef"/></g>
 <circle cx="180" cy="115" r="45" fill={'url(#'+id+'orb)'} stroke="#d9e9fc" strokeOpacity=".6"/><path d="M157 92c10-8 22-12 34-7" stroke="#eff8ff" strokeWidth="1.4" strokeLinecap="round"/>
 <g transform="rotate(-26 180 115)"><path d="M66 115a114 38 0 0 0 228 0" fill="none" stroke="#d2e6ff" strokeWidth="1.5"/></g>
 <g fill="#bcd6f5"><circle cx="77" cy="41" r="3"/><circle cx="283" cy="166" r="3"/><circle cx="280" cy="43" r="2"/></g>
 </>}
function DataCover(){return <>
 <g transform="translate(180 180)" stroke="#9dd8c9" strokeOpacity=".2" fill="none"><path d="M-135 0 0-62 135 0 0 62Z M-90-21 45 41 M-45-42 90 20 M-90 21 45-41 M-45 42 90-20"/></g>
 <g><Plane x={75} y={164} w={210} h={90} depth={12} color="#285a61" top="#407c7b"/><Plane x={91} y={137} w={178} h={78} depth={15} color="#387e77" top="#8ecac0"/><Plane x={106} y={109} w={148} h={68} depth={17} color="#367a75" top="#b4ded0"/><Plane x={120} y={82} w={120} h={58} depth={15} color="#498d81" top="#e2f3e5"/></g>
 <g stroke="#d8f5eb" strokeOpacity=".7" fill="none" strokeWidth="1.2"><path d="M180 53V23h90M122 137H54v-23M255 148h48v-23"/><circle cx="270" cy="23" r="3" fill="#d8f5eb"/><circle cx="54" cy="114" r="3" fill="#d8f5eb"/><circle cx="303" cy="125" r="3" fill="#d8f5eb"/></g>
 </>}
function RecruitmentCover(){return <>
 <g transform="rotate(-12 180 117)"><rect x="79" y="38" width="141" height="165" rx="9" fill="#967c61" stroke="#e2c6a2" strokeOpacity=".45"/><rect x="90" y="30" width="141" height="165" rx="9" fill="#d6bfa0"/><rect x="99" y="22" width="141" height="165" rx="9" fill="#f5e9d6"/><circle cx="128" cy="55" r="14" fill="#cbb28c"/><path d="M118 60q10-13 20 0" fill="#f5e9d6"/><circle cx="128" cy="50" r="5" fill="#f5e9d6"/><rect x="151" y="45" width="66" height="6" rx="3" fill="#8b725b"/><rect x="151" y="58" width="42" height="4" rx="2" fill="#c7b498"/>{[85,98,111,124,137,150].map((y,i)=><rect key={i} x="118" y={y} width={i%2?80:103} height="4" rx="2" fill="#b9a487" opacity={i===2?.5:.85}/>)}</g>
 <g transform="rotate(11 242 134)"><circle cx="240" cy="126" r="51" fill="#3d3129" fillOpacity=".14" stroke="#cfb48f" strokeWidth="9"/><circle cx="240" cy="126" r="44" fill="#f9ead0" fillOpacity=".18" stroke="#f2dec0" strokeWidth="1.7"/><path d="m275 163 40 40" stroke="#694f36" strokeWidth="20" strokeLinecap="round"/><path d="m275 163 40 40" stroke="#c1a37d" strokeWidth="12" strokeLinecap="round"/><path d="m221 126 13 13 25-29" stroke="#fff5e7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></g>
 </>}
export function CaseArt({slug,index=0,detail=false}:{slug:string;index?:number;detail?:boolean}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,'');
 if(detail)return <DiagramArt slug={slug} index={index} detail/>;
 const n=slug==='enterprise-ai-workflows'?0:slug==='industrial-data-architecture'?1:2;
 const palettes=[['#293f66','#111d34','#b5d3f5'],['#285c59','#102d31','#b2e6d7'],['#745b43','#302820','#f1d4af']];
 const [light,dark,ink]=palettes[n];
 const labels=['ORCHESTRATION','DATA SYSTEMS','HUMAN + AI'];
 return <div className="case-art editorial-cover" aria-hidden="true"><svg viewBox="0 0 360 236" fill="none" focusable="false">
 <defs><radialGradient id={id+'cover'} cx=".5" cy=".36" r=".78"><stop stopColor={light}/><stop offset="1" stopColor={dark}/></radialGradient><pattern id={id+'grid'} width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" stroke={ink} strokeOpacity=".06"/></pattern></defs>
 <rect width="360" height="236" fill={'url(#'+id+'cover)'}/><rect width="360" height="236" fill={'url(#'+id+'grid)'}/>
 {n===0?<AiCover id={id}/>:n===1?<DataCover/>:<RecruitmentCover/>}
 <g fontFamily={mono} fontSize="9" letterSpacing="1" fill={ink}><text x="16" y="20">0{index+1} / STUDY</text><text x="344" y="20" textAnchor="end">CONCEPT</text><text x="16" y="223">{labels[n]}</text><text x="344" y="223" textAnchor="end">MJ</text></g>
 </svg></div>
}
