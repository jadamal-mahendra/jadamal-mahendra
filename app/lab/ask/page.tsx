import {Intro} from '@/components/Content';import AiTool from '@/components/AiTool';import {metadata as seo} from '@/lib/seo';
export const metadata=seo('Ask Mahendra','Ask about documented professional experience.','/lab/ask');
export default function Page(){return <div className="wrap page"><Intro eyebrow="AI LAB / 01" title="Ask Mahendra."><p>Ask about engineering experience, skills and selected work. The assistant must acknowledge information that is not documented.</p></Intro><AiTool mode="ask"/></div>}
