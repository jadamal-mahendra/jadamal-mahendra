import {Intro} from '@/components/Content';import AiTool from '@/components/AiTool';import {metadata as seo} from '@/lib/seo';
export const metadata=seo('Recruiter role-fit','Compare a job description with documented professional evidence.','/lab/role-fit');
export default function Page(){return <div className="wrap page"><Intro eyebrow="AI LAB / 02" title="Recruiter role-fit."><p>Compare a role's requirements with documented skills and experience. The result distinguishes evidence, partial matches and gaps rather than estimating hiring probability.</p></Intro><AiTool mode="role-fit"/></div>}
