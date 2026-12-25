{
const $=i=>document.getElementById(i),day=864e5,U=s=>Date.parse(s+'T00:00:00Z'),nw=new Date(),now=Date.UTC(nw.getFullYear(),nw.getMonth(),nw.getDate());
const fmt=s=>new Date(U(s)).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
// name, test score, price per million tokens
const M=[[['GPT-6.3 Astra',61.5,16],['GPT-6.2 Sol',53.8,4],['GPT-6.1 Terra',47.1,2]],[['Opus 5.6',65.2,8],['Fable 5.2',61.9,16],['Sonnet 5.6',59.3,4]]];
// name, maker (0 OpenAI, 1 Anthropic), launched, switched off, epitaph
const G=[['Claude 1',1,'2023-03-14','2024-11-06','Born the same day as GPT-4. Few people noticed.'],['GPT-4.5',0,'2025-02-27','2025-07-14','Too expensive for this world.'],['Claude 2',1,'2023-07-11','2025-07-21','Read the whole book. Remembered most of it.'],['Claude 3.5 Sonnet',1,'2024-06-20','2025-10-28','Taught us to stop typing code.'],['Claude 3 Opus',1,'2024-03-04','2026-01-05','Always had one more thought.'],['Claude 3.7 Sonnet',1,'2025-02-24','2026-02-19','You asked for one fix. It rewrote the app.'],['Claude Opus 4',1,'2025-05-22','2026-06-15','Worked all night. Told you all about it.'],['Claude Opus 4.1',1,'2025-08-05','2026-08-05','Lived exactly one year. Always precise.'],['GPT-4',0,'2023-03-14','2026-10-23','We said nothing would ever beat it.'],['GPT-3.5 Turbo',0,'2023-03-01','2026-10-23',"Wrote everyone's first AI email."],['GPT-4 Turbo',0,'2023-11-06','2026-10-23','Faster. Cheaper. Gone.'],['o1',0,'2024-12-05','2026-10-23','Please wait. Still thinking.'],['o3-mini',0,'2025-01-31','2026-10-23','Small body. Big thoughts.'],['Claude Sonnet 4.5',1,'2025-09-29','2026-11-30',"You're absolutely right. It's gone."],['o3',0,'2025-04-16','2026-12-11','Nobody could explain the name.'],['GPT-5',0,'2025-08-07','2026-12-11','We waited two years. It stayed 16 months.']].map(g=>({n:g[0],k:g[1],b:g[2],d:g[3],e:g[4],l:Math.round((U(g[3])-U(g[2]))/day)}));
const NX=[['GPT-4o',0,'2027-01-14'],['Claude Opus 4.5',1,'2027-01-22'],['GPT-5.1',0,'2027-04-01']].map(g=>({n:g[0],k:g[1],d:g[2],x:Math.round((U(g[2])-now)/day)}));
$('avg').textContent=`These ${G.length} models lived ${Math.round(G.reduce((s,g)=>s+g.l,0)/G.length)} days on average.`;
$('list').innerHTML=G.map(g=>`<li>${g.n}, ${fmt(g.b)} to ${fmt(g.d)}, ${g.l} days. ${g.e}</li>`).join('')+NX.map(g=>`<li>${g.n} shuts down on ${fmt(g.d)}.</li>`).join('');
let mode=0,pick=[0,0],change=()=>{};
const val=k=>M[k][pick[k]][mode+1];
const ui=()=>{const a=val(0),b=val(1),A=M[0][pick[0]][0],B=M[1][pick[1]][0],h=a>b?A:B,l=a>b?B:A;$('na').textContent=A.replace('-','\u2011');$('nb').textContent=B;
$('say').textContent=(a===b?`A perfect balance. Both ${mode?'cost':'score'} the same.`:mode?`${h} costs ${+(Math.max(a,b)/Math.min(a,b)).toFixed(1)} times as much as ${l}.`:`${h} is heavier by ${Math.abs(a-b).toFixed(1)} points.`).replace(/-/g,'\u2011');
$('src').textContent=mode?'Weight is the blended price in US dollars per million tokens.':'Weight is the Artificial Analysis Intelligence Index, an average of nine independent tests. Higher is not better for every job.';
$('m-s').setAttribute('aria-pressed',!mode);$('m-p').setAttribute('aria-pressed',!!mode)};
const step=(k,d)=>{pick[k]=(pick[k]+d+3)%3;ui();change(k)};
$('a-').onclick=()=>step(0,-1);$('a+').onclick=()=>step(0,1);$('b-').onclick=()=>step(1,-1);$('b+').onclick=()=>step(1,1);
$('m-s').onclick=()=>{if(mode){mode=0;ui();change(0);change(1)}};$('m-p').onclick=()=>{if(!mode){mode=1;ui();change(0);change(1)}};ui();
let F=new Set;try{F=new Set(JSON.parse(localStorage.getItem('flowers')||'[]'))}catch{}

const scene3d=()=>{
const T=THREE,still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+(b-a)*rnd(),lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=t=>{t=cl(t);return t*t*(3-2*t)};
const S=new T.Scene,C=new T.PerspectiveCamera(45,1,.1,160),col=h=>new T.Color(h);S.fog=new T.Fog(0x8f5638,12,46);
const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(p||S).add(o);return o};
const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x,y,z);(p||S).add(g);return g};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.redraw=g=>{x.clearRect(0,0,w,h);g(x,w,h);t.needsUpdate=true};return t};
const std=(c,r=.7,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
// superellipsoid: soft toy-like boxes
const se=(w,h,d,e=.45,n=28)=>{const g=new T.SphereGeometry(1,n,Math.round(n*.75)),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=Math.hypot(x,z)||1,k=f(Math.min(1,q));p.setXYZ(i,f(x/q)*k*w/2,f(y)*h/2,f(z/q)*k*d/2)}g.computeVertexNormals();return g};
// reflections: teal from the left, orange from the right
{const e=new T.Scene,b=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:col(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};e.background=col(0x0c1a1c);b(0x9fd6d6,2.6,-6,1,3,3,7);b(0xffb27a,3,6,1,3,3,7);b(0xfff2dc,5,0,7,3,7,3);b(0xffe9c8,1.5,1.5,2,9,5,5);b(0x8a7a5c,.9,0,-4,8,14,4);b(0x6a6a58,.8,0,0,-8,14,8);const P=new T.PMREMGenerator(R);S.environment=P.fromScene(e,.03).texture}

