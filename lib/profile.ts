// Public professional source. Claims are limited to the existing public portfolio
// and owner-approved positioning; dates, unpublished case studies and credentials
// must be reviewed before commercial release.
export const site = {
  name: 'Jadamal Mahendra',
  title: 'AI Engineering & Technical Lead',
  url: 'https://jadamalmahendra.inowix.io',
  description: 'Jadamal Mahendra — AI Engineering & Technical Lead in Pune, India. Applied AI, enterprise software architecture, full-stack engineering and technical delivery.',
  linkedin: 'https://www.linkedin.com/in/jadamalmahendra/',
  github: 'https://github.com/jadamal-mahendra',
  email: 'jadamalmahendra@gmail.com'
};
export const experience = [
  {company:'Elliot Systems',title:'Lead Software Engineer',period:'May 2024 – Present',summary:'Enterprise application delivery, technical leadership, AI enablement, role-aware HR systems and industrial data architecture.',skills:['TypeScript','React','Next.js','PostgreSQL','AI orchestration']},
  {company:'ViralNation (contract)',title:'Lead Frontend Developer',period:'Apr 2023 – May 2024',summary:'Led frontend delivery for influencer marketing platforms, real-time messaging and cross-platform analytics.',skills:['React','React Native','GraphQL','Next.js']},
  {company:'Oodles Technologies',title:'Lead Software Developer',period:'May 2021 – Mar 2023',summary:'Web and mobile application delivery, real-time features and developer mentoring; Rising Star recognition in May 2022.',skills:['React','React Native','TypeScript','WebSockets']}
];
export const cases = [
  {slug:'enterprise-ai-workflows',label:'AI ENGINEERING',title:'Enterprise AI workflows',summary:'Designing agent-assisted delivery workflows with explicit context, quality checks and review responsibilities.',problem:'How can teams introduce AI assistance without losing engineering discipline?',approach:'Separate planning, implementation and review responsibilities; make context and quality checks explicit.',contribution:'Designed and developed AI-assisted engineering workflows, including dual-agent orchestration and development automation, as described in the previous public portfolio.',outcome:'Public technical overview; measured impact and client-specific details await verification.',skills:['Agentic workflows','Context engineering','Automation']},
  {slug:'industrial-data-architecture',label:'DATA ARCHITECTURE',title:'Industrial data architecture',summary:'Relational and time-series data foundations for industrial monitoring, migration and analytics.',problem:'Industrial monitoring requires structured, reliable data across devices and organisations.',approach:'Relational modelling, time-series storage and migration planning with clear validation boundaries.',contribution:'Designed industrial data models and worked on a MongoDB-to-TimescaleDB migration, as documented in the previous public portfolio.',outcome:'Public technical overview; architecture diagrams and outcome metrics await approval.',skills:['PostgreSQL','TimescaleDB','Data modelling']},
  {slug:'ai-recruitment-platform',label:'ENTERPRISE SOFTWARE',title:'AI-enabled recruitment platform',summary:'Building role-aware recruitment and HR applications with AI-assisted workflows and secure access boundaries.',problem:'Recruitment workflows span multiple roles and sensitive candidate information.',approach:'Typed application boundaries, role-based access and AI-assisted workflow design.',contribution:'Worked on enterprise HRMS and AI-assisted recruitment, including a multi-role access model, as documented in the previous public portfolio.',outcome:'Public technical overview; client-specific implementation and measured outcomes await approval.',skills:['Next.js','TypeScript','Prisma','RBAC']}
];
// Additional sanitized case overviews: no employer/client-confidential detail or invented outcomes.
export const additionalCases = [
 {slug:'graphrag-interview-intelligence',label:'KNOWLEDGE ENGINEERING',title:'GraphRAG interview intelligence',summary:'Graph-assisted retrieval and evidence-backed insights for interview information.',problem:'Interview information is often fragmented across documents and related entities.',approach:'Use structured relationships and evidence retrieval to support reliable analysis.',contribution:'Owner-described AI architecture and technical delivery experience; detailed evidence is pending review.',outcome:'Conceptual overview; no published performance or business outcome claims.',skills:['GraphRAG','Knowledge graphs','Retrieval']},
 {slug:'enterprise-transportation-platform',label:'ENTERPRISE DELIVERY',title:'Transportation management platform',summary:'Complex transportation workflows, enterprise application architecture and delivery.',problem:'Transportation operations require consistent dispatch and load-management workflows.',approach:'Model business state and interface/API boundaries explicitly.',contribution:'Contributed to transportation-management interfaces and API delivery, including dispatch and load workflows and reusable UI foundations. Client identifiers and internal delivery metrics are intentionally omitted.',outcome:'Sanitized overview; no published client-specific results.',skills:['Domain modelling','React','TypeScript','API architecture']},
 {slug:'teamorbit',label:'INDEPENDENT PRODUCT',title:'TeamOrbit HRMS',summary:'A personal workforce-management product built around core HR workflows and multi-tenancy.',problem:'Small organizations need dependable employee and operational workflows.',approach:'Build a focused core HR platform with explicit access-control boundaries.',contribution:'Independent product planning and engineering; currently in development.',outcome:'Development-stage project, not a released or commercially validated service.',skills:['React','GraphQL','PostgreSQL','Multi-tenancy']}
];
export const allCases = [...cases,...additionalCases];
export const projects = [
  {name:'TeamOrbit',status:'In development',summary:'Personal workforce management product. Focused on core HR workflows and secure multi-tenancy.'},
  {name:'Homebase',status:'On hold',summary:'Property discovery and research workspace; automated discovery and source verification are future goals.'},
  {name:'Personal Fitness',status:'Planned',summary:'Fitness planning and progress tracking with a quality-first instructional content strategy.'},
  {name:'Government Benefits Finder',status:'Planned',summary:'Source-backed discovery of government schemes and eligibility information.'}
];
export const capabilities = [
  {title:'AI engineering',text:'Agent orchestration, grounded AI assistants, context engineering and evaluation-oriented development.'},
  {title:'Enterprise architecture',text:'System design, APIs, relational modelling, multi-tenant architecture and scalable application interfaces.'},
  {title:'Engineering leadership',text:'Architecture decisions, team coordination, developer mentoring and engineering quality practices.'},
  {title:'Product delivery',text:'Requirements analysis, technical implementation and iterative delivery of enterprise software.'}
];
export const evidence = [
  {id:'profile',title:'Professional profile',url:'/about',text:site.description},
  ...experience.map((e,i)=>({id:'experience-'+i,title:e.company,url:'/experience',text:[e.title,e.period,e.summary,e.skills.join(', ')].join(' | ')})),
  ...cases.map(c=>({id:c.slug,title:c.title,url:'/work/'+c.slug,text:[c.summary,c.contribution,c.skills.join(', ')].join(' | ')})),
  {id:'transportation-ui',title:'Transportation management platform',url:'/work/enterprise-transportation-platform',text:'Previously documented transportation-management UI engineering with React, TypeScript, Redux and microfrontends; contribution includes dispatch and load workflows. No client-specific metrics are provided.'},
  ...capabilities.map((c,i)=>({id:'capability-'+i,title:c.title,url:'/',text:c.text}))
];
