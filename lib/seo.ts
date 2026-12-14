import type { Metadata } from 'next';
import { site } from './profile';
export const indexable = process.env.VERCEL_ENV === 'production' && process.env.PORTFOLIO_INDEXING_ENABLED === 'true';
export function metadata(title:string,description:string,path:string): Metadata {
  const full = title === site.name ? site.name+' | '+site.title : title+' | '+site.name;
  return {title:{absolute:full},description,alternates:{canonical:site.url+path},
    robots:{index:indexable,follow:indexable},
    openGraph:{title:full,description,url:site.url+path,type:'website',images:[site.url+'/2Full.png']},
    twitter:{card:'summary_large_image',title:full,description,images:[site.url+'/2Full.png']}};
}