// ---- sky ----
const sky=new T.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:{n:{value:0}},vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;uniform float n;void main(){float h=clamp(v.y*1.7+.06,0.,1.);vec3 d=mix(vec3(.80,.27,.10),vec3(.36,.24,.20),smoothstep(0.,.16,h));d=mix(d,vec3(.07,.26,.29),smoothstep(.10,.36,h));d=mix(d,vec3(.016,.075,.10),smoothstep(.30,.8,h));vec3 k=mix(vec3(.13,.27,.27),vec3(.035,.10,.125),smoothstep(0.,.3,h));k=mix(k,vec3(.008,.025,.04),smoothstep(.25,.8,h));gl_FragColor=vec4(mix(d,k,n),1.);\n#include <colorspace_fragment>\n}'});
const dome=mesh(new T.SphereGeometry(120,32,24),sky);dome.castShadow=dome.receiveShadow=false;
const stars=(()=>{const a=[];for(let i=0;i<420;i++){const t=rr(-Math.PI,0),y=rr(.18,.95),q=Math.sqrt(1-y*y);a.push(Math.cos(t)*q*110,y*110,Math.sin(t)*q*110)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({color:0xfff6e0,size:1.7,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));S.add(p);return p})();
const moon=mesh(new T.CircleGeometry(5,48),new T.MeshBasicMaterial({fog:false,transparent:true,map:cv(256,256,x=>{x.fillStyle='#f7ecd0';x.fillRect(0,0,256,256);x.fillStyle='#e3d3ae';for(const[a,b,c]of[[80,90,30],[170,70,18],[150,160,38],[70,180,16],[205,140,14],[110,40,12]]){x.beginPath();x.arc(a,b,c,0,7);x.fill()}})}));moon.castShadow=moon.receiveShadow=false;
const soft=cv(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
const hills=[];for(let i=0;i<13;i++){const m=mesh(se(rr(26,40),rr(5,10),10,.9,18),new T.MeshBasicMaterial({color:0x183638}),S,(i-6)*13,-1.5,-88-rr(0,8));m.castShadow=m.receiveShadow=false;hills.push(m)}

// ---- light ----
const hemi=new T.HemisphereLight(0x9fd0d2,0x3a2418,.7);S.add(hemi);
const sun=new T.DirectionalLight(0xffd9b0,2.4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:7,bottom:-4,near:1,far:40});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
const lamp=new T.PointLight(0xffc888,0,9,1.7);S.add(lamp);const fill=new T.PointLight(0xffe3bd,0,8,1.5);S.add(fill);

// ---- ground ----
const Z0=-17,GAP=3.6,END=Z0-5*GAP;
// oldest graves by the gate, open graves in the last row
const layout=tall=>{const rows=tall?[4,4,4,4,3]:[6,6,4,3],dx=tall?1.7:2.3,o=[];rows.forEach((n,j)=>{for(let i=0;i<n;i++)o.push([(i-(n-1)/2)*dx,Z0-j*GAP])});return o};
const noise=cv(256,256,x=>{for(let i=0;i<9000;i++){const v=120+rnd()*135|0;x.fillStyle=`rgba(${v},${v},${v},.35)`;x.fillRect(rnd()*256,rnd()*256,1+rnd()*1.6,1+rnd()*1.6)}});noise.wrapS=noise.wrapT=T.RepeatWrapping;
{const g=new T.PlaneGeometry(90,110,70,90);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=Math.abs(x);p.setY(i,a>7.5?(Math.sin(x*.6+z*.35)*.25+Math.sin(z*.8)*.18+.25)*Math.min(1,(a-7.5)/4)+Math.max(0,a-9)*.13:0)}g.computeVertexNormals();const n=noise.clone();n.repeat.set(40,50);n.needsUpdate=true;mesh(g,std(0x3a5c40,1,0,{bumpMap:n,bumpScale:1.2,envMapIntensity:.25}),S,0,0,-38).castShadow=false}
{const t=cv(128,512,(x,w,h)=>{for(let i=0;i<2600;i++){const y=rnd()*h,a=rnd()+rnd()-1;const q=rr(.75,1.1);x.fillStyle=`rgba(${150*q|0},${118*q|0},${82*q|0},${.5*(1-Math.abs(a)**3)})`;x.beginPath();x.ellipse(w/2+a*w*.46,y,3+rnd()*7,2+rnd()*4,0,0,7);x.fill()}});t.wrapT=T.RepeatWrapping;t.repeat.set(1,4);const m=mesh(new T.PlaneGeometry(1.5,27),std(0xffffff,1,0,{map:t,transparent:true,depthWrite:false,envMapIntensity:.2}),S,0,.012,-9);m.rotation.x=-Math.PI/2;m.castShadow=false}
{const g=new T.ConeGeometry(.022,.3,3);g.translate(0,.14,0);const n=2600,I=new T.InstancedMesh(g,std(0x4f7a4c,1,0,{envMapIntensity:.3}),n),o=new T.Object3D;for(let i=0;i<n;i++){const s=rnd()<.5?-1:1,near=rnd()<.75;o.position.set(s*(near?rr(.2,5.5):rr(5,9)),0,near?rr(-12,END+1):rr(6,END));if(o.position.z>-4&&Math.hypot(o.position.x,o.position.z)<3.4)o.position.x+=s*3.4;o.rotation.set(rr(-.35,.35),rnd()*6,rr(-.35,.35));o.scale.setScalar(rr(.5,1.35));o.updateMatrix();I.setMatrixAt(i,o.matrix)}I.receiveShadow=true;S.add(I)}

// ---- trees ----
const bark=std(0x1b2420,1,0,{envMapIntensity:.15});{const L=[],go=(p,d,l,r,n)=>{const e=p.clone().addScaledVector(d,l);L.push([p,e,r]);if(!n)return;for(let i=0;i<(n>3?2:3);i++)go(e,d.clone().add(new T.Vector3(rr(-.8,.8),rr(-.1,.55),rr(-.7,.7))).normalize(),l*rr(.62,.8),r*.6,n-1)};for(let i=0;i<15;i++){const s=i%2?1:-1;go(new T.Vector3(i>9?(i-12)*3.2:s*rr(6.8,9),0,i>9?END-1-rr(0,2):-9-i*2.4+rr(-1,1)),new T.Vector3(-s*.08,1,0).normalize(),rr(1.3,1.9),rr(.13,.2),4)}
const I=new T.InstancedMesh(new T.CylinderGeometry(.62,1,1,5),bark,L.length),q=new T.Quaternion,up=new T.Vector3(0,1,0),m=new T.Matrix4;L.forEach(([a,b,r],i)=>{const d=b.clone().sub(a),l=d.length();q.setFromUnitVectors(up,d.normalize());m.compose(a.clone().add(b).multiplyScalar(.5),q,new T.Vector3(r,l*1.04,r));I.setMatrixAt(i,m)});I.castShadow=true;S.add(I)}

// ---- gate and fence ----
const iron=std(0x22302f,.45,.8),rock=std(0x7d8a86,.95,0,{bumpMap:noise,bumpScale:1.2,envMapIntensity:.4}),GZ=-10.5,doors=[];
for(const s of[-1,1]){mesh(se(.62,2.7,.62,.25),rock,S,s*1.62,1.3,GZ);mesh(se(.84,.24,.84,.3),rock,S,s*1.62,2.72,GZ);mesh(new T.SphereGeometry(.2,20,16),rock,S,s*1.62,3,GZ);
const d=grp(S,s*1.3,0,GZ);for(let i=0;i<6;i++){const h=1.75+.32*Math.sin(i/5*1.5);mesh(new T.CylinderGeometry(.02,.02,h,6),iron,d,-s*(.08+i*.22),h/2+.06,0);mesh(new T.ConeGeometry(.045,.14,6),iron,d,-s*(.08+i*.22),h+.12,0)}for(const y of[.4,1.55])mesh(new T.BoxGeometry(1.2,.05,.04),iron,d,-s*.62,y,0);doors.push([d,s]);
for(const[g,y]of[[new T.CylinderGeometry(.02,.02,1.3,5),.65],[new T.ConeGeometry(.045,.13,5),1.36]]){const I=new T.InstancedMesh(g,iron,20),m=new T.Matrix4;for(let i=0;i<20;i++)I.setMatrixAt(i,m.makeTranslation(s*(2.15+i*.34),y,GZ));I.castShadow=true;S.add(I)}for(const y of[.35,1.1])mesh(new T.BoxGeometry(6.8,.05,.04),iron,S,s*5.4,y,GZ)}
mesh(new T.TorusGeometry(1.62,.05,8,40,Math.PI),iron,S,0,2.75,GZ);mesh(new T.TorusGeometry(1.36,.035,8,40,Math.PI),iron,S,0,2.75,GZ);
const slab='"Zilla Slab",Rockwell,Georgia,serif',paint=[];
const board=(w,h,t,f,p,x,y,z)=>{const tx=cv(w,h,f);paint.push(()=>tx.redraw(f));const m=mesh(new T.PlaneGeometry(...t),std(0xffffff,.8,0,{map:tx,transparent:true,envMapIntensity:.3}),p,x,y,z);m.castShadow=false;return m};
mesh(se(2.3,.62,.12,.25),std(0x2f2620,.8),S,0,3.02,GZ);board(768,200,[2.2,.573],(x,w,h)=>{x.fillStyle='#f3dfb4';x.font=`700 104px ${slab}`;x.textAlign='center';x.fillText('AI graveyard',w/2,h/2+34)},S,0,3.02,GZ+.075);

// ---- balance scale ----
const brass=std(0xe0a83e,.24,1),dark=std(0x8a5a1c,.38,1),stage=std(0x64716b,.9,0,{bumpMap:noise,bumpScale:1.2,envMapIntensity:.5});
const lathe=(a,m,p,x,y,z)=>mesh(new T.LatheGeometry(a.map(q=>new T.Vector2(...q)),56),m,p,x,y,z);
lathe([[2.15,0],[2.15,.06],[2.1,.14],[1.94,.17],[1.94,.29],[1.86,.34],[0,.34]],stage,S,0,0,0);
const B=grp(S,0,.34,0);lathe([[0,0],[.78,0],[.8,.06],[.74,.11],[.62,.13],[.6,.18],[.42,.24],[.2,.34],[.12,.52],[.1,.6],[.17,.66],[.17,.72],[.09,.78],[.075,1.6],[.07,2.7],[.13,2.78],[.13,2.86],[.07,2.92],[.06,3.25],[0,3.25]],brass,B);
lathe([[.61,.125],[.7,.125],[.7,.15],[.61,.15]],dark,B);
const PV=3.5,beam=grp(S,0,PV,0),LN=1.22;{const s=new T.Shape;s.moveTo(-LN,.03);s.quadraticCurveTo(-.55,.2,0,.16);s.quadraticCurveTo(.55,.2,LN,.03);s.lineTo(LN,-.03);s.quadraticCurveTo(.5,-.02,0,-.12);s.quadraticCurveTo(-.5,-.02,-LN,-.03);const g=new T.ExtrudeGeometry(s,{depth:.06,bevelSize:.018,bevelThickness:.018,bevelSegments:4,curveSegments:24});g.translate(0,0,-.03);mesh(g,brass,beam)}
for(const x of[-LN,LN])mesh(new T.SphereGeometry(.075,24,18),dark,beam,x,0,0);const hub=mesh(new T.CylinderGeometry(.17,.17,.2,36),brass,beam);hub.rotation.x=Math.PI/2;const cap=mesh(new T.CylinderGeometry(.09,.09,.24,24),dark,beam);cap.rotation.x=Math.PI/2;mesh(new T.ConeGeometry(.06,.34,20),brass,beam,0,.32,0);
{const f=(x,w)=>{x.fillStyle='#f3e6c4';x.beginPath();x.moveTo(128,20);x.arc(128,20,112,.55,Math.PI-.55);x.fill();x.strokeStyle='#3a2a14';x.lineWidth=3;for(let i=-8;i<=8;i++){const a=Math.PI/2+i*.12,l=i%4?92:80;x.beginPath();x.moveTo(128+Math.cos(a)*l,20+Math.sin(a)*l);x.lineTo(128+Math.cos(a)*106,20+Math.sin(a)*106);x.stroke()}};const d=mesh(new T.PlaneGeometry(.72,.42),std(0xffffff,.6,0,{map:cv(256,150,f),transparent:true}),S,0,PV-.27,.115);d.castShadow=false}
const nd=grp(S,0,PV,.13);mesh(new T.ConeGeometry(.022,.4,8),std(0xc22c1c,.5),nd,0,-.2,0).rotation.x=Math.PI;
const HC=1.02,pans=[-1,1].map(s=>{const g=grp(S);for(let i=0;i<3;i++){const a=i*2.094+.52,p=new T.Vector3(Math.cos(a)*.54,-HC,Math.sin(a)*.54),l=p.length(),n=17,I=new T.InstancedMesh(new T.TorusGeometry(.024,.0075,6,12),brass,n),o=new T.Object3D;for(let j=0;j<n;j++){o.position.copy(p).multiplyScalar((j+.5)/n);o.lookAt(p);o.rotateY(Math.PI/2);o.scale.set(1.75,1,1);if(j%2)o.rotateX(Math.PI/2);o.updateMatrix();I.setMatrixAt(j,o.matrix)}I.castShadow=true;g.add(I)}
lathe([[0,-.13],[.2,-.125],[.42,-.08],[.57,0],[.6,.03],[.575,.035],[.4,-.05],[.2,-.09],[0,-.095]],brass,g,0,-HC,0);const w=grp(g,0,-HC-.05,0);return{g,w,s,y:0,v:0,box:null,old:[]}});
const tint=[[0xd3dedb,.32,.55],[0xe0804f,.36,.45]];
const block=k=>{const v=val(k),m=M[k][pick[k]],q=mode?Math.sqrt(v/16):Math.pow(v/65.2,1.5),w=.62+.2*q,h=.4+.36*q,g=new T.Group,b=mesh(se(w,h,w*.86,.2,40),std(tint[k][0],tint[k][1],tint[k][2]),g,0,h/2,0),ink=k?'#2b1006':'#10262a';
const f=(x,W,H)=>{x.fillStyle=ink;x.textAlign='center';x.font=`700 172px ${slab}`;x.fillText(mode?'$'+v:v.toFixed(1),W/2,H*.56);let z=62;do{x.font=`600 ${z}px ${slab}`;z-=2}while(x.measureText(m[0]).width>W-50);x.fillText(m[0],W/2,H*.82)};
const t=cv(448,288,f);const pw=w*.92,p=mesh(new T.PlaneGeometry(pw,pw*288/448),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.6}),g,0,h*.56,w*.43+.006);p.castShadow=false;if(pw*288/448>h*.94)p.scale.setScalar(h*.94/(pw*288/448));g.h=h;return g};

