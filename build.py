from pathlib import Path
import json,base64,mimetypes
s=Path('index.html').read_text()
s=s.replace('</style>',Path('look.css').read_text()+'</style>').replace('<main>', '<svg width="0" height="0" style="position:absolute"><filter id="paint"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="5" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter></svg><main>')
media={}
for f in Path('assets').iterdir():
 v='data:'+str(mimetypes.guess_type(str(f))[0])+';base64,'+base64.b64encode(f.read_bytes()).decode()
 if f.suffix in ['.svg','.mp3']:media[f.stem]=v
 s=s.replace('url('+str(f)+')','url('+v+')')
Path('Christmas.html').write_text(s.replace('<script src="story.js"></script>','<script>window.media='+json.dumps(media)+'</script><script id=code>'+Path('story.js').read_text()+'</script>'))
Path('dist/server').mkdir(parents=True,exist_ok=True)
Path('dist/server/index.js').write_text(Path('worker.mjs').read_text()+'\nconst html='+json.dumps(Path('Christmas.html').read_text())+';')
Path('docs').mkdir(exist_ok=True)
Path('docs/index.html').write_bytes(Path('Christmas.html').read_bytes())
