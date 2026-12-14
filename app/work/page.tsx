import {Intro,CaseCards} from '@/components/Content';import {metadata as seo} from '@/lib/seo';
export const metadata=seo('Selected engineering work','Selected engineering and AI architecture work.','/work');
export default function Page(){return <div className="wrap page"><Intro eyebrow="SELECTED WORK" title="Engineering case studies."><p>Public technical overviews. Detailed architecture, metrics and client-specific evidence will be added after verification.</p></Intro><CaseCards/></div>}