// ---- robots ----
const bot=k=>{const c=k?0xe06a2b:0xeef2f0,sh=new T.MeshPhysicalMaterial({color:c,roughness:.32,clearcoat:.7,clearcoatRoughness:.2,envMapIntensity:.75}),bl=std(0x1a2224,.45,.3),gl=new T.MeshPhysicalMaterial({color:0x05090a,roughness:.08,clearcoat:1,envMapIntensity:1.1}),g=grp(S),r=grp(g),head=grp(r,0,.78,0);
mesh(se(.56,.46,.48,.5),sh,head,0,.22,0);mesh(se(.46,.34,.1,.42),gl,head,0,.215,.205);for(const s of[-1,1]){const e=mesh(new T.CylinderGeometry(.095,.105,.07,26),sh,head,s*.295,.21,0);e.rotation.z=Math.PI/2;const f=mesh(new T.CylinderGeometry(.055,.055,.08,20),bl,head,s*.3,.21,0);f.rotation.z=Math.PI/2}
const an=grp(head,k?-.14:.14,.44,0);mesh(new T.CylinderGeometry(.009,.012,.14,8),bl,an,0,.06,0);mesh(new T.SphereGeometry(.032,16,12),new T.MeshBasicMaterial({color:k?0xffc9a0:0xd9fffb}),an,0,.14,0);
const et=cv(256,128,()=>{}),ey=mesh(new T.PlaneGeometry(.34,.17),new T.MeshBasicMaterial({map:et,transparent:true,toneMapped:false}),head,0,.22,.262);ey.castShadow=ey.receiveShadow=false;
mesh(se(.34,.34,.28,.6),sh,r,0,.56,0);mesh(se(.3,.09,.25,.6),bl,r,0,.4,0);mesh(new T.CylinderGeometry(.07,.09,.08,20),bl,r,0,.755,0);mesh(se(.24,.26,.12,.4),bl,r,0,.58,-.17);mesh(new T.CircleGeometry(.035,20),new T.MeshBasicMaterial({color:k?0xffc9a0:0x9ff0ea}),r,0,.6,.143);
const limb=(x,y,l,rad,foot)=>{const q=grp(r,x,y,0);mesh(new T.SphereGeometry(rad*1.25,18,14),bl,q);mesh(new T.CapsuleGeometry(rad,l,6,14),sh,q,0,-l/2-.02,0);if(foot){mesh(se(.17,.12,.26,.55),sh,q,0,-l-.1,.035);mesh(se(.18,.045,.27,.5),bl,q,0,-l-.15,.035)}else mesh(new T.SphereGeometry(rad*1.35,18,14),bl,q,0,-l-.07,0);return q};
const o={k,g,r,head,an,L:[limb(-.09,.38,.16,.06,1),limb(.09,.38,.16,.06,1)],A:[limb(-.215,.67,.16,.045),limb(.215,.67,.16,.045)],face:'',ph:rnd()*6,x:0,z:0,walk:0,jump:0};
o.eyes=f=>{if(o.face===f)return;o.face=f;et.redraw(x=>{x.fillStyle=x.strokeStyle=k?'#ffe4c8':'#e4fffb';x.lineCap='round';x.lineWidth=17;for(const s of[-1,1]){const c=128+s*50;x.beginPath();if(f==='open'){x.roundRect(c-13,34,26,60,13);x.fill()}else if(f==='wide'){x.arc(c,64,31,0,7);x.fill()}else if(f==='happy'){x.arc(c,80,26,Math.PI*1.08,Math.PI*1.92);x.stroke()}else if(f==='sad'){x.moveTo(c-20,s<0?74:58);x.lineTo(c+20,s<0?58:74);x.stroke()}else{x.moveTo(c-18,66);x.lineTo(c+18,66);x.stroke()}}})};o.eyes('open');return o};
const bots=[bot(0),bot(1)];
const lan=grp(S);{mesh(new T.CylinderGeometry(.055,.065,.03,14),iron,lan,0,-.2,0);mesh(new T.ConeGeometry(.075,.06,14),iron,lan,0,-.045,0);mesh(new T.CylinderGeometry(.042,.042,.13,14),new T.MeshBasicMaterial({color:0xffcf80}),lan,0,-.125,0);mesh(new T.TorusGeometry(.035,.007,6,16),iron,lan,0,-.005,0);for(let i=0;i<4;i++)mesh(new T.CylinderGeometry(.005,.005,.14,5),iron,lan,Math.cos(i*1.571)*.052,-.125,Math.sin(i*1.571)*.052);lan.traverse(m=>m.castShadow=false)}

