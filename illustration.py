W='#fff3d9';K='#291518';R='#df2430';Y='#ffc742';G='#387053'
def p(d,f='none'):return f'<path d="{d}" fill="{f}"/>'
def c(x,y,r,f=W,h=None):return f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{h or r}" fill="{f}"/>'
def g(t,s):return f'<g transform="{t}">{s}</g>'
def a(n,s):open('assets/'+n+'.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" stroke="'+K+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>')
star=p('M98 19L119 72 180 76 134 115 148 174 99 141 49 176 64 115 18 76 80 71Z',Y)
a('star',star)
bow=p('M99 96Q79 141 43 163L63 163 66 179Q103 149 101 98Q122 147 153 160L151 144 174 142Q132 128 99 96',R)+p('M99 91C48 24 9 41 19 82S36 134 98 101C165 134 184 118 182 72S152 34 99 91Z',R)+p('M44 81L95 95 55 99M154 76L105 94 151 96')+c(100,94,13,R,16)
a('bow',bow)
gift=p('M32 74H167L163 181H37Z',G)+p('M25 58H174V88H25Z',G)+p('M86 58H112V181H86Z',R)+g('translate(40 -3) scale(.6)',bow.split('</path>')[0].replace(bow[:bow.index('/>')+2],''))
a('gift',gift)
tree=p('M84 143H115V191H84Z','#945237')+p('M99 22Q84 58 55 77L73 78Q59 99 34 111L57 114Q40 139 12 153Q31 164 63 158Q87 174 119 161Q157 171 189 151Q158 139 145 115L169 111Q141 94 130 78L146 76Q116 53 99 22Z',G)
a('pine',tree)
a('tree',tree+'<g stroke="#f5c46a">'+p('M73 76Q100 91 133 72M55 111Q87 137 146 107M48 132Q96 161 157 132')+'</g>'+''.join(c(x,y,8,R if i%2 else W) for i,(x,y) in enumerate([(94,61),(73,98),(122,104),(53,145),(100,133),(143,150)]))+g('translate(72 0) scale(.28)',star))
hat=p('M45 60Q15 75 13 99C5 39 30 -7 93 10Q116 9 129 32Z',R)+p('M36 73Q22 63 35 53Q35 42 50 42Q54 28 68 32Q73 20 85 24Q91 14 103 21Q137 9 136 34Q127 42 117 37Q111 47 98 42Q88 53 79 49Q68 63 58 60Q50 76 36 73Z',W)+c(15,100,12)
head=p('M69 112C26 103 28 48 85 35C116 26 119 48 140 46C195 41 208 103 163 112Q144 118 118 116L108 130H79Z',W)+p('M61 61C34 72 24 123 57 122C86 121 74 76 61 61Z',W)+p('M58 70C40 86 37 116 56 115Q77 112 58 70',K)+c(172,76,10,K,6)+p('M109 97Q119 122 154 109Q162 105 162 100M107 100L111 94')
eyes=c(115,65,2,K,5)+c(132,64,2,K,5)
body=p('M76 124Q45 127 38 163L56 148 60 156 89 139',R)+p('M66 171Q18 159 23 181L84 186H156V163H85',W)+p('M80 125Q61 134 62 172Q99 182 130 165L111 123Z',Y)+p('M76 118L114 122Q122 133 112 136L73 131Z',Y)+c(139,169,15,W,25)+c(164,169,15,W,25)
for n,s in [('santa',body.replace(Y,R)),('cup',body+p('M122 133H154V161H122Z',R)+p('M87 147Q92 170 119 154Q139 144 119 139L103 145',Y)),('pup',body+g('translate(84 89) scale(.55)',gift))]:a(n,s+head+eyes+hat)
a('sleep',g('translate(200 44) scale(-1 1)',head+p('M106 65Q114 71 121 65M132 65L140 63M71 106Q52 127 83 123L93 122Q104 130 116 113',W)+hat))
a('bird',p('M75 159L39 141 37 159 75 169M90 155V179L75 183H121M110 156V178L135 181',Y)+p('M78 118L49 126 59 110 39 112 54 98 37 98Q41 52 103 46C126 47 122 70 146 68C185 68 185 107 142 104Q105 111 122 139C140 174 65 181 87 139Q98 121 78 118Z',Y)+p('M109 90L114 85M123 99Q130 110 144 104M90 138Q98 157 115 144')+g('translate(10 2) scale(.87)',hat))
a('charlie',p('M71 143L75 181H130V138Z',K)+c(81,182,26,'#ad7654',9)+c(119,182,25,'#ad7654',9)+p('M80 95Q62 119 65 156H137L121 96Z',Y)+c(102,64,48,'#efba9e',46)+c(148,71,10,'#efba9e')+p('M62 72Q44 69 58 81M59 87Q70 92 75 87M110 122Q124 151 92 141L96 130')+c(75,67,2,K,4)+p('M51 43Q79 -22 148 39L153 66Z',R)+p('M48 33L157 54 154 68 44 49ZM71 101L130 108 163 145 144 151 121 119 70 117Z',R))
a('snow',c(99,131,55)+c(99,62,39)+p('M46 43H153L131 38V8H73V40Z',K)+c(84,62,3,K)+c(111,62,3,K)+p('M101 73L72 78 102 80Z',Y)+p('M62 93H136V108H92L81 146 66 143 75 107H62Z',R)+c(105,125,4,K)+c(105,149,4,K))
a('cookie',p('M76 75C14 -4 185 -10 125 75C207 54 199 123 135 106C210 176 145 211 101 147C55 213 -7 168 65 105C-4 125 2 51 76 75Z','#ce8138')+c(88,43,3,K)+c(112,43,3,K)+p('M88 55Q101 68 113 55')+c(100,91,7,R)+c(100,118,7,R)+'<g stroke="white">'+p('M44 77L34 85 44 94 36 103M158 76L150 86 158 97M40 151L55 148 56 162 70 165M131 163L145 163 146 150 158 151')+'</g>')
a('sock',p('M84 44H157V132Q157 184 62 179C8 177 20 128 65 126Q86 125 84 44Z',R)+p('M69 17H169V57H69ZM55 128Q83 148 66 180C12 176 19 133 55 128',W))
a('bell',c(104,158,20,Y)+p('M35 156Q58 133 58 92C58 33 141 33 141 92Q141 132 165 156ZM48 141H151',Y)+g('translate(45 -4) scale(.55)',bow))
a('wreath','<circle cx="100" cy="106" r="65" stroke="'+G+'" stroke-width="39" fill="none"/>'+''.join(g(f'rotate({i*30} 100 105)',c(100,41,8,Y if i%2 else R)) for i in range(12))+g('translate(43 -18) scale(.57)',bow))
a('flake','<g stroke="'+W+'" stroke-width="7">'+''.join(g(f'rotate({i*60} 100 100)',p('M100 100V14M78 31L100 51 121 31M86 62L100 75 114 62')) for i in range(6))+'</g>')
a('cane',''.join(f'<path d="M55 171L87 52C99 5 171 27 146 78" stroke="{f}" stroke-width="{w}" fill="none" {d}/>' for f,w,d in [(K,34,''),(W,26,''),(R,26,'stroke-dasharray="17 20" stroke-linecap="butt"')]))
a('lights',p('M0 64Q100 128 200 64')+''.join(g(f'translate({x} {y}) rotate({r})',p('M0 0V18')+c(0,33,11,f,18)) for x,y,r,f in [(22,77,-17,G),(70,94,12,Y),(124,95,-8,R),(177,78,18,W)]))
a('pup',body+head+eyes+hat+g('translate(78 91) scale(.53)',gift)+c(98,151,10)+c(162,151,8))
a('walker',g('translate(28 0) scale(.78)',head+eyes+hat)+p('M91 96Q72 119 80 144Q82 155 98 156L91 173Q57 171 65 185L103 184L117 156Q129 142 113 96Z',W)+p('M109 127Q97 150 116 142Q132 140 119 131M86 103L116 106 115 112 84 109Z',R))
a('gold', '<g stroke="#b98d4b" stroke-width="2">'+tree.replace(G,'none').replace('#945237','none')+p('M96 55L87 71M102 53L110 71M95 75L70 110M106 82L130 108M88 110L57 147M103 101L108 145M117 113L145 150')+'</g>')
import random,math
from pathlib import Path
random.seed(1948)
def anim(x,y,v=5,d=2):
 return f'<animateTransform attributeName="transform" type="rotate" values="0 {x} {y};{v} {x} {y};0 {x} {y}" dur="{d}s" repeatCount="indefinite"/>'
def tilt(body,*args):return '<g>'+anim(*args)+body+'</g>'
def blink(x,y):return f'<ellipse cx="{x}" cy="{y}" rx="2.3" ry="5" fill="{K}" stroke-width="1"><animate attributeName="ry" values="5;5;.3;5;5" keyTimes="0;.6;.62;.64;1" dur="5s" repeatCount="indefinite"/></ellipse>'
eyes=blink(115,65)+blink(132,64)
feet=c(139,169,15,W,25)+c(164,169,15,W,25)+p('M126 156l7 2M128 161l6 2M151 156l6 2M151 162l6 1')
sweater=p('M70 175Q28 161 22 182L82 186H156V163H85',W)+p('M75 126Q51 161 60 176Q97 188 133 166L110 124Z',Y)+p('M57 168Q85 184 128 158M75 119L117 122Q124 132 116 138L72 133Z',Y)+'<g stroke-width="1.8">'+p('M80 122L81 132M91 121L92 134M102 123L104 135M114 124L115 136M65 173L64 178M74 175V181M82 177V181M91 175V181M99 173V178')+'</g>'
cup=p('M114 141Q102 130 105 151Q105 160 119 156M116 135H154V162H116Z',R)+c(135,135,19,'#6c3224',3)+g('translate(123 137) scale(.12)',Path('assets/flake.svg').read_text().split('>',1)[1][:-6])+p('M84 148Q82 170 109 159L106 143 96 146',Y)+p('M108 144Q112 135 118 141Q129 143 122 149Q126 157 114 157L109 157Z',W)
a('cup',sweater+feet+cup+tilt(head+eyes+hat,99,117,-3,6))
a('santa',sweater.replace(Y,R)+p('M63 164H127V172H63Z',K)+p('M79 143Q70 157 90 160L100 154 112 159Q132 156 113 143L96 147Z',W)+feet+tilt(head+eyes+hat,96,120,3,5))
a('walker',p('M96 93Q70 118 81 146Q86 152 101 153L94 173Q61 172 68 185H103Q112 182 108 170L117 146Q127 119 111 98Z',W)+p('M95 119Q82 148 103 143Q105 152 110 142Q123 143 114 133L111 126M84 102L116 105 114 111 84 108Z',R).replace('fill="'+R+'"','fill="'+W+'"')+p('M86 103L115 105 115 111 86 109Z',R)+tilt(g('translate(25 0) scale(.79)',head+blink(123,63)+hat),98,99,-10,6))
a('charlie',c(87,155,15,K,26)+c(115,155,14,K,26)+tilt(c(80,181,25,'#96624a',9),94,178,9,1.4)+tilt(c(114,181,26,'#90644e',9),128,180,-10,1.4)+p('M80 95Q60 126 65 156Q90 164 137 157L121 96Z',Y)+p('M111 122Q129 151 94 141L98 130M78 115L70 155')+c(102,61,47,'#efba9e',44)+c(117,68,9,'#efba9e')+p('M60 69Q42 65 57 79M58 85Q67 90 75 85')+blink(73,65)+'<ellipse stroke="none" fill="#dc735c" cx="85" cy="78" rx="6" ry="5"/>'+p('M51 43Q82 -25 147 35L153 65Z',R)+p('M48 31Q101 40 155 53L153 67Q89 47 44 49Z',R)+tilt(p('M114 103Q132 102 153 139L136 146 108 113Z',R)+p('M138 146L139 155M143 145L147 154M149 143L155 151M153 141L161 146'),115,108,-12,2.4)+p('M73 98Q100 105 125 101L127 120L69 116Z',R)+'<g stroke-width="2">'+p('M58 36L57 45M72 39L70 46M88 41L85 49M104 44L101 53M121 48L118 56M137 52L134 60M73 108L106 110')+'</g>')
fir=''
for i in range(39):
 y=19+i*4;w=6+i*1.48
 fir+=f'<path stroke="{random.choice(["#31634f","#387853","#265141","#467752"])}" stroke-width="{random.randrange(5,10)}" fill="none" d="M{100-w} {y+6} Q{random.randint(84,116)} {y-random.randrange(5,16)} {100+w} {y+random.randrange(-6,6)}"/>'
for i in range(14):
 y=30+i*10;x=100+random.uniform(-1,1)*y*.34
 fir+=f'<circle cx="{x}" cy="{y}" r="2.7" stroke="none" fill="{random.choice(["#ffda6e","#f98143","#ffe79e"])}"><animate attributeName="opacity" values=".35;1;.35" dur="{random.uniform(2,5)}s" repeatCount="indefinite"/></circle>'
a('fir',fir)
a('spark',p('M98 6Q109 92 182 105Q104 110 98 195Q87 115 13 105Q92 90 98 6','#ffe295').replace('/>',' stroke="none"/>'))
a('heart',p('M93 172Q-9 78 38 42Q64 18 101 72Q161 0 176 60Q183 87 93 172','#bd2332').replace('/>',' stroke="none"/>'))
for path in Path('assets').glob('*.svg'):
 if path.stem in ('noise','silk','spark','heart','fir'):continue
 s=path.read_text()
 if 'id="ink"' in s:continue
 s=s.replace('><','><defs><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".085" numOctaves="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.65" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#ink)"><',1).replace('</svg>','</g></svg>')
 path.write_text(s)
