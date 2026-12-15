import {spawn} from 'node:child_process';
import {readdir,readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const base='http://127.0.0.1:38761';
const domain='https://jadamalmahendra.inowix.io';
const child=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','38761'],{stdio:'inherit',env:{...process.env,PORTFOLIO_AI_ENABLED:'false',PORTFOLIO_INDEXING_ENABLED:'false'}});
async function get(path){return fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(15000)})}
async function check(path){const res=await get(path);assert.equal(res.status,200,path);const html=await res.text();assert.match(html,/<h1[ >]/i,path+' missing heading');assert.ok(html.includes('rel="canonical"'),path+' missing canonical');assert.ok(html.includes(domain),path+' missing canonical domain');assert.match(html,/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i,path+' must be non-indexable');return path;}
try{
 let ready=false;for(let i=0;i<60;i++){try{ready=(await get('/')).ok;if(ready)break}catch{}await new Promise(r=>setTimeout(r,500))}
 assert.ok(ready,'Built server failed to become ready');
 const files=(await readdir('src/content/blog')).filter(x=>x.endsWith('.json'));
 const data=await Promise.all(files.map(async f=>JSON.parse(await readFile('src/content/blog/'+f,'utf8'))));
 assert.equal(new Set(data.map(p=>p.slug)).size,files.length,'Duplicate article slugs');
 const tags=[...new Set(data.flatMap(p=>p.tags||[]))];
 const routes=['/','/work','/work/enterprise-ai-workflows','/work/industrial-data-architecture','/work/ai-recruitment-platform','/work/graphrag-interview-intelligence','/work/enterprise-transportation-platform','/work/teamorbit','/recruiters','/expertise','/consulting','/projects','/experience','/about','/resume','/lab','/lab/ask','/lab/role-fit','/blog','/contact','/privacy',...data.map(p=>'/blog/'+encodeURIComponent(p.slug)),...tags.map(t=>'/blog/tag/'+encodeURIComponent(t))];
 for(let i=0;i<routes.length;i+=8)await Promise.all(routes.slice(i,i+8).map(check));
 const root=await get('/');assert.equal(root.headers.get('x-content-type-options'),'nosniff');assert.equal(root.headers.get('x-frame-options'),'DENY');
 for(const path of ['/Jadamal-Mahendra-April-2025.pdf','/Jadamal-Mahendra-Resume-Review.pdf']){const pdf=await get(path);assert.equal(pdf.status,200);const bytes=Buffer.from(await pdf.arrayBuffer());assert.equal(bytes.subarray(0,5).toString(),'%PDF-');assert.ok(bytes.toString('ascii').trimEnd().endsWith('%%EOF'),path+' invalid PDF trailer');}
 for(const path of ['/unknown-portfolio-route','/blog/unknown-portfolio-article','/work/unknown-portfolio-case'])assert.equal((await get(path)).status,404,path);
 const robots=await get('/robots.txt');assert.match(await robots.text(),/Disallow:\s*\//i);
 const ai=await fetch(base+'/api/ai',{method:'POST',headers:{Origin:base,'Content-Type':'application/json'},body:JSON.stringify({mode:'ask',input:'What is documented?',consent:true})});assert.equal(ai.status,503,'AI must be disabled in validation');
 console.log('Smoke checks passed: '+routes.length+' HTML routes ('+data.length+' articles, '+tags.length+' tags), PDF, 404s, headers, robots, disabled AI.');
}finally{child.kill('SIGTERM')}