// ---- graves ----
const SW=1.16,shapes=[(s,w,h)=>{s.moveTo(-w,0);s.lineTo(-w,h-w);s.absarc(0,h-w,w,Math.PI,0,true);s.lineTo(w,0)},(s,w,h)=>{s.moveTo(-w,0);s.lineTo(-w,h-.34);s.quadraticCurveTo(-w+.02,h-.2,-w+.17,h-.22);s.quadraticCurveTo(0,h+.22,w-.17,h-.22);s.quadraticCurveTo(w-.02,h-.2,w,h-.34);s.lineTo(w,0)},(s,w,h)=>{s.moveTo(-w,0);s.lineTo(-w,h-.2);s.lineTo(-w+.2,h);s.lineTo(w-.2,h);s.lineTo(w,h-.2);s.lineTo(w,0)}].map((f,i)=>{const s=new T.Shape,h=[1.62,1.5,1.5][i];f(s,SW/2,h);const g=new T.ExtrudeGeometry(s,{depth:.17,bevelSize:.028,bevelThickness:.028,bevelSegments:4,curveSegments:26});g.translate(0,0,-.085);const u=g.attributes.uv;for(let j=0;j<u.count;j++)u.setXY(j,u.getX(j)*.8,u.getY(j)*.8);return g});
const stone=[std(0xaebbb8,.92,0,{bumpMap:noise,bumpScale:.9,envMapIntensity:.4}),std(0xc67d59,.92,0,{bumpMap:noise,bumpScale:.9,envMapIntensity:.4})],soil=std(0x4a3524,1,0,{bumpMap:noise,bumpScale:1.6,envMapIntensity:.2}),moss=std(0x47683f,1,0,{bumpMap:noise,bumpScale:1.2,envMapIntensity:.2});
const wrap=(x,t,W)=>{const o=[];let l='';for(const w of t.split(' ')){if(x.measureText(l+w).width>W&&l){o.push(l.trim());l=''}l+=w+' '}o.push(l.trim());return o};
const cut=(x,t,X,Y,c)=>{x.fillStyle='rgba(255,255,255,.30)';x.fillText(t,X+2,Y+2.5);x.fillStyle=c;x.fillText(t,X,Y)};
const petal=[0xfff3dc,0xf2b84b,0xe8604a].map(c=>std(c,.7)),stem=std(0x4e8a4e,.8),flower=()=>{const g=new T.Group,n=5;for(let j=0;j<3;j++){const q=grp(g,(j-1)*.085,0,.02*j);q.rotation.z=(1-j)*.24;const h=.3+.05*(j%2);mesh(new T.CylinderGeometry(.008,.01,h,6),stem,q,0,h/2,0);const f=grp(q,0,h,0);f.rotation.x=.9;for(let i=0;i<n;i++){const p=mesh(se(.075,.03,.05,.9,10),petal[j],f,Math.cos(i*1.257)*.05,0,Math.sin(i*1.257)*.05);p.rotation.y=-i*1.257}mesh(new T.SphereGeometry(.026,10,8),petal[(j+1)%3],f,0,.015,0)}return g};
const yard=G.map((d,i)=>{const s=i%2?1:-1,g=grp(S);g.rotation.y=rr(-.07,.07);const b=grp(g);b.rotation.set(rr(-.04,.02),0,rr(-.035,.035));const st=mesh(shapes[i%3],stone[d.k],b,0,.02,0);st.userData.i=i;mesh(se(1.5,.2,.5,.4),stone[d.k],g,0,.05,0);mesh(se(1.35,.26,1.5,.8),moss,g,0,0,1);for(let j=0;j<4;j++)mesh(se(rr(.1,.22),rr(.08,.14),rr(.1,.2),.8,10),rock,g,rr(-.8,.8),.03,rr(.3,1.9));
const ink=d.k?'#2a1108':'#142325';board(512,620,[1.02,1.235],(x,W)=>{x.textAlign='center';let z=70;do{x.font=`700 ${z}px ${slab}`;z-=2}while(x.measureText(d.n).width>W-90);cut(x,d.n,W/2,188,ink);x.font=`600 33px Figtree,system-ui,sans-serif`;cut(x,fmt(d.b),W/2,248,ink);cut(x,'to '+fmt(d.d),W/2,288,ink);x.fillStyle=ink;x.fillRect(W/2-46,312,92,3);x.font=`600 43px ${slab}`;wrap(x,d.e,W-76).forEach((l,j)=>cut(x,l,W/2,372+j*49,ink));x.font=`600 32px Figtree,system-ui,sans-serif`;cut(x,d.l.toLocaleString('en')+' days',W/2,565,ink)},b,0,.70,.118);
const f=flower();f.position.set(s*.4,.08,.5);f.scale.setScalar(F.has(d.n)?.85:0);g.add(f);return{g,b,s,f,d,t:F.has(d.n)?.85:0}});
NX.forEach((d,j)=>{const i=G.length+j,s=i%2?1:-1,g=grp(S);const h=mesh(new T.PlaneGeometry(.95,1.75),new T.MeshBasicMaterial({color:0x040706}),g,0,.05,.95);h.rotation.x=-Math.PI/2;h.castShadow=h.receiveShadow=false;for(const[x,z,w,l]of[[-.56,.95,.24,2],[.56,.95,.24,2],[0,1.92,1.3,.22],[0,0,1.3,.22]])mesh(se(w,.24,l,.6,16),soil,g,x,.04,z);mesh(se(.55,.5,1.3,.95),soil,g,s*.82,.05,.9);
const wood=std(0x7a5532,.85,0,{bumpMap:noise,bumpScale:1});mesh(se(.1,1.5,.08,.3,14),wood,g,0,.7,-.05);mesh(se(1.2,.86,.09,.2,30),wood,g,0,1.18,.02);board(512,360,[1.12,.79],(x,W)=>{x.textAlign='center';x.fillStyle='#fff1d4';x.font=`700 128px ${slab}`;x.fillText(d.x>0?d.x:'Gone',W/2,122);x.font='600 36px Figtree,system-ui,sans-serif';x.fillText(d.x>0?(d.x===1?'day left':'days left'):'rest in peace',W/2,170);let z=66;do{x.font=`700 ${z}px ${slab}`;z-=2}while(x.measureText(d.n).width>W-50);x.fillText(d.n,W/2,256);x.font='600 34px Figtree,system-ui,sans-serif';x.fillText(fmt(d.d),W/2,310)},g,0,1.18,.075);
const q=grp(g,s*.84,.3,.9);q.rotation.z=s*.2;mesh(new T.CylinderGeometry(.022,.022,1.15,8),wood,q,0,.62,0);mesh(se(.26,.34,.05,.5,14),std(0x8d9a9a,.35,.9),q,0,0,0);mesh(new T.CylinderGeometry(.02,.02,.2,8),wood,q,0,1.2,0).rotation.z=1.57;yard.push({g,b:g,s,d,open:1})});

