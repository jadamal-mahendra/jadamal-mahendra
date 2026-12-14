// Public professional source. Claims are limited to the existing public portfolio
// and owner-approved positioning; dates, unpublished case studies and credentials
// must be reviewed before commercial release.
export const site = {
  name: 'Jadamal Mahendra',
  title: 'AI Engineering & Technical Lead',
  url: 'https://jadamalmahendra.inowix.io',
  description: 'Technical leadership, enterprise software architecture and practical AI engineering. Explore selected engineering work, experience and an interactive professional assistant.',
  linkedin: 'https://www.linkedin.com/in/jadamalmahendra/',
  github: 'https://github.com/jadamal-mahendra',
  email: 'jadamalmahendra@gmail.com'
};
export const experience = [
  {company:'Elliot Systems',title:'Technical Lead',period:'May 2024 – Present',summary:'Enterprise applications, engineering leadership, data architecture and AI-enabled workflows.',skills:['TypeScript','React','Next.js','PostgreSQL','AI orchestration']},
  {company:'ViralNation (contract)',title:'Lead Frontend Developer',period:'Apr 2023 – May 2024',summary:'Influencer marketing platforms, cross-platform interfaces, messaging and analytics.',skills:['React','React Native','GraphQL','Next.js']},
  {company:'Oodles Technologies',title:'Lead Software Developer',period:'May 2021 – Mar 2023',summary:'Web and mobile delivery, real-time features and developer mentoring.',skills:['React','React Native','TypeScript','WebSockets']}
];
export const cases = [
  {slug:'enterprise-ai-workflows',label:'AI ENGINEERING',title:'Enterprise AI workflows',summary:'Agent-assisted development and repeatable engineering workflows.',problem:'How can teams introduce AI assistance without losing engineering discipline?',approach:'Separate planning, implementation and review responsibilities; make context and quality checks explicit.',contribution:'The existing public portfolio describes AI agent orchestration and automation work.',outcome:'Public technical overview; measured impact and client-specific details await verification.',skills:['Agentic workflows','Context engineering','Automation']},
  {slug:'industrial-data-architecture',label:'DATA ARCHITECTURE',title:'Industrial data architecture',summary:'Designing data foundations for industrial monitoring and enterprise applications.',problem:'Industrial monitoring requires structured, reliable data across devices and organisations.',approach:'Relational modelling, time-series storage and migration planning with clear validation boundaries.',contribution:'The existing public portfolio describes IIoT database design and migration work.',outcome:'Public technical overview; architecture diagrams and outcome metrics await approval.',skills:['PostgreSQL','TimescaleDB','Data modelling']},
  {slug:'ai-recruitment-platform',label:'ENTERPRISE SOFTWARE',title:'AI-enabled recruitment platform',summary:'Role-aware applications supporting recruitment and HR workflows.',problem:'Recruitment workflows span multiple roles and sensitive candidate information.',approach:'Typed application boundaries, role-based access and AI-assisted workflow design.',contribution:'The existing public portfolio describes enterprise HRMS and recruitment development.',outcome:'Public technical overview; client-specific implementation and measured outcomes await approval.',skills:['Next.js','TypeScript','Prisma','RBAC']}
];
export const projects = [
  {name:'TeamOrbit',status:'In development',summary:'Personal workforce management product. Focused on core HR workflows and secure multi-tenancy.'},
  {name:'Homebase',status:'On hold',summary:'Property discovery and research workspace; automated discovery and source verification are future goals.'},
  {name:'Personal Fitness',status:'Planned',summary:'Fitness planning and progress tracking with a quality-first instructional content strategy.'},
  {name:'Government Benefits Finder',status:'Planned',summary:'Source-backed discovery of government schemes and eligibility information.'}
];
export const capabilities = [
  {title:'AI engineering',text:'Agent-assisted workflows, grounded assistants and evaluation-oriented implementation.'},
  {title:'Enterprise architecture',text:'Typed application boundaries, API design, relational modelling and scalable interfaces.'},
  {title:'Engineering leadership',text:'Technical delivery, team collaboration, mentoring and maintainable development practices.'},
  {title:'Product delivery',text:'Turning complex requirements into usable software and iterative releases.'}
];
export const evidence = [
  {id:'profile',title:'Professional profile',url:'/about',text:site.description},
  ...experience.map((e,i)=>({id:'experience-'+i,title:e.company,url:'/experience',text:[e.title,e.period,e.summary,e.skills.join(', ')].join(' | ')})),
  ...cases.map(c=>({id:c.slug,title:c.title,url:'/work/'+c.slug,text:[c.summary,c.contribution,c.skills.join(', ')].join(' | ')})),
  ...capabilities.map((c,i)=>({id:'capability-'+i,title:c.title,url:'/',text:c.text}))
];
