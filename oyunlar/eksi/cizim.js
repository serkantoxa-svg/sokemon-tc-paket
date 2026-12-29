// Çizim: hazır ışık haritası, ıslak zemin yansıması, parlak karoda ekran yansıması, ışık taşması, film rengi.
const MT = { // sütun sıralı 4x4
  bir: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  carp(a, b) { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]; return o; },
  bakis(aci, or, n, f) { const t = 1 / Math.tan(aci / 2); return new Float32Array([t / or, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); },
  // kamera: yon 0 = -z, sağa artar; eg yukarı; yat yana yatma
  goz(p, yon, eg, yat = 0, aynaY = null) {
    const cy = Math.cos(yon), sy = Math.sin(yon), ce = Math.cos(eg), se = Math.sin(eg); let f = [sy * ce, se, -cy * ce], r = [cy, 0, sy], u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
    if (yat) { const c = Math.cos(yat), s = Math.sin(yat), r2 = r.map((v, i) => v * c + u[i] * s); u = u.map((v, i) => v * c - r[i] * s); r = r2; }
    let P = p; if (aynaY !== null) { P = [p[0], 2 * aynaY - p[1], p[2]]; f = [f[0], -f[1], f[2]]; r = [r[0], -r[1], r[2]]; u = [u[0], -u[1], u[2]]; }
    const d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; return new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -d(r, P), -d(u, P), d(f, P), 1]);
  },
  yer(x, y, z, yon = 0, ol = 1, oy = null, oz = null, eg = 0, yat = 0) { const c = Math.cos(yon), s = Math.sin(yon), a = [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1], M = new Float32Array(a); let R = M; if (eg) { const e = Math.cos(eg), g = Math.sin(eg); R = MT.carp(R, new Float32Array([1, 0, 0, 0, 0, e, g, 0, 0, -g, e, 0, 0, 0, 0, 1])); } if (yat) { const e = Math.cos(yat), g = Math.sin(yat); R = MT.carp(R, new Float32Array([e, g, 0, 0, -g, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])); } const S = [ol, oy ?? ol, oz ?? Math.abs(ol)]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R[i * 4 + j] *= S[i]; R[12] = x; R[13] = y; R[14] = z; return R; },
  // bir noktanın çevresinde dönüş
  cevre(px, py, pz, yon = 0, eg = 0, yat = 0, ol = 1) { return MT.carp(MT.yer(px, py, pz, yon, ol, null, null, eg, yat), MT.yer(-px, -py, -pz)); }
};
const CIZ = (() => {
  let gl, tuval, hf, KY = 2, prW, prI, prB, prS, prD, prU, prC, VB, isikT, isikF, isikTx = [], LMB = 2048, hdr = {}, blo = [], yan, sirketT, afisT, tabT, guT, teT, yuT, ahT, egri = new Float32Array(12 * 4), sonVP = MT.bir(), ilk = 1, sonG = '', W = 1, Hh = 1;
  let hW, hI, matT;
  const AYAR = { olcek: 1, ssr: 1, yansi: .5, ms: 4, bloom: 6 };
  const derle = (v, f, ad) => { const s = (t, k) => { const q = gl.createShader(t); gl.shaderSource(q, '#version 300 es\n' + k); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw new Error(ad + ': ' + gl.getShaderInfoLog(q)); return q; }, p = gl.createProgram(); gl.attachShader(p, s(gl.VERTEX_SHADER, v)); gl.attachShader(p, s(gl.FRAGMENT_SHADER, f)); ['aP', 'aN', 'aU', 'aL', 'aM', 'aC'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(ad + ': ' + gl.getProgramInfoLog(p)); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p, u }; };

  // ---------- gölgelendirici ortak ----------
  const ORT = q => `precision highp float;precision highp int;precision mediump sampler2DArray;
#define KALITE ${q}
uniform vec3 uKam;uniform float uZ,uSis,uSu,uPoz,uYanVar,uOnVar,uUst;uniform vec4 uG;uniform vec3 uSon[6],uBant,uOrt;uniform sampler2D uLm,uGu,uTe,uYa,uOn,uAh;uniform sampler2DArray uAf,uTb;uniform mat4 uOVP;uniform vec2 uEk;uniform vec4 uKr[12];uniform int uKn;
in vec3 vP,vN,vL;in vec2 vU;in vec2 vI;flat in int vM;in vec3 vC;in float vW;out vec4 o;
float sat(float x){return clamp(x,0.,1.);}
float kenar(float q,float w,float s){return smoothstep(-s,s,w-abs(q))*min(1.,w*1.6/s+.0);}
// koridor kutusuna göre yansıma: lambalar tam yerinde görünür
vec3 cevre(vec3 p,vec3 d,float r){
  vec3 a,b;bool sal=abs(p.x)<2.02;if(sal){a=vec3(-2.,0.,-34.);b=vec3(2.,2.9,4.);}else if(p.z>-10.){a=vec3(-16.,0.,0.);b=vec3(2.,2.9,4.);}else{a=vec3(-2.,0.,-34.);b=vec3(16.,2.9,-30.);}
  d+=vec3(1e-5);vec3 t3=max((a-p)/d,(b-p)/d);float t=max(0.,min(min(t3.x,t3.y),t3.z));vec3 h=p+d*t;vec3 c;
  float gr=dot(uG.xyz,vec3(.4,.4,.2));vec3 taban=uOrt;
  if(t3.y<=t3.x&&t3.y<=t3.z){if(d.y<0.){c=taban*.42;c+=.05*uOrt;}else{c=taban*.62;float s=.012+r*t*.75;
    float i=floor(-h.z/3.);float L=kenar(h.x,.16,s)*kenar(mod(h.z,3.)-1.5,.75,s)*(mod(i,2.)<.5?uG.x:uG.y)*step(h.z,.0)*step(-30.,h.z);
    float K2=(kenar(h.z-2.,.16,s)+kenar(h.z+32.,.16,s))*kenar(mod(h.x+1.75,3.5)-1.75,.75,s)*uG.z;
    c+=vec3(6.2,6.,5.5)*(L+K2)+vec3(9.,.35,.2)*uG.w*kenar(h.x,.1,s)*kenar(h.z+15.,.1,s);} }
  else{c=taban*.8;float y=h.y;c*=mix(.72,1.05,smoothstep(0.,2.6,y));if(sal&&t3.x<t3.z&&h.x<0.&&abs(y-1.55)<.8&&h.z<-5.&&h.z>-22.2){float q=abs(mod(h.z+5.6+1.6,3.2)-1.6);c*=mix(1.,.55,smoothstep(.6+r*t*.4,.6-r*t*.4-.02,q));}}
  return c;}
#if KALITE>1
vec4 ekranYan(vec3 p,vec3 d,float r){
  if(uOnVar<.5)return vec4(0.);float s=.10,t=.05,on=0.;vec4 q;bool v=false;
  for(int i=0;i<26;i++){on=t;t+=s;s*=1.19;q=uOVP*vec4(p+d*t,1.);if(q.w<.05)return vec4(0.);vec2 k=q.xy/q.w*.5+.5;if(k.x<0.||k.y<0.||k.x>1.||k.y>1.)return vec4(0.);float z=textureLod(uOn,k,0.).a;if(q.w>z+.015&&q.w<z+.12+s*1.3){v=true;break;}}
  if(!v)return vec4(0.);float a=on,b=t;for(int i=0;i<6;i++){float m=(a+b)*.5;q=uOVP*vec4(p+d*m,1.);if(q.w>textureLod(uOn,q.xy/q.w*.5+.5,0.).a+.008)b=m;else a=m;}
  q=uOVP*vec4(p+d*b,1.);vec2 k=q.xy/q.w*.5+.5,e=smoothstep(vec2(0.),vec2(.08),k)*smoothstep(vec2(0.),vec2(.08),1.-k);if(abs(q.w-textureLod(uOn,k,0.).a)>.25)return vec4(0.);
  return vec4(min(textureLod(uOn,k,clamp(log2(1.+r*b*60./max(q.w,.6)),0.,5.)).rgb,vec3(7.)),e.x*e.y);}
#endif
// insan ve eşya gölgesi: küre küme kapatması
float kapat(vec3 p,vec3 n){float k=1.;for(int i=0;i<uKn;i++){vec3 v=uKr[i].xyz-p;float l=dot(v,v),R=uKr[i].w;float c=dot(n,v)/sqrt(l);k*=1.-sat(c*.75+.25)*sat(R*R/l)*.92;}return k;}
vec3 sonda(vec3 n){vec3 q=n*n;return (n.x>0.?uSon[0]:uSon[1])*q.x+(n.y>0.?uSon[2]:uSon[3])*q.y+(n.z>0.?uSon[4]:uSon[5])*q.z;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// karo: derz çizgisi, pah, her karoda ufak eğim
vec4 karo(vec2 u,vec2 b,float w,vec2 fw,out vec2 eg,out vec2 no){vec2 g=u/b;no=floor(g);vec2 f=(g-no)*b,d=min(f,b-f);vec2 l=1.-smoothstep(vec2(w)-fw*.5,vec2(w)+fw,d);vec2 ort=2.*w/b;l=mix(l,ort,smoothstep(b*.18,b*.6,fw));float pah=.0045;vec2 s=sign(f-b*.5)*(1.-smoothstep(vec2(w),vec2(w+pah),d))*(1.-smoothstep(vec2(.002),vec2(.006),fw));eg=s*.5+(vec2(h1(no),h1(no+7.3))-.5)*.014;return vec4(max(l.x,l.y),h1(no+3.1),d);}
vec3 bit(vec3 c){if(!(c.r+c.g+c.b<1e6))c=vec3(0.);c=max(c,vec3(0.));float u=distance(vP,uKam);vec3 sis=uOrt*.75;c=mix(c,sis,1.-exp(-u*uSis));c=min(c*uPoz,vec3(40.));return c/(1.+max(c.r,max(c.g,c.b)));}`;

  const VSW = `precision highp float;layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;layout(location=3) in vec2 aL;layout(location=4) in float aM;layout(location=5) in vec3 aC;uniform mat4 uVP,uM;uniform vec4 uUv;out vec3 vP,vN,vL,vC;out vec2 vU,vI;flat out int vM;out float vW;
void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vL=aP;vN=normalize(mat3(uM)*aN);vU=aU*uUv.xy+uUv.zw;vI=aL;vM=int(aM+.5);vC=aC;gl_Position=uVP*w;vW=gl_Position.w;}`;
  const FSW = q => ORT(q) + `
uniform vec3 uBoya;uniform float uGiz,uParlak,uTas;
void main(){
  int m=vM;vec2 u=vU,fw=fwidth(u)+1e-6;vec3 n=normalize(vN);if(m==7){vec3 c=vC*uBoya;if(uTas>.5){vec2 q=abs(vU-.5);float k=smoothstep(.5,.44,q.x)*smoothstep(.5,.49,q.y);c*=.62+.38*k;c*=.94+.06*smoothstep(.02,.1,abs(abs(vU.x-.5)-.22));}o=vec4(bit(c),vW);return;}
  if(m==13){vec3 d=normalize(vP-uKam);float e=d.y,az=atan(d.x,-d.z);vec3 c=mix(vec3(1.9,1.05,.50),vec3(.62,.78,1.05),smoothstep(-.02,.30,e));c=mix(c,vec3(.20,.36,.72),smoothstep(.25,.95,e));float gu=max(dot(d,normalize(vec3(.30,.13,-1.))),0.);c+=vec3(3.4,2.1,1.0)*pow(gu,60.)+vec3(26.,19.,11.)*smoothstep(.9994,.9997,gu)+vec3(.8,.42,.16)*pow(gu,7.);
    float bl=texture(uGu,vec2(az*.55+uZ*.0006,e*1.7+.1)).r;c=mix(c,vec3(1.55,1.25,1.05),smoothstep(.52,.80,bl)*smoothstep(.02,.2,e)*.7);
    for(int k=0;k<2;k++){float s=k==0?9.:6.,i=floor(az*s+float(k)*3.3),f=fract(az*s+float(k)*3.3),h=.05+h1(vec2(i,float(k)+2.))*(k==0?.17:.13)-(k==0?0.:.03);float w=step(f,.93);if(e<h*w+.012){vec3 b=k==0?vec3(.42,.34,.36):vec3(.17,.15,.18);vec2 q=vec2(f*5.,e*46.);vec2 g=fract(q);float isk=step(.3,g.x)*step(g.x,.72)*step(.3,g.y)*step(g.y,.75)*step(.62,h1(floor(q)+i*7.));c=mix(b,vec3(1.8,1.2,.55),isk*.55);}}
    o=vec4(bit(c*.55),vW);return;}
  if(uUst>.5&&vP.y<uSu)discard;
  vec3 V=normalize(uKam-vP);vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(u),uy=dFdy(u);vec3 T=normalize(dx*uy.y-dy*ux.y+1e-9),B=normalize(dy*ux.x-dx*uy.x+1e-9);float de=ux.x*uy.y-ux.y*uy.x;if(de<0.){T=-T;B=-B;}
  vec3 a=vec3(.5);float r=.4,f0=.04,oc=1.,ek=0.;vec2 eg=vec2(0.);vec4 g=texture(uGu,u*.31),g2=texture(uGu,u*2.3+.37);
  if(m==0){vec2 no;vec4 k=karo(u,vec2(.2,.1),.0016,fw,eg,no);float bant=step(23.5,no.y)*step(no.y,25.5),sup=step(no.y,.5);vec3 ta=mix(vec3(.80,.79,.75),vec3(.77,.77,.735),k.y);ta*=.965+.07*k.y;ta=mix(ta,uBant*(.85+.3*k.y),bant);ta=mix(ta,vec3(.13,.135,.14)*(.85+.3*k.y),sup);
    float kir=smoothstep(.55,.05,u.y)*g.r*.55+smoothstep(.42,.78,g.r)*.10+smoothstep(2.4,2.9,u.y)*g.g*.12;ta*=mix(vec3(1.),vec3(.72,.66,.55),kir);a=mix(ta,vec3(.50,.485,.45)*(.75+.35*g2.g),k.x);r=mix(.055+.10*g.g+.16*kir+.05*k.y,.75,k.x);oc=1.-.35*k.x;eg+=(g.rg-.5)*.012;}
  else if(m==1){vec2 no;vec4 k=karo(u,vec2(.6),.0014,fw,eg,no);eg*=.35;vec2 q=u*.8333+vec2(h1(no),h1(no+2.))*4.;a=texture(uTe,q).rgb;a*=a;a*=.93+.14*k.y;float yol=exp(-pow(abs(abs(vP.x)-.8)*1.1,2.));float kir=smoothstep(.40,.8,g.r);a*=mix(vec3(1.),vec3(.80,.76,.70),kir*.6);a=mix(a,vec3(.16,.155,.15),k.x*.8);r=.055+.10*g.g+.15*kir+.5*k.x-.03*yol;eg+=(g.gr-.5)*.007;f0=.085;}
  else if(m==2){vec2 no;vec4 k=karo(u,vec2(.5,1.),.002,fw,eg,no);a=vec3(.77,.78,.77)*(.975+.05*k.y);a*=1.-.55*k.x;a*=mix(1.,.86,smoothstep(.5,.85,g.r));r=.42;eg=eg*.6+(g.rg-.5)*.01;oc=1.-.5*k.x;}
  else if(m==3){vec2 q=vC.b<.95?u.yx:u;vec2 no;vec4 k=karo(q,vec2(.3),.0012,fw,eg,no);eg*=.4;float x=fract(q.x/.075+.5)-.5,y=abs(fract(q.y/.3)-.5);float uz=smoothstep(.46,.44,y),c1=smoothstep(.30,.20,abs(x))*uz;float fk=smoothstep(.02,.05,fw.x);eg.x+=-sign(x)*smoothstep(.32,.26,abs(x))*smoothstep(.17,.23,abs(x))*uz*.7*(1.-fk);if(vC.b<.95)eg=eg.yx;a=vec3(.86,.60,.055)*(.86+.18*g.g);a=mix(a,a*vec3(.62,.58,.55),smoothstep(.4,.75,g.r)*.7);a*=mix(.80,1.05,c1);a=mix(a,vec3(.2,.17,.1),k.x);r=.42+.2*g2.g;}
  else if(m==4){a=vec3(.30,.385,.375);float y=vL.y;a*=.96+.08*g2.g;a*=mix(1.,.80,smoothstep(.3,.0,y)*(.5+g.r));eg=(g2.rg-.5)*.03+(g.rg-.5)*.02;r=.26+.1*g.g;f0=.05;if(abs(vN.x)>.5){vec2 q=vec2(u.x,vL.y);vec2 k=min(q-vec2(.10,.34),vec2(.90,1.98)-q);float s=min(k.x,k.y),w=max(fw.x,fw.y);float ol=1.-smoothstep(.004,.004+w*1.5,abs(s));eg+=(k.x<k.y?vec2(q.x<.5?1.:-1.,0.):vec2(0.,q.y<1.1?1.:-1.))*(1.-smoothstep(.003,.009,abs(s-.006)))*.55;a*=1.-.35*ol;
      float tk=step(vL.y,.24);a=mix(a,vec3(.47,.48,.49)*(.85+.3*texture(uGu,vec2(u.x*.6,u.y*20.)).g),tk);f0=mix(f0,.42,tk);a*=mix(1.,.62,(1.-smoothstep(.0,.004+w,abs(vL.y-.24))));}}
  else if(m==5||m==14){float fr=texture(uGu,vec2(u.x*.7,u.y*22.)).g;a=vec3(.50,.51,.52)*(.9+.2*fr);f0=.42;r=.24+.18*fr;eg=vec2(0.,(fr-.5)*.05);if(m==14&&vC.r>1.5){float s=fract(u.y/.028);float k=smoothstep(.25,.4,s)*smoothstep(.95,.8,s);a*=mix(.06,1.,k);f0*=k;eg.y+=(s-.55)*1.2*k;}
    if(m==14&&abs(vN.x)>.5){float s=fract(u.y/.032);float k=smoothstep(.12,.3,s)*smoothstep(.98,.84,s),kn=step(.03,u.x)*step(u.x,.77)*step(.03,u.y)*step(u.y,.37);k=mix(1.,k,kn);a*=mix(.05,1.,k);f0*=mix(.1,1.,k);eg.y+=kn*(s-.5)*1.1;}else if(m==14){float s=fract(u.y/.03);float k=smoothstep(.5,.6,s)*smoothstep(1.,.92,s),fk=smoothstep(.010,.02,fw.y);k=mix(k,.35,fk);a*=mix(.05,1.,k);f0*=k;}}
  else if(m==6){vec3 t=texture(uAf,vec3(u,vC.r)).rgb;a=t*t*.88;r=.06+.05*g.g;eg=(g.rg-.5)*.006;f0=.045;}
  else if(m==8){a=vec3(.045,.047,.05);r=.35;}
  else if(m==9){vec3 t=texture(uAh,vec2(u.x*.6,u.y*3.+vL.x*5.)).rgb;a=t*t;r=.30+.2*g2.g;eg=(g2.rg-.5)*.05;}
  else if(m==10){vec3 t=texture(uTb,vec3(u,vC.r)).rgb;a=t*t*.85;r=.22;eg=(g.rg-.5)*.006;ek=vC.r>3.5&&vC.r<5.5||vC.r>6.5?.16:0.;r=.42;}
  else if(m==11){a=vec3(.50,.028,.02)*(.9+.2*g.g);r=.2;f0=.05;eg=(g.rg-.5)*.02;}
  else if(m==12){a=vec3(.36,.35,.33)*(.7+.6*g.r);r=.8;}
  else if(m==20){a=vC;r=uParlak;f0=.04;}
  else if(m==21){a=vC;f0=.5;r=uParlak;}
  a*=uBoya;n=normalize(n+T*eg.x+B*eg.y);
  if(!gl_FrontFacing&&dot(n,V)<0.)n=-n;
  vec3 L=vI.x<0.?sonda(n):texture(uLm,vI).rgb;float ka=kapat(vP,normalize(vN));if(vI.x<0.)ka=mix(1.,ka,.4);vec3 c=a*L*ka*oc*(1.-(m==5||m==14||m==21?.55:0.));
  float ny=clamp(dot(n,V),.001,1.);float F=f0+(max(1.-r,f0)-f0)*pow(1.-ny,5.);vec3 R=reflect(-V,n);if(dot(R,vN)<0.)R=normalize(R-vN*dot(R,vN)*1.05);
  vec3 e=cevre(vP,R,r);
  #if KALITE>1
  if(m!=2||F>.12){if(!(m==1&&uYanVar>.5)&&r<.5&&vP.y>uSu+.001){vec4 s=ekranYan(vP+vN*.012,R,r);e=mix(e,s.rgb,s.a);}}
  #endif
  if(uYanVar>.5&&(m==1||m==3)&&abs(vP.y-uSu)<.02){vec2 k=gl_FragCoord.xy*uEk;k+=vec2(dot(eg,vec2(1.,0.)),eg.y)*.35/max(vW,1.)*3.;float lod=clamp(r*10.,0.,4.5);vec3 s=textureLod(uYa,k,lod).rgb;e=s;}
  c+=e*F*mix(1.,ka,.8)*oc;
  c+=a*ek*uGiz;
  o=vec4(bit(c),vW);}`;
  // su yüzeyi
  const FSU = q => ORT(q) + `void main(){vec2 u=vP.xz;vec3 V=normalize(uKam-vP);vec4 g=texture(uGu,u*.23+uZ*vec2(.02,.05)),h=texture(uGu,u*.61-uZ*vec2(.05,.03));vec2 eg=(g.rg+h.gr-1.)*.16;vec3 n=normalize(vec3(eg.x,1.,eg.y));float F=.03+.97*pow(1.-clamp(dot(n,V),0.,1.),5.);vec2 k=gl_FragCoord.xy*uEk+eg*.07;vec3 e=uYanVar>.5?textureLod(uYa,k,1.).rgb:cevre(vP,reflect(-V,n),.05);vec3 c=vec3(.020,.035,.032)*uOrt*4.*kapat(vP,vec3(0.,1.,0.));o=vec4(bit(c+e*F),vW);}`;
  // insan: 12 kemik
  const VSI = `precision highp float;layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;layout(location=3) in vec2 aL;layout(location=4) in float aM;layout(location=5) in vec3 aC;uniform mat4 uVP;uniform vec4 uBq[12],uBp[12],uYer;uniform vec2 uYon;uniform vec4 uKafa;out vec3 vP,vN,vL,vC;out vec2 vU,vI;flat out int vM;out float vW;
vec3 dq(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){vec3 p=aP;int a=int(aU.x),b=int(aU.y);float w=aL.x;vec3 k=p;if(a==11)k=mix(p,(p-vec3(0.,1.5,0.))*uKafa.x+vec3(0.,1.5,0.),1.-w);vec3 x=mix(dq(uBq[a],k)+uBp[a].xyz,dq(uBq[b],k)+uBp[b].xyz,w),n=mix(dq(uBq[a],aN),dq(uBq[b],aN),w);x*=uYer.w;x.y*=uKafa.y;n.y*=uKafa.y;vP=vec3(x.x*uYon.y-x.z*uYon.x,x.y,x.x*uYon.x+x.z*uYon.y)+uYer.xyz;vN=normalize(vec3(n.x*uYon.y-n.z*uYon.x,n.y,n.x*uYon.x+n.z*uYon.y));vL=aP;vU=aP.xy;vI=vec2(-1.);vM=int(aM+.5);vC=aC;gl_Position=uVP*vec4(vP,1.);vW=gl_Position.w;}`;
  const FSI = q => ORT(q) + `uniform vec3 uBy[5];uniform sampler2D uYz;uniform vec4 uHal;uniform float uKd;
void main(){if(uUst>.5&&vP.y<uSu)discard;int m=vM;vec3 V=normalize(uKam-vP),n=normalize(vN),a=vC;float r=.8,f0=.03;vec4 g=texture(uGu,vL.xy*6.+vL.z*3.);
  if(!gl_FrontFacing)n=-n;
  bool ten=m==12||m>=25;
  if(uHal.x>.5){vec3 p=vP;vec2 u=abs(vN.x)>.5?p.zy:p.xy,fw=fwidth(u)+1e-6,eg,no;vec4 k=karo(p.zy,vec2(.2,.1),.0016,fw,eg,no);float bant=step(23.5,no.y)*step(no.y,25.5);a=mix(mix(vec3(.8,.79,.75),uBant,bant),vec3(.4,.385,.35),k.x)*min(vC.g*1.12,1.);r=.12;f0=.045;ten=false;}
  else if(m==10){a*=uBy[0];float d=texture(uGu,vL.xy*vec2(38.,38.)).g;a*=.9+.2*d;vec4 kk=texture(uGu,vec2(vL.x*2.2+vL.z*1.5,vL.y*1.3));n=normalize(n+vec3(kk.r-.5,(kk.r-.5)*.4,kk.g-.5)*.55+(g.rgb-.5)*.10);r=.72;a*=.86+.26*kk.r;
    if(uKd<.5){float x=vL.x+.005,y=vL.y,on=step(vL.z,-.03)*step(abs(x),.17);vec3 kr=vec3(.10,.016,.022);float yk=1.452-abs(x)*.62;
      float ka=(1.-smoothstep(.0,.0016,abs(abs(x)-.0)-.0))*.0;ka+=(1.-smoothstep(.0008,.0022,abs(x-.016)))*step(y,1.40);a*=1.-.30*ka*on;for(int i=0;i<6;i++){vec2 q=vec2(x-.005,y-(1.33-float(i)*.082));a=mix(a,vec3(.62,.62,.60),on*(1.-smoothstep(.0042,.0056,length(q))));}
      float w=mix(.034,.016,smoothstep(1.00,1.38,y));if(y<1.035)w=.034*smoothstep(.985,1.035,y);float kv=on*(1.-smoothstep(w-.0012,w+.0012,abs(x)))*step(y,1.418);float dg=on*(1.-smoothstep(-.001,.001,abs(x)-(.013+.010*smoothstep(1.385,1.42,y))))*step(1.383,y)*step(y,1.425);
      float cz=step(.72,fract((x+y)*42.));a=mix(a,mix(kr,vec3(.42,.36,.24),cz)*(.8+.4*g.g),kv);a=mix(a,kr*1.3,dg);
      float yaka=on*step(abs(x),.085)*step(1.395,y);float ky=yk-y;float c2=yaka*(1.-smoothstep(.0,.0035,abs(y-(1.395+abs(abs(x)-.045)*.9))));a*=1.-.38*c2;
      if(vL.y>.80&&abs(vL.x)>.19&&vL.y<.875)a*=.93;if(abs(vL.x)>.19)a*=1.-.35*(1.-smoothstep(.001,.004,abs(vL.y-.875)));
      vec2 cp=vec2(abs(x-.085)-.045,abs(y-1.265)-.052);float cb=max(cp.x,cp.y);a*=1.-.22*on*(1.-smoothstep(.0006,.0025,abs(cb)));}}
  else if(m==11||m==0){a*=m==0?vec3(1.):uBy[1];a*=.88+.24*texture(uGu,vec2(vL.x+vL.z,vL.y)*vec2(30.,6.)).g;vec4 kk=texture(uGu,vec2(vL.x*2.6+vL.z*2.,vL.y*1.1+.3));n=normalize(n+vec3(kk.r-.5,0.,kk.g-.5)*.6+(g.rgb-.5)*.08);r=.78;a*=.80+.4*kk.r;
    if(m==11&&uKd<.5){a*=1.+.5*(1.-smoothstep(.0,.004,abs(abs(vL.x)-.092)))*step(vL.y,.80)*step(vL.z,0.);}}
  if(uHal.x<.5&&uKd<.5&&(m==10||m==11||m==0)&&abs(vL.x)<.185&&vL.y>.868&&vL.y<.905){a=vec3(.030,.018,.012);r=.35;f0=.05;n=normalize(vN);if(vL.z<-.05&&max(abs(vL.x+.005)-.021,abs(vL.y-.886)-.0165)<0.){a=vec3(.55,.5,.38);r=.25;f0=.4;if(max(abs(vL.x+.005)-.014,abs(vL.y-.886)-.010)<0.){a=vec3(.030,.018,.012);f0=.05;}}}
  else if(m==14){a*=uBy[4];r=.28;f0=.05;}
  else if(m==13){a*=uBy[3];float t=texture(uGu,vec2(atan(vL.x,vL.z+.02)*1.9,vL.y*.35)).g;float t2=texture(uGu,vec2(atan(vL.x,vL.z+.02)*5.1,vL.y*.9)).g;t=mix(t,t2,.5);a*=.25+1.5*t*t;r=.42;f0=.045;n=normalize(n+(t-.5)*vec3(1.1,.1,1.1));}
  else if(ten){a*=uBy[2];if(m!=12)a*=.96;
    vec2 q=(vL.xy-vec2(uKd>.5?-.014:-.005,1.58))*5.;if(uHal.y<.5&&vL.z<-.02&&abs(q.x)<.5&&abs(q.y)<.5&&m!=13){vec4 y=texture(uYz,vec2(.25-q.x*.5+(uKd>.5?.5:0.),q.y+.5));a=sqrt(a)*(1.-y.a)+y.rgb;a*=a;}
    float gz=g.g;a*=.94+.12*gz;n=normalize(n+(texture(uGu,vL.xy*22.).rgb-.5)*.07);r=.46;f0=.035;}
  float ao=uHal.x>.5?1.:mix(1.,smoothstep(.0,.8,dot(vC,vec3(.34))),.0);
  vec3 L=sonda(n);if(ten){vec3 L2=sonda(normalize(n+vec3(0.,.55,0.)));L=mix(L,L2,vec3(.55,.28,.2))*vec3(1.04,1.,.98);}
  float ayak=smoothstep(0.,.55,vP.y-uYer2())*.35+.65;L*=ayak;vec3 c=a*L*ao;
  float ny=clamp(dot(n,V),.02,1.);float F=f0+(max(1.-r,f0)-f0)*pow(1.-ny,5.);vec3 R=reflect(-V,n);c+=cevre(vP,R,r)*F*(ten?.9:.55)*ayak;
  c+=sonda(-V)*a*pow(1.-ny,3.)*(ten?.10:.22);
  c=mix(c,vec3(0.),uHal.z);o=vec4(bit(c),vW);}`.replace('uYer2()', 'uTab');

  const TV = `precision highp float;out vec2 t;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);t=p*.5+.5;gl_Position=vec4(p,0.,1.);}`, TF = `precision highp float;in vec2 t;out vec4 o;`;
  const FBIR = TF + `uniform sampler2D a,b,c,d,e;uniform vec4 uG;uniform float uSn,uKod;uniform vec3 uRk;vec3 q(sampler2D s,float k){vec3 v=texture(s,t).rgb;return v*v*k;}void main(){vec3 c0=uSn>.5?q(e,1.6):(q(a,.35)*uG.x+q(b,.35)*uG.y+q(c,.35)*uG.z)*uRk+q(d,.12)*uG.w;o=vec4(uKod>.5?sqrt(c0/1.6):c0,1.);}`;
  const FCOZ = TF + `uniform sampler2D a;void main(){vec4 c=texture(a,t);if(!(c.r+c.g+c.b<9.))c.rgb=vec3(0.);c.rgb=min(c.rgb,vec3(.985));o=vec4(c.rgb/(1.-max(c.r,max(c.g,c.b))),c.a);}`; // sıkıştırmayı geri aç
  const FIN = TF + `uniform sampler2D a;uniform vec2 p;uniform float uI;vec3 k(vec2 q){vec3 c=texture(a,t+q*p).rgb;return uI>.5?c/(1.+max(c.r,max(c.g,c.b))*.12):c;}void main(){vec3 c=k(vec2(0.))*.125;c+=(k(vec2(-1.,1.))+k(vec2(1.,1.))+k(vec2(-1.,-1.))+k(vec2(1.,-1.)))*.125;c+=(k(vec2(-2.,2.))+k(vec2(2.,2.))+k(vec2(-2.,-2.))+k(vec2(2.,-2.)))*.03125;c+=(k(vec2(0.,2.))+k(vec2(2.,0.))+k(vec2(-2.,0.))+k(vec2(0.,-2.)))*.0625;o=vec4(c,1.);}`;
  const FCIK = TF + `uniform sampler2D a,b;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture(a,t+vec2(x,y)*p).rgb*float((2-abs(x))*(2-abs(y)));o=vec4(texture(b,t).rgb+c/16.*k,1.);}`;
  const FSO = TF + `uniform sampler2D a,b,uGu;uniform float uPz,uZ,uBl,uGri,uKar,uBeyaz,uKirmizi,uSars,uYo;uniform vec2 uB;
vec3 al(vec2 u){return texture(a,u).rgb;}
vec3 ton(vec3 x){x*=.86;mat3 m=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),n=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=m*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(n*x,0.,1.);}
void main(){vec2 q=t-.5;float l=dot(q,q);vec2 s=q*l*(.0045+uSars*.05);vec3 c;c.g=al(t).g;c.r=al(t+s).r;c.b=al(t-s).b;vec3 y=al(t).rgb;c=mix(y,c,.9);c+=texture(b,t).rgb*uBl;c*=uPz;
  c*=1.-l*.85*(1.+uKar*1.4);c=ton(c);c=pow(c,vec3(1./2.2));float L=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.42);L=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(L),.02+uGri*.98);c=mix(c,c*vec3(.955,1.0,.975)+vec3(0.,.006,.008),1.-L);c=mix(c,vec3(L)*vec3(1.2,.25,.2),uKirmizi);
  float gr=texture(uGu,t*uB/256.+fract(vec2(uZ*7.13,uZ*3.71))).a-.5;c+=gr*(.050*(1.-L*.75))*uYo;c=mix(c,vec3(1.),uBeyaz);o=vec4(c*(1.-uKar*.0),1.);}`;

  // ---------- hafif yol: zayıf telefonlar için tek geçiş, malzemeler önceden pişmiş (malzeme.webp) ----------
  const HSON = `uniform float uPoz,uSis,uGri,uKar,uBeyaz,uKirmizi;uniform vec3 uOrt;uniform highp vec2 uEk;out vec4 o;
vec3 son(vec3 c,float u){
#ifdef UST
  return sqrt(c*.25);
#else
  c=mix(c,uOrt*.75,1.-exp(-u*uSis));vec2 q=gl_FragCoord.xy*uEk-.5;c*=uPoz*.69*(1.-dot(q,q)*.85*(1.+uKar*1.4));c=min(c,vec3(20.));c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=sqrt(c);c=mix(c,c*c*(3.-2.*c),.42);float L=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(L),.02+uGri*.98);c=mix(c,c*vec3(.955,1.,.975)+vec3(0.,.006,.008),1.-L);c=mix(c,L*vec3(1.2,.25,.2),uKirmizi);return mix(c,vec3(1.),uBeyaz);
#endif
}`;
  const HVW = `precision highp float;layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;layout(location=3) in vec2 aL;layout(location=4) in float aM;layout(location=5) in vec3 aC;uniform mat4 uVP,uM;uniform vec4 uUv;uniform vec3 uBoya,uSon[6];uniform float uGiz,uParlak,uTas,uBa;uniform vec3 uKam;out highp vec3 vP,vR;out highp vec4 vD;out vec3 vN,vB,vE;out highp vec3 vT;out highp vec2 vI;flat out int vK;flat out vec3 vF;
vec3 sonda(vec3 n){vec3 q=n*n;return (n.x>0.?uSon[0]:uSon[1])*q.x+(n.y>0.?uSon[2]:uSon[3])*q.y+(n.z>0.?uSon[4]:uSon[5])*q.z;}
void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=normalize(mat3(uM)*aN);vI=aL;vec2 u=aU*uUv.xy+uUv.zw;int m=int(aM+.5);float la=9.;vec2 t=u*.7;vec3 b=vec3(1.),f=vec3(.04,0.,1.);int k=0;
  if(m==0){la=uBa;t=u/vec2(1.6,3.2);f.x=.045;}else if(m==1){la=1.;t=u/vec2(2.4,4.8);f.x=.085;k=abs(vN.y)>.5?5:0;}else if(m==2){la=2.;t=u/vec2(2.,4.);}else if(m==3){la=3.;t=(aC.b<.95?u.yx:u)/vec2(.6,1.2);k=5;f.x=.004;}
  else if(m==4){la=4.;t=vec2(u.x,aP.y/2.2);f.x=.05;}else if(m==14&&abs(aN.x)>.5&&aC.r<1.5){la=6.;t=u/vec2(.8,.4);f=vec3(.15,0.,.45);}else if(m==14){la=7.;t=u/.3;f=vec3(.12,0.,.45);}else if(m==5){la=5.;t=u/vec2(1.4286,1.);f=vec3(.42,0.,.45);}
  else if(m==6){k=3;la=aC.r;t=u;f.x=.05;b=vec3(.88);}else if(m==7){k=1;b=aC*uBoya;t=u;f.y=uTas;}else if(m==8)b=vec3(.05);else if(m==9){la=8.;t=vec2(u.x*.6,u.y*1.5+aP.x*2.5);}
  else if(m==10){k=4;la=aC.r;t=u;b=vec3(.85);f.y=((la>3.5&&la<5.5)||la>6.5?.16:0.)*uGiz;}else if(m==11)b=vec3(.52,.029,.021);else if(m==12)b=vec3(.36,.35,.33);else if(m==13)k=2;else if(m==20)b=aC;else if(m==21){b=aC;f=vec3(.5,0.,.45);}
  if(m!=7)b*=uBoya;vB=b;vT=vec3(t,la);vF=f;vK=k;vE=aL.x<0.?sonda(vN):vec3(-1.);vec3 dd=w.xyz-uKam;vD=vec4(dd,dot(dd,vN));vR=dd-2.*vD.w*vN;gl_Position=uVP*w;}`;
  const HFW = u => `${u ? '#define UST\n' : ''}precision mediump float;precision mediump int;precision mediump sampler2DArray;uniform highp vec3 uKam;uniform highp float uSu;uniform vec4 uG;uniform float uYanVar;uniform sampler2D uLm,uYa;uniform sampler2DArray uMt,uAf,uTb;uniform highp vec4 uKr[12];uniform int uKn;in highp vec3 vP,vR;in highp vec4 vD;in vec3 vN,vB,vE;in highp vec3 vT;in highp vec2 vI;flat in int vK;flat in vec3 vF;
${HSON}
void main(){
#ifdef UST
  if(vP.y<uSu)discard;
#endif
  highp vec3 d=vD.xyz;highp float iu=inversesqrt(dot(d,d));float uz=1./iu;
  if(vK==1){vec3 c=vB;if(vF.y>.5){vec2 q=abs(vT.xy-.5);c*=.70+.30*smoothstep(.5,.44,q.x)*smoothstep(.5,.49,q.y);}o=vec4(son(c,uz),1.);return;}
  if(vK==2){highp vec2 q=vec2(d.x,d.y)/-d.z;vec3 t=texture(uMt,vec3(q.x/2.4+.5,q.y/1.6+.05,10.)).rgb;o=vec4(son(t*t*4.,uz),1.);return;}
  vec4 t=vK==3?texture(uAf,vT):vK==4?texture(uTb,vT):texture(uMt,vT);if(vK==3||vK==4)t.a=vK==3?1.:.7;vec3 a=t.rgb*t.rgb*vB,L=vE;if(vI.x>=0.){L=texture(uLm,vI).rgb;L*=L*1.6;}
  float ny=abs(vD.w)*iu,g=max(t.a*2.-1.,0.),p5=1.-ny;p5*=p5;p5*=p5*(1.-ny);float F=(vF.x+(1.-vF.x)*p5)*g;vec3 e=uOrt*.62;
#ifndef UST
  if(vK==5){float ka=1.;for(int i=0;i<uKn;i++){highp vec3 v=uKr[i].xyz-vP;highp float l=dot(v,v);float R=uKr[i].w;float c=v.y*inversesqrt(l);ka*=1.-clamp(c*.75+.25,0.,1.)*clamp(R*R/l,0.,1.)*.92;}L*=ka;if(uYanVar>.5&&abs(vP.y-uSu)<.02){vec3 y=texture(uYa,gl_FragCoord.xy*uEk).rgb;e=y*y*4.;}}
  else if(g>.3&&vR.y*iu>.02&&abs(vP.x)<2.05){highp vec3 R=vR*iu;{highp float t2=(2.9-vP.y)/R.y;highp vec2 h=vP.xz+R.xz*t2;float s=.03+t2*.05;float i=floor(-h.y/3.);float zz=abs(fract(-h.y/3.)*3.-1.5);float l=smoothstep(s,-s,abs(h.x)-.16)*smoothstep(s,-s,zz-.75)*step(h.y,0.)*step(-30.,h.y)*min(1.,.26/s);e+=vec3(6.2,6.,5.5)*l*(fract(i*.5)<.25?uG.x:uG.y);}}
#endif
  o=vec4(son(a*L*vF.z+e*F+a*vF.y,uz),1.);}`;
  const HVI = VSI.replace('out vec3 vP,vN,vL,vC;out vec2 vU,vI;flat out int vM;out float vW;', 'uniform vec3 uBy[5],uSon[6],uKam;uniform vec4 uHal;uniform float uTab,uKd;out highp vec3 vP;out vec3 vN,vB,vE,vS;out highp vec3 vL;flat out int vM;vec3 sonda(vec3 n){vec3 q=n*n;return (n.x>0.?uSon[0]:uSon[1])*q.x+(n.y>0.?uSon[2]:uSon[3])*q.y+(n.z>0.?uSon[4]:uSon[5])*q.z;}')
    .replace(/vU=aP\.xy.*$/s, `vM=int(aM+.5);bool ten=vM==12||vM>=25;vec3 bo=aC;if(vM==10)bo*=uBy[0]*.98;else if(vM==11)bo*=uBy[1];else if(vM==14)bo*=uBy[4];else if(vM==13)bo*=uBy[3]*.75;else if(ten)bo*=uBy[2]*(vM==12?1.:.96);vec3 L=sonda(vN);if(ten)L=mix(L,sonda(normalize(vN+vec3(0.,.55,0.))),vec3(.55,.28,.2))*vec3(1.04,1.,.98);L*=smoothstep(0.,.55,vP.y-uTab)*.35+.65;vec3 V=normalize(uKam-vP);float n5=1.-abs(dot(vN,V));vE=L;vS=sonda(-V)*bo*n5*n5*n5*(ten?.10:.22)+L*(ten||vM==14||vM==13?.05:.02)*(n5*n5*.8+.05);vB=bo*(1.-uHal.z);gl_Position=uVP*vec4(vP,1.);}`);
  const HFI = u => `${u ? '#define UST\n' : ''}precision mediump float;precision mediump int;precision mediump sampler2DArray;uniform highp vec3 uKam;uniform highp float uSu,uKd;uniform highp vec4 uHal;uniform sampler2D uYz,uGu;uniform sampler2DArray uMt;in highp vec3 vP;in vec3 vN,vB,vE,vS;in highp vec3 vL;flat in int vM;
${HSON}
void main(){
#ifdef UST
  if(vP.y<uSu)discard;
#endif
  vec3 a=vB;int m=vM;bool ten=m==12||m>=25;float uz=distance(vP,uKam);
  if(uHal.x>.5){highp vec2 u=abs(vN.x)>.5?vP.zy:vP.zy;vec3 t=texture(uMt,vec3(u/vec2(1.6,3.2),0.)).rgb;a=t*t*.95;}
  else if(ten){highp vec2 q=(vL.xy-vec2(uKd>.5?-.014:-.005,1.58))*5.;if(uHal.y<.5&&vL.z<-.02&&abs(q.x)<.5&&abs(q.y)<.5){vec4 y=texture(uYz,vec2(.25-q.x*.5+(uKd>.5?.5:0.),q.y+.5));a=sqrt(a)*(1.-y.a)+y.rgb;a*=a;}}
  else{float k=texture(uGu,m==13?vec2(vL.x*9.,vL.y*2.):vec2(vL.x*2.2+vL.z*1.5,vL.y*1.3)).g;a*=m==13?.35+1.3*k:.80+.4*k;
    if(uKd<.5&&m!=13&&m!=14){highp float x=vL.x+.005,y=vL.y;if(m==10&&vL.z<-.03&&y<1.425){float w=y<1.035?.034*smoothstep(.985,1.035,y):mix(.034,.016,smoothstep(1.,1.38,y));if(y>1.383)w=.013+.010*smoothstep(1.385,1.42,y);a=mix(a,mix(vec3(.10,.016,.022),vec3(.36,.30,.2),step(.72,fract((x+y)*42.)))*(1.-uHal.z),1.-smoothstep(w-.002,w+.002,abs(x)));}
      if(abs(x)<.19&&y>.868&&y<.905)a=vL.z<-.05&&abs(x)<.02&&abs(y-.886)<.016?vec3(.55,.5,.38):vec3(.03,.018,.012);}}
  o=vec4(son(a*vE+vS*(1.-uHal.z),uz),1.);}`;
  const HFS = `precision mediump float;uniform highp vec3 uKam;uniform highp float uZ;uniform float uYanVar;uniform sampler2D uGu,uYa;in highp vec3 vP;
${HSON}
void main(){highp vec2 u=vP.xz;highp vec3 d=vP-uKam;float uz=length(d);vec2 g=texture(uGu,u*.23+uZ*vec2(.02,.05)).rg,h=texture(uGu,u*.61-uZ*vec2(.05,.03)).gr;vec2 eg=(g+h-1.)*.16;vec3 V=-d/uz,n=normalize(vec3(eg.x,1.,eg.y));float F=.03+.97*pow(1.-clamp(dot(n,V),0.,1.),5.);vec3 y=texture(uYa,gl_FragCoord.xy*uEk+eg*.07).rgb;vec3 e=uYanVar>.5?y*y*4.:uOrt;o=vec4(son(vec3(.020,.035,.032)*uOrt*4.+e*F,uz),1.);}`;
  const MAT = [[0, 1.6, 3.2, 1], [1, 2.4, 4.8, 0], [2, 2, 4, 0], [3, .6, 1.2, 0], [4, 1, 2.2, 1], [5, 1.4286, 1, 0], [14, .8, .4, 1], [14, .3, .3, 0], [9, 1.6667, .6667, 0], [12, 1.4286, 1.4286, 0], [13, 2.4, 1.6, 0], [0, 1.6, 3.2, 1]], MW = 512, MH = 1024;
  /** Yalnızca bilgisayarda: malzemeleri tek resme pişirir. Sonuç www/malzeme.webp olur. */
  function malzemePisir() {
    const vs = `precision highp float;uniform vec4 uD;uniform int uMm;uniform vec3 uNn;out vec3 vP,vN,vL,vC;out vec2 vU,vI;flat out int vM;out float vW;void main(){vec2 t=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.)*.5+.5;gl_Position=vec4(t*2.-1.,0.,1.);vec2 u=t*uD.xy;vU=u;vI=vec2(.5);vM=uMm;vC=vec3(1.);vN=uNn;vL=vec3(0.,u.y,0.);vP=uMm==13?vec3((t.x-.5)*2.4,(t.y-.05)*1.6,-1.):vec3(3.,u.y,u.x);vW=1.;}`;
    let f = FSW(0).replace('vec2(.2,.1),.0016', 'vec2(.2,.1),.0027').replace('vec2(.6),.0014', 'vec2(.6),.0026').replace('vec2(.5,1.),.002,', 'vec2(.5,1.),.0034,').replace('texture(uGu,u*.31)', 'texture(uGu,u*uK1)').replace('texture(uGu,u*2.3+.37)', 'texture(uGu,u*uK2+.37)').replace('void main(){', 'uniform vec2 uK1,uK2;void main(){').replace('o=vec4(bit(c*.55),vW);return;', 'o=vec4(sqrt(min(c*.55,vec3(4.))*.25),1.);return;').replace('a*=uBoya;n=normalize(n+T*eg.x+B*eg.y);', 'o=vec4(sqrt(clamp(a,0.,1.)),.5+.5*sat(1.-r*1.3));if(o.x<9.)return;a*=uBoya;n=normalize(n+T*eg.x+B*eg.y);');
    const p = derle(vs, f, 'malzeme'), S = 4, bu = hedef(MW * S, MH * S, 1, 0, gl.RGBA8), c = document.createElement('canvas'); c.width = MW; c.height = MH * MAT.length; const x = c.getContext('2d'), kf = gl.createFramebuffer(), px = new Uint8Array(MW * MH * 4);
    MAT.forEach(([m, a, b, nx], i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, bu.f); gl.viewport(0, 0, MW * S, MH * S); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.useProgram(p.p); const u = p.u; [['uGu', guT], ['uTe', teT], ['uAh', ahT]].forEach(([n, t], j) => { bagla(j, t); gl.uniform1i(u[n], j); }); bagla(8, afisT.t, gl.TEXTURE_2D_ARRAY); gl.uniform1i(u.uAf, 8); bagla(9, tabT.t, gl.TEXTURE_2D_ARRAY); gl.uniform1i(u.uTb, 9); gl.uniform4f(u.uD, a, b, 0, 0); gl.uniform1i(u.uMm, m); u.uNn && gl.uniform3f(u.uNn, nx ? 1 : 0, nx ? 0 : 1, 0); const yv = (d, k) => Math.max(1, Math.round(d * k)) / d; gl.uniform2f(u.uK1, yv(a, .31), yv(b, .31)); gl.uniform2f(u.uK2, yv(a, 2.3), yv(b, 2.3)); gl.uniform3fv(u.uBant, i === 11 ? [.42, .035, .03] : [.05, .19, .20]); u.uKam && gl.uniform3f(u.uKam, 0, 0, 0); gl.bindVertexArray(VB); gl.drawArrays(gl.TRIANGLES, 0, 3); bagla(0, bu.t); gl.generateMipmap(gl.TEXTURE_2D); gl.bindFramebuffer(gl.FRAMEBUFFER, kf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, bu.t, 2); gl.readPixels(0, 0, MW, MH, gl.RGBA, gl.UNSIGNED_BYTE, px); const I = x.createImageData(MW, MH); I.data.set(px); if (i === 9) for (let q = 0; q < px.length; q += 4) for (let k = 0; k < 3; k++) I.data[q + k] = Math.min(255, 255 * (.90 + .10 * (px[q + k] / 255 - .5) * 2)); x.putImageData(I, 0, i * MH); });
    return c.toDataURL('image/webp', .93);
  }
  function hafifCiz(K) {
    const w = Math.max(2, Math.round(innerWidth * Math.min(devicePixelRatio || 1, 3) * AYAR.olcek)), h = Math.max(2, Math.round(innerHeight * Math.min(devicePixelRatio || 1, 3) * AYAR.olcek)); if (w !== W || h !== Hh) { W = w; Hh = h; tuval.width = w; tuval.height = h; sil(yan); yan = AYAR.yansi ? hedef(Math.max(2, Math.round(w * AYAR.yansi)), Math.max(2, Math.round(h * AYAR.yansi)), 0, 1, gl.RGBA8) : null; }
    for (const d of [afisT, tabT]) if (d.kirli) { bagla(15, d.t, gl.TEXTURE_2D_ARRAY); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); d.kirli = 0; } isikKur(K); const aci = K.aci || 1.2, or = W / Hh, P = MT.bakis(or < 1.2 ? 2 * Math.atan(Math.tan(aci / 2) * Math.min(1.35, 1.2 / or)) : aci, or, .04, 80); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 1);
    if (yan && K.eg < 1.2 && !(K.liste.length > 0 && K.eg > .75)) { const VP = MT.carp(P, MT.goz(K.kam, K.yon, K.eg, K.yat, K.su)); gl.bindFramebuffer(gl.FRAMEBUFFER, yan.f); gl.viewport(0, 0, yan.w, yan.h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); sahne(K, VP, [K.kam[0], 2 * K.su - K.kam[1], K.kam[2]], 1); gl.invalidateFramebuffer(gl.FRAMEBUFFER, [gl.DEPTH_ATTACHMENT]); }
    const VP = MT.carp(P, MT.goz(K.kam, K.yon, K.eg, K.yat)); gl.bindFramebuffer(gl.FRAMEBUFFER, K.fbo || null); gl.viewport(0, 0, W, Hh); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); K.gec = null; sahne(K, VP, K.kam, 0); ilk = 1;
  }

  const dokuAyar = (t, tur, mip, tek) => { gl.texParameteri(tur, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(tur, gl.TEXTURE_MAG_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(tur, k, tek ? gl.CLAMP_TO_EDGE : gl.REPEAT); };
  const doku = (kay, mip = 1, tek = 0, an = 8, on = 0) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!on); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, kay); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); dokuAyar(t, gl.TEXTURE_2D, mip, tek); if (mip) gl.generateMipmap(gl.TEXTURE_2D); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e && mip) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(an, gl.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); return t; };
  const dizi = (w, h, n) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(Math.max(w, h))) + 1, gl.RGBA8, w, h, n); dokuAyar(t, gl.TEXTURE_2D_ARRAY, 1, 1); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D_ARRAY, e.TEXTURE_MAX_ANISOTROPY_EXT, 8); return { t, w, h, n }; };
  const katYaz = (d, i, c) => { gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D_ARRAY, d.t); let k = c; if (c.width !== d.w || c.height !== d.h) { k = document.createElement('canvas'); k.width = d.w; k.height = d.h; const x = k.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, d.w, d.h); } gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, d.w, d.h, 1, gl.RGBA, gl.UNSIGNED_BYTE, k); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); d.kirli = 1; };
  const hedef = (w, h, mip, der, ic) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); const F = ic || (hf ? gl.RGBA16F : gl.RGBA8); gl.texStorage2D(gl.TEXTURE_2D, mip ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, F, w, h); dokuAyar(t, gl.TEXTURE_2D, mip, 1); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let d = null; if (der) { d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); } return { t, f, d, w, h }; };
  const sil = h => { if (!h) return; gl.deleteTexture(h.t); gl.deleteFramebuffer(h.f); if (h.d) gl.deleteRenderbuffer(h.d); };
  function boyut() {
    const w = Math.max(2, Math.round(innerWidth * Math.min(devicePixelRatio || 1, 3) * AYAR.olcek)), h = Math.max(2, Math.round(innerHeight * Math.min(devicePixelRatio || 1, 3) * AYAR.olcek)); if (w === W && h === Hh && hdr.on) return; W = w; Hh = h; tuval.width = w; tuval.height = h;
    if (hdr.ms) { gl.deleteFramebuffer(hdr.ms); gl.deleteRenderbuffer(hdr.mc); gl.deleteRenderbuffer(hdr.md); } sil(hdr.cz); sil(hdr.on); sil(yan); blo.forEach(sil); blo = [];
    hdr = { on: hedef(w, h, 1), cz: hedef(w, h, 0) }; const ms = Math.min(AYAR.ms, hf ? Math.max(...gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES), 0) : 4); hdr.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, hdr.ms); hdr.mc = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, hdr.mc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, hf ? gl.RGBA16F : gl.RGBA8, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, hdr.mc); hdr.md = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, hdr.md); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, hdr.md);
    if (AYAR.yansi) { yan = hedef(Math.max(2, Math.round(w * AYAR.yansi)), Math.max(2, Math.round(h * AYAR.yansi)), 1, 1); yan.c = hedef(yan.w, yan.h, 0); } else yan = null; let bw = w, bh = h; for (let i = 0; i < AYAR.bloom; i++) { bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1); blo.push([hedef(bw, bh), hedef(bw, bh)]); } blo.flat && (blo = blo.map(([a, b]) => Object.assign(a, { ik: b }))); ilk = 1;
  }
  const orgu = (v, i) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); let o = 0; [3, 3, 2, 2, 1, 3].forEach((n, k) => { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, n, gl.FLOAT, false, 56, o * 4); o += n; }); const e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, i, gl.STATIC_DRAW); gl.bindVertexArray(null); return { a, n: i.length }; };
  async function resimAl(u) { const r = new Image(); r.src = u; await r.decode(); return r; }
  async function kur(c, kalite, YER) {
    tuval = c; KY = kalite; gl = c.getContext('webgl2', { alpha: false, antialias: !KY, depth: !KY, powerPreference: 'high-performance' }); if (!gl) throw new Error('Bu cihazda WebGL2 yok'); hf = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); gl.getExtension('OES_texture_float_linear');
    Object.assign(AYAR, [{ ssr: 0, yansi: .34, ms: 0, bloom: 0 }, { ssr: 0, yansi: .5, ms: 4, bloom: 5 }, { ssr: 1, yansi: .5, ms: 4, bloom: 6 }, { ssr: 1, yansi: 1, ms: 8, bloom: 6 }][KY]);
    prB = derle(TV, FBIR, 'birlestir'); if (!KY) { hW = [0, 1].map(u => derle(HVW, HFW(u), 'dunya')); hI = [0, 1].map(u => derle(HVI, HFI(u), 'insan')); prS = derle(VSW, HFS, 'su'); } else { const q = KY > 1 ? 2 : KY; prW = derle(VSW, FSW(q), 'dunya'); prI = derle(VSI, FSI(q).replace('uniform vec4 uHal;', 'uniform vec4 uHal;uniform float uTab;'), 'insan'); prS = derle(VSW, FSU(q), 'su'); hdr.coz = derle(TV, FCOZ, 'coz'); prD = derle(TV, FIN, 'kucult'); prU = derle(TV, FCIK, 'buyut'); prC = derle(TV, FSO, 'son'); CIZ.coz = hdr.coz; }
    const e = KY > 0 ? '' : '-k'; LMB = KY > 0 ? 2048 : 1024; const R = await Promise.all(['tek', 'cift', 'don', 'kir', 'son'].map(a => resimAl(`isik-${a}${e}.webp`))); isikTx = R.map(r => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, r); dokuAyar(t, gl.TEXTURE_2D, 0, 1); return t; }); isikT = hedef(LMB, LMB, 0, 0, KY ? undefined : gl.RGBA8); if (!KY) { const r = await resimAl('malzeme.webp'); matT = dizi(MW, MH, MAT.length); dokuAyar(matT.t, gl.TEXTURE_2D_ARRAY, 1, 0); const e2 = gl.getExtension('EXT_texture_filter_anisotropic'); if (e2) gl.texParameterf(gl.TEXTURE_2D_ARRAY, e2.TEXTURE_MAX_ANISOTROPY_EXT, AYAR.an || 4); bagla(15, matT.t, gl.TEXTURE_2D_ARRAY); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.getError(); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, 0, MW, MH, MAT.length, gl.RGBA, gl.UNSIGNED_BYTE, r); if (gl.getError()) { const c = document.createElement('canvas'); c.width = MW; c.height = MH; const x = c.getContext('2d', { willReadFrequently: true }); for (let i = 0; i < MAT.length; i++) { x.clearRect(0, 0, MW, MH); x.drawImage(r, 0, -i * MH); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, MW, MH, 1, gl.RGBA, gl.UNSIGNED_BYTE, x.getImageData(0, 0, MW, MH).data); } CIZ.yedekYol = 1; } gl.generateMipmap(gl.TEXTURE_2D_ARRAY); } VB = gl.createVertexArray();
    guT = doku(YER.gurultu()); teT = KY ? doku(YER.terrazzo()) : guT; ahT = KY ? doku(YER.ahsap()) : guT; yuT = doku(YER.yuz(), 1, 1, 8, 1); const b = KY > 0 ? 1 : .5; afisT = dizi(768 * b, 1084 * b, 6); tabT = dizi(1024 * b, 256 * b, 8); tuval.addEventListener('webglcontextlost', x => { x.preventDefault(); location.reload(); });
  }
  const bagla = (i, t, tur) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(tur || gl.TEXTURE_2D, t); };
  const tam = (p, f, w, h, tx, un) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, h); gl.useProgram(p.p); tx.forEach(([n, t], i) => { bagla(i, t); gl.uniform1i(p.u[n], i); }); for (const n in un) { const v = un[n]; if (p.u[n] === undefined) continue; typeof v === 'number' ? gl.uniform1f(p.u[n], v) : gl['uniform' + v.length + 'fv'](p.u[n], v); } gl.bindVertexArray(VB); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  let sonIm = '';
  function isikKur(K) { const im = [...K.g, ...K.renk, K.son].map(v => v.toFixed(3)).join(); if (im === sonIm) return; sonIm = im; gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); tam(prB, isikT.f, LMB, LMB, [['a', isikTx[0]], ['b', isikTx[1]], ['c', isikTx[2]], ['d', isikTx[3]], ['e', isikTx[4]]], { uG: K.g, uSn: K.son, uKod: hf && KY ? 0 : 1, uRk: K.renk }); }
  // sonda: konumdaki 6 yönlü ışık
  function sondaAl(K, p, o = new Float32Array(18)) { const xx = Math.min(1.999, Math.max(0, (p[0] + 1.4) / 1.4)), yy = Math.min(.999, Math.max(0, p[1] - .5)), zz = Math.min(37.999, Math.max(0, 4 - p[2])), dn = Math.abs(p[0]) > 2.2; o.fill(0); const L = K.son ? [[SONDA.son, 1]] : [[SONDA.tek, K.g[0]], [SONDA.cift, K.g[1]], [SONDA.don, K.g[2]], [SONDA.kir, K.g[3]]]; const x = dn ? 1 : xx, z = dn ? (p[2] > -15 ? 2 : 36) : zz; for (const [S, k] of L) { if (!k) continue; for (let c = 0; c < 8; c++) { const ix = (x | 0) + (c & 1), iy = (yy | 0) + (c >> 1 & 1), iz = (z | 0) + (c >> 2 & 1), w = ((c & 1) ? x % 1 : 1 - x % 1) * ((c >> 1 & 1) ? yy % 1 : 1 - yy % 1) * ((c >> 2 & 1) ? z % 1 : 1 - z % 1) * k; if (w < 1e-5) continue; const b = ((iz * 2 + iy) * 3 + ix) * 18; for (let i = 0; i < 18; i++) o[i] += S[b + i] * w; } } if (!K.son) for (let i = 0; i < 18; i++) o[i] *= K.renk[i % 3]; return o; }
  const krT = new Float32Array(48), so = new Float32Array(18);
  function ortak(p, K, VP, kam, ay, ust) { gl.useProgram(p.p); const u = p.u, f = (n, v) => u[n] !== undefined && gl.uniform1f(u[n], v); gl.uniformMatrix4fv(u.uVP, false, VP); u.uKam && gl.uniform3fv(u.uKam, kam); f('uZ', K.z); f('uSis', K.sis); f('uSu', K.su); f('uPoz', K.poz); f('uYanVar', ay ? 0 : yan ? 1 : 0); f('uOnVar', ilk || ay ? 0 : 1); f('uUst', ust ? 1 : 0); u.uG && gl.uniform4fv(u.uG, K.son ? [1, 1, 1, 0] : K.g); u.uBant && gl.uniform3fv(u.uBant, K.bant); u.uOrt && gl.uniform3fv(u.uOrt, K.ort); u.uOVP && gl.uniformMatrix4fv(u.uOVP, false, sonVP); u.uEk && gl.uniform2f(u.uEk, 1 / W, 1 / Hh); const kn = Math.min(12, K.kure.length / 4); krT.set(K.kure.slice(0, 48)); u.uKr && gl.uniform4fv(u.uKr, krT); u.uKn && gl.uniform1i(u.uKn, kn);
    [['uLm', isikT.t], ['uGu', guT], ['uTe', teT], ['uYa', yan && !ay ? yan.t : guT], ['uOn', ay || !KY ? guT : hdr.on.t], ['uAh', ahT], ['uYz', yuT]].forEach(([n, t], i) => { if (u[n] !== undefined) { bagla(i, t); gl.uniform1i(u[n], i); } }); if (u.uAf !== undefined) { bagla(8, afisT.t, gl.TEXTURE_2D_ARRAY); gl.uniform1i(u.uAf, 8); } if (u.uTb !== undefined) { bagla(9, tabT.t, gl.TEXTURE_2D_ARRAY); gl.uniform1i(u.uTb, 9); } if (u.uMt !== undefined) { bagla(10, matT.t, gl.TEXTURE_2D_ARRAY); gl.uniform1i(u.uMt, 10); } if (!KY) { f('uGri', K.gri || 0); f('uKar', K.kar || 0); f('uBeyaz', K.beyaz || 0); f('uKirmizi', K.kirmizi || 0); f('uBa', K.bant[0] > .2 ? 11 : 0); } }
  const BIR = MT.bir();
  function sahne(K, VP, kam, ay) {
    const pA = KY ? prW : hW[ay ? 1 : 0], pI = KY ? prI : hI[ay ? 1 : 0]; ortak(pA, K, VP, kam, ay, ay); const u = pA.u; let sonS = null;
    for (const c of K.liste) { if (c.gizli || (ay && c.yansimaz) || (!ay && c.yalnizYansi)) continue; if (ay && c.zemin) continue; gl.uniformMatrix4fv(u.uM, false, c.M || BIR); gl.uniform4fv(u.uUv, c.uv || [1, 1, 0, 0]); gl.uniform3fv(u.uBoya, c.boya || [1, 1, 1]); gl.uniform1f(u.uGiz, c.giz ?? 1); gl.uniform1f(u.uParlak, c.par ?? .3); gl.uniform1f(u.uTas, c.lamba ? 1 : 0); if (c.yer) gl.uniform3fv(u.uSon, sondaAl(K, c.yer, so)); if (c.cift) gl.disable(gl.CULL_FACE); else { gl.enable(gl.CULL_FACE); gl.cullFace((c.ters ? 1 : 0) ^ (ay ? 1 : 0) ? gl.FRONT : gl.BACK); } gl.bindVertexArray(c.o.a); gl.drawElements(gl.TRIANGLES, c.o.n, gl.UNSIGNED_SHORT, 0); }
    if (K.insan.length) { ortak(pI, K, VP, kam, ay, ay); const v = pI.u; gl.disable(gl.CULL_FACE); for (const i of K.insan) { if ((ay && i.yansimaz) || (!ay && i.yalnizYansi)) continue; gl.uniform4fv(v.uBq, i.Q); gl.uniform4fv(v.uBp, i.P); gl.uniform4f(v.uYer, i.x, i.y || 0, i.z, i.boy || 1); gl.uniform2f(v.uYon, Math.sin(i.yon), Math.cos(i.yon)); gl.uniform4f(v.uKafa, i.kafa ?? 1, i.ters ? -1 : 1, 0, 0); gl.uniform1f(v.uTab, i.ters ? -9 : i.y || 0); gl.uniform3fv(v.uBy, i.b); gl.uniform4f(v.uHal, i.karo ? 1 : 0, i.yuzsuz ? 1 : 0, i.golge || 0, 0); gl.uniform1f(v.uKd, i.kadin ? 1 : 0); gl.uniform3fv(v.uSon, sondaAl(K, [i.x, i.ters ? 1.6 : 1.1, i.z], so)); const o = i.o; gl.bindVertexArray(o.a); gl.drawElements(gl.TRIANGLES, o.n, gl.UNSIGNED_SHORT, 0); } }
    if (K.su > .012 && !ay && K.suO) { ortak(prS, K, VP, kam, 0, 0); gl.uniformMatrix4fv(prS.u.uM, false, MT.yer(0, K.su, 0)); gl.uniform4f(prS.u.uUv, 1, 1, 0, 0); gl.disable(gl.CULL_FACE); gl.bindVertexArray(K.suO.a); gl.drawElements(gl.TRIANGLES, K.suO.n, gl.UNSIGNED_SHORT, 0); }
  }
  function ciz(K) {
    if (!KY) return hafifCiz(K);
    boyut(); for (const d of [afisT, tabT]) if (d.kirli) { bagla(15, d.t, gl.TEXTURE_2D_ARRAY); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); d.kirli = 0; } isikKur(K); const aci = K.aci || 1.2, or = W / Hh, P = MT.bakis(or < 1.2 ? 2 * Math.atan(Math.tan(aci / 2) * Math.min(1.35, 1.2 / or)) : aci, or, .04, 80); gl.disable(gl.BLEND);
    if (yan && K.eg < 1.2) { const V = MT.goz(K.kam, K.yon, K.eg, K.yat, K.su), VP = MT.carp(P, V); const k2 = [K.kam[0], 2 * K.su - K.kam[1], K.kam[2]]; gl.bindFramebuffer(gl.FRAMEBUFFER, yan.f); gl.viewport(0, 0, yan.w, yan.h); gl.clearColor(0, 0, 0, 1); gl.enable(gl.DEPTH_TEST); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); sahne(K, VP, k2, 1);
      // sıkıştırılmış renk -> doğrusal; pozlamayı geri al ki yeniden uygulanmasın
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); tam(prCY(), yan.c.f, yan.w, yan.h, [['a', yan.t]], { uPz: 1 / K.poz }); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, yan.c.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, yan.f); gl.blitFramebuffer(0, 0, yan.w, yan.h, 0, 0, yan.w, yan.h, gl.COLOR_BUFFER_BIT, gl.NEAREST); bagla(0, yan.t); gl.generateMipmap(gl.TEXTURE_2D); }
    const V = MT.goz(K.kam, K.yon, K.eg, K.yat), VP = MT.carp(P, V); gl.bindFramebuffer(gl.FRAMEBUFFER, hdr.ms); gl.viewport(0, 0, W, Hh); gl.clearColor(0, 0, 0, 60); gl.enable(gl.DEPTH_TEST); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (K.gec) { sonVP = MT.carp(sonVP, K.gec); K.gec = null; } sahne(K, VP, K.kam, 0);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, hdr.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, hdr.cz.f); gl.blitFramebuffer(0, 0, W, Hh, 0, 0, W, Hh, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
    tam(prCY(), hdr.on.f, W, Hh, [['a', hdr.cz.t]], { uPz: 1 / K.poz }); if (AYAR.ssr) { bagla(0, hdr.on.t); gl.generateMipmap(gl.TEXTURE_2D); } sonVP = VP; ilk = AYAR.ssr ? 0 : 1;
    let s = hdr.on; blo.forEach((b, i) => { tam(prD, b.f, b.w, b.h, [['a', s.t]], { p: [1 / s.w, 1 / s.h], uI: i ? 0 : 1 }); s = b; }); for (let i = blo.length - 2; i >= 0; i--) { const b = blo[i]; tam(prU, b.ik.f, b.w, b.h, [['a', s.t], ['b', b.t]], { p: [1 / s.w, 1 / s.h], k: .85 }); s = b.ik; }
    tam(prC, K.fbo || null, W, Hh, [['a', hdr.on.t], ['b', s.t], ['uGu', guT]], { uZ: K.z % 50, uBl: K.bloom ?? .045, uGri: K.gri || 0, uKar: K.kar || 0, uBeyaz: K.beyaz || 0, uKirmizi: K.kirmizi || 0, uSars: K.sars || 0, uYo: K.gren ?? 1, uB: [W, Hh], uPz: K.poz });
  }
  let cy; const prCY = () => cy || (cy = derle(TV, FCOZ.replace('uniform sampler2D a;', 'uniform sampler2D a;uniform float uPz;').replace('c.b)))', 'c.b)))*uPz'), 'coz2'));
  // afiş için canlı portre
  let pf; function portre(K, i, w, h, kam, yon, eg, aci) { if (!pf || pf.w !== w || pf.h !== h) { sil(pf); pf = hedef(w, h, 0, 1, gl.RGBA8); pf.b = new Uint8Array(w * h * 4); } const V = MT.goz(kam, yon, eg), VP = MT.carp(MT.bakis(aci, w / h, .05, 20), V); gl.bindFramebuffer(gl.FRAMEBUFFER, pf.f); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.enable(gl.DEPTH_TEST); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const k = { ...K, liste: [], insan: [i], kure: [], su: 0, suO: null, poz: 3.2, sis: 0, son: 0, g: [1, 1, .6, 0], renk: [1, 1, 1] }; const y = yan; yan = null; sahne(k, VP, kam, 1); yan = y; gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pf.b); const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), I = x.createImageData(w, h); for (let r = 0; r < h; r++) for (let q = 0; q < w; q++) { const a = ((h - 1 - r) * w + q) * 4, b = (r * w + q) * 4, m = Math.max(pf.b[a], pf.b[a + 1], pf.b[a + 2]) / 255, d = 1 / Math.max(.02, 1 - Math.min(.98, m)); for (let t = 0; t < 3; t++) { let v = KY ? pf.b[a + t] / 255 * d : (pf.b[a + t] / 255) ** 2 * 4 * 3.2; v = v * (2.51 * v + .03) / (v * (2.43 * v + .59) + .14); I.data[b + t] = Math.min(1, v) ** .4545 * 255; } I.data[b + 3] = pf.b[a + 3] ? 255 : 0; } x.putImageData(I, 0, 0); return c; }
  return { malzemePisir, saat: 0, kur, ciz, orgu, portre, sondaAl, AYAR, boyutla() { W = 0; }, afis: (i, c) => katYaz(afisT, i, c), tabela: (i, c) => katYaz(tabT, i, c), get gl() { return gl; }, get kalite() { return KY; }, get W() { return W; }, get H() { return Hh; }, ilkle() { ilk = 1; } };
})();
