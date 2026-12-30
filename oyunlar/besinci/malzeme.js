// Malzemeler: açılışta ekran kartında üretilen dokular. A: renk + pürüz (ya da yaprakta saydamlık), N: eğim + yansıtma + kapanma.
const MALZEME = (() => {
  // katman: [metre genişlik, metre yükseklik, yükseklik kabartısı]
  const TM = [[2, 2], [1.6, 1.6], [1.2, 1.2], [1.6, 1.6], [2.4, 2.4], [1, 1], [1, 1], [.6, .6], [1, 1], [2.4, 2.4], [2, 2], [2, 2], [2.4, 2.4], [2, 2], [1, 1], [.25, .25], [1, .42], [1.2, 1.2], [1, 1], [1, 1]];
  const F = `#version 300 es
precision highp float;precision highp int;uniform int uM;uniform vec2 uTM;in vec2 t;layout(location=0) out vec4 oA;layout(location=1) out vec4 oN;
uint hu(uvec2 q){q=1103515245u*((q>>1u)^(q.yx));uint n=1103515245u*((q.x)^(q.y>>3u));return n^(n>>16u);}
float h(vec2 p){ivec2 i=ivec2(floor(p));return float(hu(uvec2(i+9000))&0xffffffu)/16777215.;}
vec2 h2(vec2 p){return vec2(h(p),h(p+vec2(37.,17.)));}
float vn(vec2 p,vec2 b){vec2 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);
 #define G(o) h(mod(i+o,b)+b*3.)
 return mix(mix(G(vec2(0)),G(vec2(1,0)),f.x),mix(G(vec2(0,1)),G(vec2(1,1)),f.x),f.y);}
float fb(vec2 u,vec2 b,int n){float s=0.,a=.5,w=0.;for(int i=0;i<n;i++){s+=a*vn(u*b,b);w+=a;b*=2.;a*=.55;}return s/w;}
// hücre: x en yakın uzaklık, y ikinciyle fark, z hücre kimliği
vec3 vo(vec2 u,float b){vec2 p=u*b,i=floor(p),f=p-i;float d=9.,e=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,b);vec2 o=g+h2(c+b*5.)-f;float q=dot(o,o);if(q<d){e=d;d=q;id=h(c+b*7.+3.);}else if(q<e)e=q;}return vec3(sqrt(d),sqrt(e)-sqrt(d),id);}
float ciz(float d,float w,float s){return 1.-smoothstep(w,w+s,abs(d));}
struct Y{vec3 a;float r,h,m,o;};
Y tahta(vec2 u,vec2 say,float kay,vec3 c1,vec3 c2,float g,float aral){ // u: tahtalar x boyunca uzun; say: (boyda, ende)
 float s=floor(u.y*say.y);float kx=fract(h(vec2(s,kay))*7.);vec2 q=vec2(u.x*say.x+kx,u.y*say.y);vec2 no=vec2(mod(floor(q.x),say.x),s),f=fract(q);float id=h(no+kay*13.);vec2 me=vec2(f.x/say.x,f.y/say.y);
 float n=fb(vec2(u.x,u.y+id*.37)*1.,vec2(6.,90.),4),n2=fb(vec2(u.x,u.y+id*.61),vec2(3.,26.),3);float d=.5+.5*sin((n2*9.+f.y*3.+id*6.)*3.);vec3 a=mix(c1,c2,clamp(n*.75+d*.28*g,0.,1.));a*=.80+.36*id;vec2 k=min(f,1.-f)/say;float b=min(k.x,k.y);float cz=1.-smoothstep(aral,aral*2.2,b);
 return Y(a*(1.-.75*cz),mix(.22+.18*n,.8,cz),n*.06-cz*.9,.04,1.-.5*cz);}
Y mal(vec2 u){vec2 m=u*uTM;Y y=Y(vec3(.5),.5,0.,.04,1.);float n=fb(u,vec2(5.),6),i=fb(u+.3,vec2(40.),4);
 if(uM==0){float b=fb(u,vec2(14.),4);y.a=vec3(.80)*(.95+.08*n);y.r=.50+.2*i;y.h=b*.30+i*.10;}
 else if(uM==1){vec2 q=u*4.,f=fract(q),id=floor(q);float k=h(id+3.);vec2 e=min(f,1.-f)*.4;float g=1.-smoothstep(.0012,.0030,min(e.x,e.y));vec3 v=vo(u,104.),v2=vo(u+.13,230.);float tas=smoothstep(.10,.22,v.y);vec3 c=mix(vec3(.60,.57,.52),vec3(.38,.35,.32),step(.66,v.z));c=mix(c,vec3(.80,.76,.68),step(.86,v.z));c=mix(c,vec3(.48,.36,.29),step(.96,v.z));vec3 ha=vec3(.53,.50,.45);ha=mix(ha,vec3(.36,.34,.31),step(.8,v2.z)*smoothstep(.1,.25,v2.y));vec3 a=mix(ha,c,tas*(.55+.45*step(.35,v.z)));a*=.92+.12*k;a*=mix(1.,.86,smoothstep(.45,.75,n));y.a=mix(a,vec3(.20,.19,.18),g);y.r=mix(.10+.14*n+.05*k,.85,g);y.h=-g*.7+(k-.5)*.12*(f.x-f.y);y.m=.05;y.o=1.-.4*g;}
 else if(uM==2){vec2 q=u*2.,f=fract(q);vec2 e=min(f,1.-f)*.6;float g=1.-smoothstep(.010,.013,min(e.x,e.y));vec3 v=vo(u,46.);float de=1.-smoothstep(.10,.18,v.x*(.6+v.z));y.a=mix(vec3(.80,.80,.78)*(.94+.08*n)*(1.-.45*de),vec3(.86,.87,.87),g);y.r=mix(.9,.35,g);y.h=mix(-de*.8+i*.1,.6,g)-(1.-smoothstep(0.,.004,abs(min(e.x,e.y)-.0125)))*.7;float le=smoothstep(.62,.78,fb(u+.7,vec2(3.),4));y.a=mix(y.a,y.a*vec3(.86,.78,.62),le*.6);}
 else if(uM==3){y=tahta(u,vec2(3.,20.),1.,vec3(.62,.36,.16),vec3(.40,.20,.08),1.,.0011);y.r*=.65;}
 else if(uM==4){y=tahta(u,vec2(2.,12.),2.,vec3(.56,.40,.25),vec3(.36,.23,.13),1.3,.0010);y.r=y.r*.9+.08;}
 else if(uM==5){Y w=tahta(u.yx,vec2(1.,1.),3.,vec3(.56,.33,.17),vec3(.34,.17,.08),1.5,.00001);y=w;y.r=.30+.12*i;y.h=fb(u.yx,vec2(8.,160.),3)*.12;}
 else if(uM==6){y.a=vec3(.88)*(.93+.1*n);float s=smoothstep(.985,1.,vn(vec2(u.x*90.+u.y*7.,u.y*9.),vec2(90.,9.)));y.r=.34+.16*i;y.h=i*.16;y.a=mix(y.a,vec3(.45),s*.4);float k=smoothstep(.86,.92,fb(u+.5,vec2(9.),5));y.a=mix(y.a,vec3(.36,.24,.17),k*.8);y.r=mix(y.r,.8,k);y.h-=k*.3;}
 else if(uM==7){float s=fb(u,vec2(2.,300.),3);y.a=vec3(.60,.61,.62)*(.85+.25*s);y.r=.22+.2*s;y.m=.55;y.h=s*.08;}
 else if(uM==8){Y w=tahta(u,vec2(1.,1.),5.,vec3(.76,.57,.36),vec3(.60,.41,.23),1.1,.00001);y=w;y.a*=1.06;y.r=.26+.16*i;y.h=0.;float cz=0.;for(int k=0;k<9;k++){vec2 a=h2(vec2(k,3.)),b=a+(h2(vec2(k,9.))-.5)*.35;vec2 p=u-a,l=b-a;float s=clamp(dot(p,l)/dot(l,l),0.,1.);cz+=ciz(length(p-l*s),.0006,.0014);}y.a*=1.-.4*min(cz,1.);y.h-=cz*.5;}
 else if(uM==9){float g=fb(u,vec2(70.),3);float s=fb(u*vec2(1.,1.),vec2(8.,2.),5);y.a=vec3(.80)*(.86+.16*n)*(.9+.16*g);y.a*=mix(1.,.80,smoothstep(.5,.8,s));y.r=.85;y.h=g*.8+n*.2;}
 else if(uM==10){vec3 v=vo(u,150.),v2=vo(u+.4,62.);float k=.75+.35*v.z;y.a=vec3(.155,.155,.16)*k;y.a=mix(y.a,vec3(.30,.29,.28),step(.86,v2.z)*(1.-smoothstep(.2,.34,v2.x)));y.a*=.86+.3*n;y.r=.80+.1*v.z;y.h=(1.-v.x)*.5;vec3 c=vo(u+vec2(n,i)*.05,3.);float ca=(1.-smoothstep(.004,.016,c.y))*step(.45,n);y.a*=1.-.6*ca;y.h-=ca*1.2;}
 else if(uM==11){float b=fb(u,vec2(60.),4),c=fb(u+.2,vec2(8.),4);y.a=mix(vec3(.12,.19,.045),vec3(.24,.30,.09),b);y.a=mix(y.a,vec3(.30,.25,.13),smoothstep(.55,.8,c)*.6);y.r=.95;y.h=b;}
 else if(uM==12){float b=fb(u,vec2(7.),6);y.a=vec3(.48,.47,.45)*(.72+.5*b);vec3 v=vo(u,26.);float d=(1.-smoothstep(.04,.11,v.x))*step(.72,v.z);y.a*=1.-.45*d;y.h=i*.22-d*.8;y.r=.78+.15*i;vec3 c=vo(u+vec2(b,i)*.06,2.);float ca=1.-smoothstep(.002,.010,c.y);y.a*=1.-.55*ca;y.h-=ca;float le=smoothstep(.55,.72,fb(u+.6,vec2(2.,5.),5));y.a*=mix(vec3(1.),vec3(.72,.68,.60),le);y.r-=.25*le;}
 else if(uM==13){vec3 v=vo(u,34.);float b=fb(u,vec2(12.),5);y.a=mix(vec3(.20,.13,.08),vec3(.36,.26,.17),b);float d=1.-smoothstep(.12,.3,v.x);y.a=mix(y.a,vec3(.42,.38,.33)*(.7+.5*v.z),d*step(.7,v.z));y.h=b*.8+d*step(.7,v.z)*.8;y.r=.95;}
 else if(uM==14){vec2 q=u*5.,f=fract(q),id=floor(q);vec2 e=min(f,1.-f)*.2;float d=min(e.x,e.y),g=1.-smoothstep(.0016,.0026,d),p=1.-smoothstep(.002,.006,d);float k=h(id+11.);y.a=mix(vec3(.82,.83,.80)*(.95+.07*k),vec3(.46,.44,.40)*(.7+.5*i),g);y.r=mix(.07+.08*n,.8,g);y.h=-p*.8+(k-.5)*.14*(f.x+f.y);y.m=.045;y.o=1.-.35*g;}
 else if(uM==15){vec2 q=u*vec2(64.),f=fract(q),id=floor(q);float ck=mod(id.x+id.y,2.);float s=mix(sin(f.x*3.14159),sin(f.y*3.14159),ck);y.a=vec3(.92)*(.62+.42*s)*(.88+.2*n);y.r=.95;y.h=s*.7;}
 else if(uM==16){float x=u.x*30.,b=0.,w=1.;float id=floor(x),f=fract(x);if(h(vec2(id,1.))<.3){}float hh=.72+.28*h(vec2(id,5.));vec3 c=vec3(h(vec2(id,2.)),h(vec2(id,3.)),h(vec2(id,4.)));c=mix(vec3(dot(c,vec3(.33))),c,.75);c=mix(c,vec3(.45,.2,.12),step(.55,h(vec2(id,8.)))*.7)*.55;float e=min(f,1.-f);float ic=smoothstep(.03,.10,e)*step(u.y,hh);float se=ciz(u.y-.16,.008,.004)+ciz(u.y-hh+.12,.008,.004);float et=step(.25,f)*step(f,.75)*step(.34,u.y)*step(u.y,.56)*step(.4,h(vec2(id,9.)));c=mix(c,vec3(.75,.62,.3),clamp(se,0.,1.)*.8);c=mix(c,vec3(.75,.71,.6)*(.6+.4*step(.5,vn(vec2(u.x*300.,u.y*60.),vec2(300.,60.)))),et);y.a=mix(vec3(.02),c*(.8+.3*i),ic);y.h=ic*(.6+.4*sin(f*3.14));y.r=.55;y.o=.4+.6*ic;}
 else if(uM==17){float b=fb(u,vec2(6.),6),c=fb(u+.4,vec2(24.),4);float k=smoothstep(.42,.62,b);y.a=mix(vec3(.72,.70,.66),mix(vec3(.38,.17,.07),vec3(.17,.08,.045),c),k);y.r=mix(.42,.92,k);y.h=k*(.35+c*.6);y.m=mix(.12,.03,k);}
 else if(uM==18){float a=0.;vec3 c=vec3(.13,.24,.05);for(int k=0;k<46;k++){vec2 p=h2(vec2(k,21.))*.80+.10;if(length(p-.5)>.42)continue;float an=h(vec2(k,33.))*6.28,l=.07+.045*h(vec2(k,44.));vec2 q=u-p;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;q/=vec2(l,l*.42);float d=dot(q,q)+abs(q.x)*.25;if(d<1.){a=1.;c=mix(vec3(.10,.19,.035),vec3(.24,.36,.10),h(vec2(k,55.)))*(.8+.35*q.y)*(1.-.35*ciz(q.y,.02,.05));}}y.a=c;y.r=a;y.h=0.;}
 else{float a=0.;vec3 c=vec3(.14,.2,.05);for(int k=0;k<64;k++){float x0=h(vec2(k,61.))*.9+.05,e=(h(vec2(k,62.))-.5)*.35,H=.45+.55*h(vec2(k,63.)),w=.012+.010*h(vec2(k,64.));float v=u.y/H;if(v>1.)continue;float d=abs(u.x-(x0+e*v*v));if(d<w*(1.-v*.95)){a=1.;c=mix(vec3(.10,.16,.035),vec3(.30,.36,.13),v*.7+.3*h(vec2(k,65.)));}}y.a=c;y.r=a;}
 return y;}
void main(){Y y=mal(t);float k=clamp(y.h/8.+.5,0.,1.)*65535.,b=floor(k/256.);oA=vec4(sqrt(clamp(y.a,0.,1.)),y.r);oN=vec4(b/255.,floor(k-b*256.)/255.,y.m,y.o);}`;
  // ikinci geçiş: yükseklikten eğim
  const F2 = `precision highp float;uniform sampler2D uY;uniform vec2 uTM;layout(location=0) out vec4 o;float h(ivec2 p,int n){vec2 a=texelFetch(uY,(p+n)%n,0).xy;return ((a.x*256.+a.y)*255./65535.-.5)*8.;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);int n=textureSize(uY,0).x;vec2 g=vec2(h(p+ivec2(1,0),n)-h(p-ivec2(1,0),n),h(p+ivec2(0,1),n)-h(p-ivec2(0,1),n))*float(n)/1024.*2./uTM;o=vec4(clamp(g*.25+.5,0.,1.),texelFetch(uY,p,0).zw);}`;
  return { TM, F, F2, n: TM.length };
})();