// ---- air ----
const flies=Array.from({length:46},()=>({x:rr(-5,5),y:rr(.25,2.2),z:rr(-13,END),p:rnd()*9})),fg=new T.BufferGeometry;fg.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(138),3));const fp=new T.Points(fg,new T.PointsMaterial({map:soft,color:0xffd98a,size:.09,transparent:true,depthWrite:false,opacity:0}));fp.frustumCulled=false;S.add(fp);
const mist=Array.from({length:14},(_,i)=>{const m=mesh(new T.PlaneGeometry(rr(7,11),rr(1.1,2)),new T.MeshBasicMaterial({map:soft,color:0x9fc4be,transparent:true,opacity:0,depthWrite:false,fog:false}),S,rr(-3,3),rr(.3,.7),-14-i*1.5);m.castShadow=m.receiveShadow=false;m.p=rnd()*9;return m});
const bats=Array.from({length:6},(_,i)=>{const g=grp(S),m=new T.MeshBasicMaterial({color:0x0a1213,side:2,fog:false}),w=[-1,1].map(s=>{const f=new T.Shape;f.moveTo(0,.09);f.lineTo(s*.34,.2);f.lineTo(s*.62,.02);f.lineTo(s*.42,.02);f.lineTo(s*.3,-.1);f.lineTo(s*.16,-.02);f.lineTo(0,-.12);const q=mesh(new T.ShapeGeometry(f),m,g);q.castShadow=false;return q});return{g,w,p:i*1.05,r:rr(2.5,5.5)}});
const puff=[];const burst=(p,c)=>{if(still)return;for(let i=0;i<14;i++){const m=new T.Sprite(new T.SpriteMaterial({map:soft,color:c,transparent:true,opacity:.5,depthWrite:false}));m.position.copy(p);const a=rnd()*6.28;m.v=new T.Vector3(Math.cos(a)*rr(.5,1.5),rr(.1,.8),Math.sin(a)*rr(.5,1.5));m.life=1;S.add(m);puff.push(m)}};

