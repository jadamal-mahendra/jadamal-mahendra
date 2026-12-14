import Link from 'next/link';import {Post,excerpt} from '@/lib/blog';
export default function BlogList({items}:{items:Post[]}){return <div className="article-list">{items.map(p=><article className="article-row" key={p.slug}><p className="small">{p.date} · {p.tags.slice(0,2).join(' / ')}</p><h2><Link href={'/blog/'+p.slug}>{p.title}</Link></h2><p>{excerpt(p.content)}…</p></article>)}</div>}
