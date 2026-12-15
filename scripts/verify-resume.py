"""Verify an original-format skills-only edit. No network or credential access."""
import base64
import fitz
from pathlib import Path
old=fitz.open('public/Jadamal-Mahendra-April-2025.pdf')
new=fitz.open('public/Jadamal-Mahendra-Resume.pdf')
assert len(old)==len(new)==2
# FlowCV page coordinates: changed rows only, excluding the section headings.
region=fitz.Rect(27,164,569,227)
for i in range(2):
    a,b=old[i],new[i]
    assert a.rect==b.rect
    if i==1:
        assert a.get_text()==b.get_text()
        assert a.get_pixmap(matrix=fitz.Matrix(1.5,1.5)).samples==b.get_pixmap(matrix=fitz.Matrix(1.5,1.5)).samples
    else:
        for clip in (fitz.Rect(0,0,a.rect.width,region.y0),fitz.Rect(0,region.y1,a.rect.width,a.rect.height)):
            assert a.get_pixmap(matrix=fitz.Matrix(1.5,1.5),clip=clip).samples==b.get_pixmap(matrix=fitz.Matrix(1.5,1.5),clip=clip).samples, 'Unexpected change outside skill rows'
        text=b.get_text(clip=region)
        for skill in ['Agentic AI','GraphRAG','Claude Code','OpenAI API','React / Next.js','TypeScript','Node.js','.NET Web API','GraphQL / REST','PostgreSQL','TimescaleDB','Prisma','Docker / CI/CD','RBAC']:
            assert skill in text, skill+' missing'
        for page,label in ((a,'BEFORE'),(b,'AFTER')):
            png=page.get_pixmap(matrix=fitz.Matrix(1.5,1.5),clip=region).tobytes('png')
            print('RESUME_'+label+'_PNG:'+base64.b64encode(png).decode())
print('RESUME_VALIDATION_PASSED: two pages, original layout outside skills unchanged; updated skills text extracted.')