// ---- weights dropping ----
let ang=0,av=0,shake=0,cheer=0;
change=k=>{const p=pans[k];if(p.box){p.old.push({o:p.box,v:2.4,x:0});}p.box=block(k);p.w.add(p.box);p.y=still?0:3.4;p.v=0;p.air=!still;cheer=0;bots[k].jump=0};
change(0);change(1);pans[0].y=still?0:2.6;pans[1].y=still?0:4.1;
if(document.fonts)Promise.all(['700 40px "Zilla Slab"','600 40px "Zilla Slab"','600 30px Figtree'].map(f=>document.fonts.load(f))).then(()=>{paint.forEach(f=>f());pans.forEach((p,k)=>{if(p.box){p.w.remove(p.box);p.box=block(k);p.w.add(p.box)}})}).catch(()=>{});

// ---- wide view, visits and flowers ----
const tags=yard.map((y,i)=>{const b=document.createElement('button');b.className=y.open?'o':'k'+y.d.k;b.textContent=y.d.n.replace(/Claude (?=.*[a-z])/,'').replace(/-/g,'\u2011');b.setAttribute('aria-label',(y.open?'Go to the open grave of ':'Go to the grave of ')+y.d.n);b.onclick=e=>visit(i,!e.detail);$('tags').append(b);return b});
let sel=-1,home=false;
const label=()=>{const on=sel>=0,y=yard[sel];document.body.classList.toggle('visit',on);document.body.classList.toggle('home',home&&!on);if(!on)return;$('fw').hidden=!!y.open;if(!y.open)$('fw').textContent=F.has(y.d.n)?'Flower left':'Leave a flower';$('who').textContent=y.open?`${y.d.n}, open grave, shuts down on ${fmt(y.d.d)}`:`${y.d.n}. ${y.d.e}`};
const give=i=>{const y=yard[i];if(!y||y.open)return;const n=y.d.n;if(F.has(n)){F.delete(n);y.t=0}else{F.add(n);y.t=.85}try{localStorage.setItem('flowers',JSON.stringify([...F]))}catch{}label()};
const visit=(i,key)=>{sel=(i+yard.length)%yard.length;go();label();if(key)$('next').focus({preventScroll:true})};
const back=key=>{const o=sel;if(o<0)return;sel=-1;go();label();if(key)setTimeout(()=>tags[o].focus({preventScroll:true}),50)};
$('fw').onclick=()=>give(sel);$('next').onclick=()=>visit(sel+1);$('prev').onclick=()=>visit(sel-1);$('all').onclick=e=>back(!e.detail);
addEventListener('keydown',e=>{if(sel<0)return;if(e.key==='Escape')back(true);if(e.key==='ArrowRight')visit(sel+1);if(e.key==='ArrowLeft')visit(sel-1)});
const ray=new T.Raycaster,mp=new T.Vector2,mo=new T.Vector2,st=$('stage');
const hit=e=>{mp.set(e.clientX/innerWidth*2-1,1-e.clientY/H*2);ray.setFromCamera(mp,C);const h=ray.intersectObjects(yard.map(y=>y.b),true)[0];if(!h)return -1;let o=h.object;while(o.parent&&!yard.some(y=>y.b===o))o=o.parent;return yard.findIndex(y=>y.b===o)};
let sx=0,sy=0,swiped=false;st.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;swiped=false},{passive:true});
st.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx;if(sel>=0&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-sy)*1.6){swiped=true;visit(sel+(dx<0?1:-1))}},{passive:true});
st.addEventListener('click',e=>{if(swiped||e.target.closest('button')||!home&&sel<0)return;const i=hit(e);if(i<0)return;if(sel<0)visit(i);else if(i===sel)give(i)});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mo.set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)});

// ---- camera ----
let laid0=0;const relay=()=>lay();let W=0,H=0,pr=Math.min(devicePixelRatio||1,1.75);const size=()=>{const w=innerWidth,h=$('gl').clientHeight||innerHeight;if(w===W&&h===H)return;W=w;H=h;R.setPixelRatio(pr);R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();relay()};
const v=(x,y,z)=>new T.Vector3(x,y,z),tr=2;
let fov=45,ovr=0;const eye=v(0,0,0),look=v(0,0,0),isTall=()=>C.aspect<.8;
let laid=null;const lay=()=>{const t=isTall();if(laid===t)return;laid=t;layout(t).forEach(([x,z],i)=>yard[i].g.position.set(x,0,z))};
const wide=()=>{const t=isTall(),rows=t?5:4,w=t?3.2:7,cz=Z0-(rows-1)*GAP/2,f=t?24:28,k=Math.tan(f*Math.PI/360),a=(t?51:43)*Math.PI/180,dep=(rows-1)*GAP/2,h=dep*Math.sin(a)+(t?1.9:2.1);
const d=Math.max(w/(k*C.aspect)+dep*Math.cos(a)*.75,h/(k*(t?.8:.8)));const off=t?1.25:1.1;return{e:v(0,Math.sin(a)*d,cz-off+Math.cos(a)*d),l:v(0,.4,cz-off),f,o:1}};
const spot=i=>{const y=yard[i],t=isTall(),p=y.g.position,f=t?58:45,k=Math.tan(f*Math.PI/360),d=t?cl(.83/(k*C.aspect),2.7,3.25):3.1;return{e:v(p.x+(t?0:.3),y.open?1.9:1.15,p.z+d+(y.open?.15:0)),l:v(p.x+(t?.02:.22),y.open?.66:t?.62:.76,p.z),f,o:0}};
const road=s=>{const tall=isTall(),D=tall?Math.max(9.6,4.68/C.aspect):10.2,wd=wide(),K=[[0,v(0,2.5,D),v(0,1.72,0),45],[.27,v(0,6.4,4.4),v(0,2.6,-7),45],[.5,v(0,3.6,-4),v(0,2,-12),45],[.7,v(0,1.7,-10.2),v(0,1.2,-18),45],[1,wd.e,wd.l,wd.f]],t=cl(s/tr);let i=0;while(i<3&&t>K[i+1][0])i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(4,i+2)],u=(t-b[0])/(c[0]-b[0]);
if(i===3){const q=sm(u),e=b[1].clone().lerp(c[1],q);e.z-=Math.sin(q*Math.PI)*1.5;return{e,l:b[2].clone().lerp(c[2],q),f:lerp(45,wd.f,q),o:q}}
const cr=j=>{const m0=c[j].clone().sub(a[j]).multiplyScalar((c[0]-b[0])/(c[0]-a[0])),m1=(i===2?c[j].clone().sub(b[j]).multiplyScalar(.6):d[j].clone().sub(b[j]).multiplyScalar((c[0]-b[0])/(d[0]-b[0])));if(i===0)m0.set(0,0,0);const u2=u*u,u3=u2*u;return b[j].clone().multiplyScalar(2*u3-3*u2+1).addScaledVector(m0,u3-2*u2+u).addScaledVector(c[j],-2*u3+3*u2).addScaledVector(m1,u3-u2)};return{e:cr(1),l:cr(2),f:45,o:0}};
// a flight from wherever the camera is now to the chosen view
let fly=null;const go=()=>{fly={e:eye.clone(),l:look.clone(),f:fov,o:ovr,t:0,d:0}};
const place=(s,dt)=>{const g=sel>=0?spot(sel):road(s);if(!fly){eye.copy(g.e);look.copy(g.l);fov=g.f;ovr=g.o;return}const far=fly.e.distanceTo(g.e);if(!fly.d)fly.d=still?.001:cl(.9+far*.05,1.1,2.1);fly.t+=dt/fly.d;const u=fly.t>=1?1:(x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2)(fly.t);eye.lerpVectors(fly.e,g.e,u);look.lerpVectors(fly.l,g.l,u);fov=lerp(fly.f,g.f,u);ovr=lerp(fly.o,g.o,u);if(!fly.o&&!g.o){const a=Math.sin(u*Math.PI);eye.y+=a*Math.min(3.6,1.7+far*.14);eye.z+=a*1.2}if(fly.t>=1)fly=null};

