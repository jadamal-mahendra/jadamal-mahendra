import {Intro,CaseCards} from '@/components/Content';import {metadata as seo} from '@/lib/seo';
export const metadata=seo('Selected engineering work','Selected engineering and AI architecture work.','/work');
export default function Page(){return <div className="wrap page"><Intro eyebrow="SELECTED WORK" title="Engineering case studies."><p>Explore selected engineering contributions and independent product work. Sensitive implementation details are intentionally omitted; outcomes are stated only where supported.</p></Intro><CaseCards all/></div>}
