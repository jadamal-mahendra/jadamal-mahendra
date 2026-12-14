import 'server-only';
import fs from 'node:fs';import path from 'node:path';
export type Post={slug:string;title:string;date:string;tags:string[];content:string;featuredImage?:string|null};
const root=path.join(process.cwd(),'src','content','blog');
export function posts():Post[]{return fs.readdirSync(root).filter(n=>n.endsWith('.json')).flatMap(n=>{try{const p=JSON.parse(fs.readFileSync(path.join(root,n),'utf8')) as Post;if(p.slug!==n.slice(0,-5)||!p.title||!p.content||!Number.isFinite(Date.parse(p.date)))return [];return [{...p,tags:Array.isArray(p.tags)?p.tags.filter(t=>typeof t==='string'):[]}]}catch{return []}}).sort((a,b)=>b.date.localeCompare(a.date))}
export function post(slug:string){return posts().find(p=>p.slug===slug)}
export function excerpt(content:string){return content.replace(/[#*_`]/g,'').replace(/\s+/g,' ').trim().slice(0,155)}