const tmp=v(0,0,0),dusk=col(0x8f5638),night=col(0x14302f),hd=col(0x4a3f3a),hn=col(0x0c1f22);const tmpC=col(0x9fc6d6);addEventListener('resize',size);size();let sc=scrollY/innerHeight,last=0,slow=0,tm=0;
const frame=ms=>{requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;tm+=dt;const t=still?0:tm;size();
if(pr>1&&tm>2){slow=slow*.95+(dt>.03?1:0)*.05;if(slow>.6){pr=Math.max(1,pr-.25);slow=0;W=0}}
const tgt=scrollY/innerHeight;sc=still?tgt:sc+(tgt-sc)*(1-Math.exp(-dt*9));const top=st.getBoundingClientRect().top;if(sel>=0&&tgt<tr-.15){sel=-1;go();label()}place(sc,dt);const nt=sm((sc-.35)/1.1),hm=ovr>.93&&top>-40&&top<40;if(hm!==home){home=hm;label()}
if(Math.abs(C.fov-fov)>.01){C.fov=fov;C.updateProjectionMatrix()}
if(home&&sel<0){C.updateMatrixWorld();const gx=isTall()?1.7:2.3;yard.forEach((y,i)=>{tmp.copy(y.g.position);tmp.y=y.open?.2:0;tmp.z+=y.open?.5:.62;mp.set(tmp.x+gx,0);const far=tmp.clone().setX(mp.x).project(C).x;tmp.project(C);tags[i].style.maxWidth=Math.max(44,(far-tmp.x)/2*W-4).toFixed(0)+'px';tags[i].style.transform=`translate(-50%,-50%) translate(${((tmp.x+1)/2*W).toFixed(1)}px,${((1-tmp.y)/2*H).toFixed(1)}px)`})}
// scale
const near=sc<2;let load=[0,0];pans.forEach((p,k)=>{if(p.air){p.v-=15*dt;p.y+=p.v*dt;if(p.y<=0){p.y=0;const hit=-p.v;p.air=hit>1.6;p.v=hit>1.6?hit*.2:0;if(hit>1.6){av+=p.s*-1*hit*(mode?5:6);shake=.05;p.w.getWorldPosition(tmp);burst(tmp,k?0xffb28a:0xcdeeea)}}}if(p.box)p.box.position.y=p.y;load[k]=p.y<.05?val(k):0;
p.old=p.old.filter(q=>{q.v-=11*dt;q.x+=dt*2.6;q.o.position.set(p.s*q.x,q.o.position.y+q.v*dt+.0,q.x*.6);q.o.rotation.z-=p.s*dt*5;if(still||q.o.position.y<-3.4){p.w.remove(q.o);return false}return true})});
const mx=Math.max(...load,1),goal=cl((load[0]-load[1])/mx*110,-15,15);av+=((goal-ang)*20-av*2.1)*dt;ang+=av*dt;ang=cl(ang,-21,21);if(still){ang=goal;av=0}
const ra=ang*Math.PI/180+(still?0:Math.sin(t*1.1)*.004);beam.rotation.z=ra;nd.rotation.z=ra;pans.forEach(p=>{p.g.position.set(p.s*Math.cos(ra)*LN,PV+p.s*Math.sin(ra)*LN,0);p.g.rotation.z=cl(-av*.0035*p.s*p.s,-.16,.16);p.g.rotation.y=Math.sin(t*.6+p.s)*.06});
cheer+=dt;const A=val(0),Bv=val(1),win=A===Bv?-1:(A>Bv)===!mode?0:1,set=!pans[0].air&&!pans[1].air;
// robots
bots.forEach((b,k)=>{let tx,tz,ry,sca,lift=0;const s=k?1:-1;if(sc<1.15){tx=s*1.02;tz=.72;ry=-s*.18;sca=.92;b.g.position.set(tx,.34,tz);b.x=tx;b.z=tz;b.walk=0}else{const mine=sel>=0&&yard[sel].d.k===k;if(!mine&&!still&&(b.next===undefined||t>b.next)){b.next=t+rr(5,9);const o=yard.map((y,i)=>i).filter(i=>yard[i].d.k===k);b.at=o[rnd()*o.length|0]}const y=yard[mine?sel:b.at??(k?0:1)],p=y.g.position,tall=isTall(),e=p.x>0?-1:1;tx=p.x+(mine?(tall?.6:.98):.8*e);tz=p.z+(tall?.3:.42);sca=mine?(tall?.5:.66):.62;if(sc<1.3){b.x=s*.5;b.z=-9}const dx=tx-b.x,dz=tz-b.z,dd=Math.hypot(dx,dz),q=still?dd:Math.min(dd,Math.max(1.7,dd*2.6)*dt),mv=dd>.02;if(mv){b.x+=dx/dd*q;b.z+=dz/dd*q}b.walk=lerp(b.walk,mv&&dd>.06?1:0,.15);b.dir=mv&&dd>.12?Math.atan2(dx,dz):-.3;b.g.position.set(b.x,0,b.z);ry=b.dir}
b.g.scale.setScalar(sca);let d=ry-b.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));b.g.rotation.y+=d*(still?1:Math.min(1,dt*8));b.ph+=dt*(b.walk*11+1.6);const sw=Math.sin(b.ph)*b.walk*.75,id=Math.sin(b.ph)*(1-b.walk);
let la=0,lr=0,hx=0,hz=0,face='open';if(sc<1.15){const w=win===k,l=win>=0&&!w;if(!set){hx=-.42;la=lr=-.35;face='wide'}else if(w){const j=Math.abs(Math.sin(cheer*6.5))*Math.exp(-cheer*.35);lift=j*.2;la=-2.75-.25*Math.sin(cheer*13);lr=-2.75+.25*Math.sin(cheer*13);hx=-.16;face='happy'}else if(l){hx=cheer<1.6?-.4:.24;la=lr=cheer<1.6?-.5:.1;face=cheer<1.6?'wide':'sad'}hz=mo.x*.0}else{hx=b.walk>.4?0:.2;face=b.walk>.4?'open':'sad'}
if(face==='open'&&(t+k*1.7)%3.7<.13)face='blink';b.eyes(face);b.lift=lerp(b.lift||0,lift,still?1:.5);b.r.position.y=b.lift+Math.abs(sw)*.05+id*.006;b.L[0].rotation.x=sw;b.L[1].rotation.x=-sw;const e=still?1:.18;b.A[0].rotation.x=lerp(b.A[0].rotation.x,la-sw*.8,e);b.A[1].rotation.x=lerp(b.A[1].rotation.x,(sc>=1.15?-1.15:lr)+sw*.3,e);b.A[0].rotation.z=-.22-.1*b.lift;b.A[1].rotation.z=.22;b.head.rotation.x=lerp(b.head.rotation.x,hx,e*.8);b.head.rotation.y=lerp(b.head.rotation.y,sc<1.15?mo.x*.35:0,.08);b.an.rotation.z=Math.sin(t*5+k)*.06+sw*.15});
// lantern goes with whichever robot is closer to the grave in view
{const on1=sel>=0,q=on1?yard[sel].g.position:look,b=bots[on1?yard[sel].d.k:1],a=b.g.rotation.y;b.r.updateWorldMatrix(true,true);tmp.set(0,-.27,0);b.A[1].localToWorld(tmp);lan.position.copy(tmp);lan.rotation.z=Math.sin(t*2.2)*.12;lan.visible=sc>1.3;lamp.position.set(tmp.x,tmp.y+.05,tmp.z+.25);fill.position.set(q.x,1.9,q.z+2.3);const on=sm((sc-1.25)/.5);lamp.intensity=on*(3+ovr*7+(still?0:Math.sin(t*9)*.25+Math.sin(t*23)*.2));fill.intensity=on*7.5*(1-ovr)}
yard.forEach((y,i)=>{if(!y.f)return;const c=y.f.scale.x,n=c+(y.t-c)*(still?1:Math.min(1,dt*7));y.f.scale.setScalar(n);y.f.rotation.z=Math.sin(t*1.7+i)*.05+(y.t-n)*.5;y.f.visible=n>.01});
doors.forEach(([d,s])=>{d.rotation.y=-s*1.75*sm((sc-.75)/.65)*-1});
// mood
sky.uniforms.n.value=nt;S.fog.color.lerpColors(dusk,night,nt);{const far=eye.distanceTo(look);S.fog.near=lerp(lerp(14,5,nt),far*.9,ovr);S.fog.far=lerp(lerp(60,30,nt),far*1.75,ovr)}hemi.intensity=lerp(lerp(.75,.42,nt),.72,ovr);sun.color.setHex(0xffd9b0).lerp(tmpC,nt);sun.intensity=lerp(lerp(2.5,1.25,nt),2.3,ovr);hills.forEach(h=>h.material.color.lerpColors(hd,hn,nt));stars.material.opacity=nt*.9;moon.material.opacity=sm(nt*1.6-.5);
const q0=sm((sc-.6)/.8),cz=lerp(0,look.z,q0),cx=lerp(0,look.x,q0),sw=lerp(6,11.5,ovr);if(Math.abs(sun.shadow.camera.right-sw)>.05){Object.assign(sun.shadow.camera,{left:-sw,right:sw,top:sw+1,bottom:-sw});sun.shadow.camera.updateProjectionMatrix()}sun.target.position.set(cx,.6,cz);sun.position.set(cx+lerp(3.6,-4.5,nt),8.5,cz+lerp(6,4.5,nt));dome.position.set(eye.x,0,eye.z);stars.position.copy(dome.position);moon.position.set(eye.x+(isTall()?8.5:20),C.aspect<.8?25:25,eye.z-84);moon.lookAt(eye);hills.forEach(h=>{h.position.z+=(eye.z-94-h.position.z)});
if(!still){bats.forEach((b,i)=>{const a=t*.55+b.p;b.g.position.set(moon.position.x*.0+eye.x+(C.aspect<.8?1.4:4.4)+Math.cos(a)*b.r,8.6+Math.sin(a*1.7)*1.1+i*.3,eye.z-22+Math.sin(a)*2);b.g.visible=nt>.3&&ovr<.4;const w=Math.sin(t*15+i*2)*.75;b.w[0].rotation.y=w;b.w[1].rotation.y=-w;b.g.rotation.z=Math.cos(a)*.3});
const p=fg.attributes.position;flies.forEach((q,i)=>p.setXYZ(i,q.x+Math.sin(t*.5+q.p)*.6,q.y+Math.sin(t*.9+q.p*2)*.3,q.z+Math.cos(t*.4+q.p)*.6));p.needsUpdate=true;fp.material.opacity=nt*(.75+.2*Math.sin(t*3));
mist.forEach((m,i)=>{m.position.x=Math.sin(t*.09+m.p)*3.2;m.material.opacity=(1-ovr)*nt*.17*sm((eye.z-m.position.z-1.5)/4)});}
for(let i=puff.length-1;i>=0;i--){const m=puff[i];m.life-=dt*1.5;m.position.addScaledVector(m.v,dt);m.v.multiplyScalar(1-dt*3);m.scale.setScalar(.16+(1-m.life)*.45);m.material.opacity=Math.max(0,m.life)*.32;if(m.life<=0){S.remove(m);m.material.dispose();puff.splice(i,1)}}
shake*=Math.exp(-dt*9);C.position.copy(eye);if(!still){C.position.x+=Math.sin(t*61)*shake+(sc<1?mo.x*.5*(1-sc):mo.x*.12*(1+ovr*9))+Math.sin(t*.4)*.03;C.position.y+=Math.cos(t*53)*shake+Math.sin(t*.55)*.02-(sc<1?mo.y*.2*(1-sc):0)}C.lookAt(look);R.render(S,C)};
R.domElement.dataset.on=1;requestAnimationFrame(frame)};
try{scene3d()}catch(e){console.error(e);$('gl').remove();$('yard').style.height='auto';$('list').className='show'}
}
