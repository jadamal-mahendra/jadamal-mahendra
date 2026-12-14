import {posts} from '@/lib/blog';import BlogList from '@/components/BlogList';import {Intro} from '@/components/Content';import {metadata as seo} from '@/lib/seo';import {notFound} from 'next/navigation';
export function generateStaticParams(){return Array.from(new Set(posts().flatMap(p=>p.tags))).map(tag=>({tag}))}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{tag:string}>}){const {tag}=await params;return {...seo(tag+' articles','Technical article archive.','/blog/tag/'+encodeURIComponent(tag)),robots:{index:false,follow:true}}}
export default async function Page({params}:{params:Promise<{tag:string}>}){const {tag}=await params;const items=posts().filter(p=>p.tags.includes(tag));if(!items.length)notFound();return <div className="wrap page"><Intro eyebrow="ARTICLE ARCHIVE" title={tag}><p>{items.length} articles</p></Intro><BlogList items={items}/></div>}
