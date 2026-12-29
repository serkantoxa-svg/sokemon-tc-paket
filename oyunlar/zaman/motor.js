// Küçük 3D motor: yumuşak örgüler, güneş gölgesi, dokulu yüzeyler, cam yansıması, su, sokak ışığı. Dış kütüphane yok.
(function (g) {
  const renk = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16, n >> 8 & 255, n & 255]; }, R_ = r => typeof r === 'string' ? renk(r) : r;
  // Malzemeler: 0 sıva, 1 daire cephesi, 2 su, 3 ışıklı, 4 asfalt, 5 çim/arazi, 6 kaldırım, 7 tuğla, 8 kiremit, 15 yaprak, 16 ahşap, 17 parlak, 18 cam cephe, 19 tuğla cephe
  // 10-14 hareketli örgüde boya (üst, alt, ten, saç, ek), 20 parlak boya. uzuv: 1-2 üst kol, 3-4 üst bacak, 5-6 ön kol, 7-8 alt bacak
  class Orgu {
    constructor() { this.v = []; this.i = []; this.n = 0; }
    dort(a, b, c, d, nx, ny, nz, r, m = 0, u = 0) { for (const p of [a, b, c, d]) this.v.push(p[0], p[1], p[2], nx, ny, nz, u, r[0], r[1], r[2], m); const n = this.n; this.i.push(n, n + 1, n + 2, n, n + 2, n + 3); this.n += 4; }
    uc(a, b, c, r, m = 0, u = 0) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
      for (const p of [a, b, c]) this.v.push(p[0], p[1], p[2], x, y, z, u, r[0], r[1], r[2], m); this.i.push(this.n, this.n + 1, this.n + 2); this.n += 3;
    }
    kutu(x, y, z, w, h, d, r, m = 0, u = 0, alt = false) { // x,z merkez; y taban
      r = R_(r); const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, t = y + h, cep = m === 1 || m === 18 || m === 19, mt = cep ? 0 : m, cr = cep ? [112, 110, 108] : r;
      this.dort([a, t, e], [b, t, e], [b, t, c], [a, t, c], 0, 1, 0, cr, mt, u); this.dort([a, y, e], [b, y, e], [b, t, e], [a, t, e], 0, 0, 1, r, m, u); this.dort([b, y, c], [a, y, c], [a, t, c], [b, t, c], 0, 0, -1, r, m, u); this.dort([b, y, e], [b, y, c], [b, t, c], [b, t, e], 1, 0, 0, r, m, u); this.dort([a, y, c], [a, y, e], [a, t, e], [a, t, c], -1, 0, 0, r, m, u); if (alt) this.dort([a, y, c], [b, y, c], [b, y, e], [a, y, e], 0, -1, 0, r, mt, u);
    }
    yer(x0, z0, x1, z1, y, r, m = 0) { r = R_(r); this.dort([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], 0, 1, 0, r, m); }
    cati(x, y, z, w, h, d, r, yan) { // kalın üçgen çatı, sırtı x boyunca
      r = R_(r); const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, t = y + h, k = r.map(q => q * .7), s = R_(yan || '#efe6d4'); this.uc([a, y, e], [b, y, e], [b, t, z], r, 8); this.uc([a, y, e], [b, t, z], [a, t, z], r, 8); this.uc([b, y, c], [a, y, c], [a, t, z], r, 8); this.uc([b, y, c], [a, t, z], [b, t, z], r, 8);
      this.uc([b - .3, y, e], [b - .3, y, c], [b - .3, t, z], s); this.uc([a + .3, y, c], [a + .3, y, e], [a + .3, t, z], s); this.kutu(x, y - .16, e - .06, w, .18, .14, k, 0, 0, true); this.kutu(x, y - .16, c + .06, w, .18, .14, k, 0, 0, true); this.dort([a, y, c], [b, y, c], [b, y, e], [a, y, e], 0, -1, 0, k);
    }
    // Satır satır noktalardan yumuşak yüzey. kapali: satırlar halka. f(i,j) renk çarpanı verebilir.
    yuzey(P, r, m = 0, u = 0, kapali = true, f = null) {
      r = R_(r); const I = P.length, J = P[0].length, n0 = this.n, top = [0, 0, 0]; let say = 0; for (const s of P) for (const p of s) { top[0] += p[0]; top[1] += p[1]; top[2] += p[2]; say++; } const N = [];
      for (let i = 0; i < I; i++) for (let j = 0; j < J; j++) {
        const p = P[i][j], a = P[Math.max(0, i - 1)][j], b = P[Math.min(I - 1, i + 1)][j], c = kapali ? P[i][(j + J - 1) % J] : P[i][Math.max(0, j - 1)], d = kapali ? P[i][(j + 1) % J] : P[i][Math.min(J - 1, j + 1)]; let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - c[0], vy = d[1] - c[1], vz = d[2] - c[2]; let mx = 0, my = 0, mz = 0; for (const q of P[i]) { mx += q[0] / J; my += q[1] / J; mz += q[2] / J; } const ox = p[0] - mx, oy = p[1] - my, oz = p[2] - mz, dz_ = Math.hypot(vx, vy, vz) < 1e-5; let x, y, z;
        if (dz_ || Math.hypot(ux, uy, uz) < 1e-5) { const e = i ? P[i - 1] : P[Math.min(1, I - 1)]; let ex = 0, ey = 0, ez = 0; for (const q of e) { ex += q[0] / J; ey += q[1] / J; ez += q[2] / J; } x = p[0] - ex; y = p[1] - ey; z = p[2] - ez; } else { x = uy * vz - uz * vy; y = uz * vx - ux * vz; z = ux * vy - uy * vx; if (kapali && x * ox + y * oy + z * oz < 0) { x = -x; y = -y; z = -z; } else if (!kapali && y < 0) { x = -x; y = -y; z = -z; } }
        const l = Math.hypot(x, y, z) || 1; N.push([x / l, y / l, z / l]); const k = f ? f(i, j, p) : 1; this.v.push(p[0], p[1], p[2], x / l, y / l, z / l, u, Math.min(255, r[0] * k), Math.min(255, r[1] * k), Math.min(255, r[2] * k), m); this.n++;
      }
      const uc = (a, b, c) => { const A = P[a / J | 0][a % J], B = P[b / J | 0][b % J], C = P[c / J | 0][c % J], x = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), y = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), z = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (x * x + y * y + z * z < 1e-14) return; const q = [0, 1, 2].map(t => N[a][t] + N[b][t] + N[c][t]); if (x * q[0] + y * q[1] + z * q[2] < 0) this.i.push(n0 + a, n0 + c, n0 + b); else this.i.push(n0 + a, n0 + b, n0 + c); };
      for (let i = 0; i < I - 1; i++) for (let j = 0; j < (kapali ? J : J - 1); j++) { const k = (j + 1) % J, a = i * J + j, b = i * J + k, c = (i + 1) * J + k, d = (i + 1) * J + j; uc(a, b, c); uc(a, c, d); }
    }
    kure(x, y, z, rx, ry, rz, N, K, r, m = 0, u = 0, f = null, son = null) { const P = []; for (let i = 0; i <= K; i++) { const s = []; for (let j = 0; j < N; j++) { const a = j / N * 6.2832, e = son ? son(a) : 1, b = i / K * Math.PI * e; s.push([x + Math.cos(a) * Math.sin(b) * rx, y + Math.cos(b) * ry, z + Math.sin(a) * Math.sin(b) * rz]); } P.push(s); } this.yuzey(P, r, m, u, true, f); }
    boru(H, N, r, m = 0, u = 0, kapak = true) { const P = H.map(([y, x, z, a, b]) => Array.from({ length: N }, (_, j) => { const t = j / N * 6.2832; return [x + Math.cos(t) * a, y, z + Math.sin(t) * b]; })); if (kapak) { const e = H[H.length - 1], s = H[0]; P.push(Array.from({ length: N }, () => [e[1], e[0] + .001, e[2]])); P.unshift(Array.from({ length: N }, () => [s[1], s[0] - .001, s[2]])); } this.yuzey(P, r, m, u); }
    serit(x, y, z, N, L) { // x ekseni çevresinde dönen halkalar: L = [[r1,x1],[r2,x2],renk,malzeme]
      for (const [p, q, c, m = 0] of L) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nr = (q[1] - p[1]) / l, nx = -(q[0] - p[0]) / l; for (let k = 0; k < N; k++) { const a = k / N * 6.2832, b = (k + 1) / N * 6.2832, n0 = this.n; for (const [t, e] of [[a, p], [b, p], [b, q], [a, q]]) { const S = Math.sin(t), C = Math.cos(t); this.v.push(x + e[1], y + S * e[0], z + C * e[0], nx, S * nr, C * nr, 0, c[0], c[1], c[2], m); } this.n += 4; this.i.push(n0, n0 + 2, n0 + 1, n0, n0 + 3, n0 + 2); } }
    }
    teker(x, y, z, R, w, N, dis = 1) {
      const h = w / 2, K = [50, 50, 54], M = [196, 200, 206], D = [58, 60, 66]; this.serit(x, y, z, N, [[[R * .94, -h], [R, -h + .03], K], [[R, -h + .03], [R, h - .03], K], [[R, h - .03], [R * .94, h], K], [[R * .2, -h + .02], [R * .94, -h], K]].map(q => q)); 
      const yuzu = e => { const f = (rr, xx) => [rr, e * xx], L = [[f(R * .94, h), f(R * .8, h + .004), K], [f(R * .8, h + .004), f(R * .74, h - .02), M, 17], [f(R * .74, h - .02), f(.001, h - .05), D]]; this.serit(x, y, z, N, e > 0 ? L : L.map(([a, b, c, m]) => [b, a, c, m])); if (N > 9) { for (let k = 0; k < 5; k++) { const a = k / 5 * 6.2832, S = Math.sin(a), C = Math.cos(a), g = R * .085, p = (u, v, xx) => [x + e * xx, y + S * u + C * v, z + C * u - S * v], A = p(R * .1, g * 1.2, h - .008), B2 = p(R * .1, -g * 1.2, h - .008), C2 = p(R * .77, -g * .8, h - .008), D2 = p(R * .77, g * .8, h - .008); this.dort(...(e > 0 ? [A, D2, C2, B2] : [B2, C2, D2, A]), e, 0, 0, M, 17); } this.serit(x, y, z, 8, e > 0 ? [[f(R * .16, h - .02), f(R * .13, h + .004), M, 17], [f(R * .13, h + .004), f(.001, h + .006), M, 17]] : [[f(R * .13, h + .004), f(R * .16, h - .02), M, 17], [f(.001, h + .006), f(R * .13, h + .004), M, 17]]); } else this.serit(x, y, z, N, e > 0 ? [[f(R * .5, h - .02), f(.001, h - .01), M, 17]] : [[f(.001, h - .01), f(R * .5, h - .02), M, 17]]); }; yuzu(dis); if (!x) yuzu(-dis);
    }
    cubuk(a, b, k, r, m = 0, u = 0) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t = Math.abs(d[1]) > .9 * l ? [1, 0, 0] : [0, 1, 0]; let p = [d[1] * t[2] - d[2] * t[1], d[2] * t[0] - d[0] * t[2], d[0] * t[1] - d[1] * t[0]]; const pl = Math.hypot(...p); p = p.map(v => v / pl); const q = [d[1] * p[2] - d[2] * p[1], d[2] * p[0] - d[0] * p[2], d[0] * p[1] - d[1] * p[0]].map(v => v / l), h = c => Array.from({ length: 6 }, (_, j) => { const w = j / 6 * 6.2832; return c.map((v, i) => v + (p[i] * Math.cos(w) + q[i] * Math.sin(w)) * k); }); this.yuzey([h(a), h(b)], r, m, u); }
    koni(x, y, z, r0, r1, h, n, r, m = 0, u = 0) {
      r = R_(r); const h2 = (yy, k) => Array.from({ length: n }, (_, j) => { const a = j / n * 6.2832; return [x + Math.cos(a) * k, yy, z + Math.sin(a) * k]; }); this.yuzey([h2(y, r0), h2(y + h, Math.max(r1, .002))], r, m, u); if (r1 > .01) { const t = h2(y + h, r1); for (let i = 0; i < n; i++) this.uc([x, y + h, z], t[(i + 1) % n], t[i], r, m, u); }
    }
    top(x, y, z, r, c, m = 0, u = 0) { this.kure(x, y, z, r, r, r, 12, 8, c, m, u); }
    ekle(o, x, y, z, yon, b = []) { const c = Math.cos(yon), s = Math.sin(yon), v = o.v, n0 = this.n; for (let k = 0; k < v.length; k += 11) { let m = v[k + 10], r = [v[k + 7], v[k + 8], v[k + 9]]; if ((m > 9 && m < 15) || m === 20) { const q = b[m === 20 ? 0 : m - 10] || [255, 255, 255]; r = r.map((e, i) => e * q[i] / 255); m = m === 20 ? 17 : 0; } this.v.push(v[k] * c - v[k + 2] * s + x, v[k + 1] + y, v[k] * s + v[k + 2] * c + z, v[k + 3] * c - v[k + 5] * s, v[k + 4], v[k + 3] * s + v[k + 5] * c, 0, ...r, m); } for (const i of o.i) this.i.push(n0 + i); this.n += o.n; }
  }

  let gl, iki = false, P1y, P1, P2, P3, PG, PY, PL, W = 1, H = 1, dortgen, doku, golT, golF, golB = 0, lambaB = null, lambaN = 0; const cz = { cag: 0, ucgen: 0, golge: 0 };
  const ORTAK = `precision highp float;
    #ifdef YZ
    precision mediump sampler2DArray;uniform sampler2DArray uYz;
    #endif
    uniform vec3 uGoz,uGunes,uIsik,uOrt,uSis,uTepe;uniform vec4 uSeh;uniform float uGece,uZaman,uSisK,uDon,uIc;uniform vec2 uHv;uniform sampler2D uDok;
    uniform highp vec4 uCg;uniform float uCe,uCs;float cg=0.;vec3 ex=vec3(0.);vec3 cagR(vec3 s){float g=dot(s,vec3(.3,.58,.12));if(cg<0.)return mix(s,vec3(g*1.10+.022,g*.90+.012,g*.64),-cg*.72);return mix(s,s*vec3(.86,1.,1.18)+vec3(.012,0.,.035),cg*.85);}
    vec3 bitir(vec3 c){c=max(c,0.)*.80;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=sqrt(clamp(c,0.,1.));float g=dot(c,vec3(.3,.58,.12));c=mix(vec3(g),c,1.12);if(cg!=0.)c=cagR(c);return mix(c,vec3(g*.80,g*.97,g*1.14),uDon);}
    float alaca(){return smoothstep(1.9,3.6,uIsik.r/max(uIsik.b,.01))*(1.-uGece);}
    vec3 gokR(vec3 d){float h=clamp(d.y,0.,1.);vec3 c=mix(uSis,uTepe,1.-exp(-h*3.6));float a=alaca();if(a>.01){float g=dot(normalize(d.xz+1e-4),normalize(uGunes.xz+1e-4))*.5+.5;vec3 e=mix(vec3(.60,.27,.40),vec3(1.25,.52,.16),g*g);e=mix(e,mix(vec3(.36,.18,.42),vec3(.95,.27,.27),g),smoothstep(.02,.22,h));e=mix(e,vec3(.24,.15,.42),smoothstep(.16,.48,h));e=mix(e,vec3(.05,.075,.26),smoothstep(.40,.95,h));c=mix(c,e,a*.92);}return c;}
    vec3 neonR(float z){return z<.3?vec3(1.,.10,.52):z<.55?vec3(.06,.72,1.):z<.75?vec3(1.,.42,.08):z<.9?vec3(.55,.16,1.):vec3(.12,1.,.55);}
    float zar(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float isi(vec3 c){return clamp((dot(c,vec3(.32,.5,.18))-1.)*.3,0.,1.);}
    float cevP=0.;vec3 cev(vec3 R){
    #ifdef SADE
    return mix(gokR(vec3(R.x,abs(R.y),R.z)),uOrt*.26,step(R.y,0.)*.65);
    #else
    float a=atan(R.x,R.z)*5.,h=.04+.2*zar(vec2(floor(a),3.));vec3 b=mix(uOrt*.42+uIsik*.10,vec3(1.,.66,.28)*.45*mix(step(.94,zar(floor(vec2(a*30.,R.y*190.)))),.13,cevP),uGece);if(uGece>.02){float nk=a*2.3,nz=zar(vec2(floor(nk),7.)),nf=fract(nk)-.5;b+=neonR(fract(nz*9.))*uGece*step(.52,nz)*.85*exp(-nf*nf*26.)*smoothstep(.30,.0,R.y);}vec3 c=mix(gokR(vec3(R.x,max(R.y,0.),R.z)),b,smoothstep(h+.015,h-.015,R.y));return mix(c,uOrt*.26+uIsik*max(uGunes.y,0.)*.09,smoothstep(.0,-.09,R.y));
    #endif
    }`;
  const FRAG = ORTAK + `varying vec3 vP,vN,vL;varying vec4 vR;varying float vU;uniform float uParla;
    #define FN 4
    uniform highp float uFarY;uniform highp vec4 uFar[FN];uniform int uFn;
    vec3 farI(highp vec3 p,float ny){float t=0.;for(int i=0;i<FN;i++){if(i>=uFn)break;highp vec2 q=p.xz-uFar[i].xy;float a=dot(q,uFar[i].zw);if(a<0.||a>60.)continue;float b=abs(dot(q,vec2(-uFar[i].w,uFar[i].z)));t+=smoothstep(0.,2.5,a)*exp(-a*.040)*smoothstep(.34*a+1.35,.06*a+.35,b)*smoothstep(3.4,.5,p.y-uFarY);}return vec3(17.,15.2,11.6)*t*mix(.8,.62,ny);}
    #ifdef IKI
    varying vec3 vG;uniform highp sampler2DShadow uGol;uniform vec2 uGolV;
    float golge(){if(uGolV.x<.5)return 1.;vec2 k=abs(vG.xy-.5)*2.;float s=smoothstep(1.,.84,max(k.x,k.y));if(s<=0.||vG.z>=1.)return 1.;float z=vG.z-.0011;
      #ifdef YUMUSAK
      float a=uGolV.y;float g=(texture(uGol,vec3(vG.xy+vec2(-a,-a*.4),z))+texture(uGol,vec3(vG.xy+vec2(a*.4,-a),z))+texture(uGol,vec3(vG.xy+vec2(a,a*.4),z))+texture(uGol,vec3(vG.xy+vec2(-a*.4,a),z)))*.25;
      #else
      float g=texture(uGol,vec3(vG.xy,z));
      #endif
      return mix(1.,g,s);}
    #else
    float golge(){return 1.;}
    #endif
    #ifdef YAPRAK
    uniform sampler2D uYap;
    #endif
    #ifdef YUZ
    uniform sampler2D uYuz;
    void yuzBoya(inout vec3 c,vec3 l){if(vU<-1.5){float t=texture2D(uDok,vec2(l.x*3.1+l.z*2.6,l.y*.22)).r;c*=.72+.56*t;return;}if(vU>-1.08)return;bool k=vU<-1.22;vec2 q=(l.xy/1.6-vec2(k?-.014:-.005,1.58))*5.;if(abs(q.x)>.5||abs(q.y)>.5)return;vec4 y=texture2D(uYuz,vec2(.25-q.x*.5+(k?.5:0.),q.y+.5));c=sqrt(c)*(1.-y.a)+y.rgb;c*=c;}
    #endif
    vec3 kabar(vec3 n,float h){vec3 sx=dFdx(vP),sy=dFdy(vP),a=cross(sy,n),b=cross(n,sx);float d=dot(sx,a);return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b)+n*1e-7);}
    vec3 oda(vec2 p,vec2 B,vec3 v,float z){float D=3.+1.6*fract(z*17.),tx=(v.x>0.?B.x-p.x:p.x)/max(abs(v.x),.001),ty=(v.y>0.?B.y-p.y:p.y)/max(abs(v.y),.001),tz=D/max(v.z,.02),t=min(min(tx,ty),tz);vec3 h=vec3(p,0.)+v*t;float q=fract(z*5.3);
      vec3 du=q<.33?vec3(.60,.50,.36):q<.66?vec3(.36,.47,.52):vec3(.58,.38,.31),c;if(t==tz){c=du;c=mix(c,vec3(.20,.12,.07),step(h.y,B.y*(.28+.3*fract(z*9.)))*step(.22,fract(h.x*.5+z*7.)));c=mix(c,vec3(.75,.62,.30),step(abs(h.x-B.x*.5),.36)*step(abs(h.y-B.y*.7),.2));}else if(t==ty)c=v.y>0.?vec3(.78,.75,.68):vec3(.28,.17,.10)*(.8+.4*step(.5,fract(h.x*2.)));else c=du*.8;
      vec3 l=h-vec3(B.x*.5,B.y,D*.45);return c/(1.+.22*dot(l,l))+vec3(1.4,1.2,.8)*step(t,ty+.001)*step(ty-.001,t)*step(0.,v.y)*step(length(l.xz),.28);}
    
    #ifdef YZ
    vec4 yz(highp vec2 p,float k){return texture(uYz,vec3(p,k));}
    float yzK=-1.,yzG=0.,yzO=1.;vec3 yzc(highp vec2 p,float o,float k,float g){yzK=k;yzG=g;yzO=o;return yz(p*o,k).rgb*2.;}
    vec3 yzN(vec3 n,highp vec2 uv){float e=yzO*.0022*2.,h=yz(uv*yzO,yzK).a;vec2 q=vec2(yz(uv*yzO+vec2(e,0.),yzK).a-h,yz(uv*yzO+vec2(0.,e),yzK).a-h)*yzG;vec3 A=abs(n);return normalize(n-(A.y>.6?vec3(q.x,0.,q.y):A.x>.6?vec3(0.,q.y,q.x):vec3(q,0.)));}
    #endif
    float kn(float a,float b,float x,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}
    float zcg(highp vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void cagla(highp vec3 p,vec3 n,vec4 r,inout float m,inout vec3 c){highp float d=distance(p.xz,uCg.xy);cg=d<uCg.z?uCg.w:uCe;if(uCg.z<900.){float w=exp(-abs(d-uCg.z)*.22),k=step(.93,fract(p.y*.5))+step(.93,fract((p.x+p.z)*.25));ex=(uCg.w<-.5?vec3(1.6,.85,.25):vec3(.25,1.1,1.7))*w*(.9+k*1.4);}if(cg<-.5){if(m==18.){m=19.;c=mix(c,vec3(.36,.22,.13),.62);}else if(m==27.){m=1.;c=vec3(.22,.13,.08);}else if(m==25.||m==26.){m=10.;c=vec3(.10,.065,.04);}else if(m==4.){m=7.;c*=1.9;}}else if(cg>.5){highp vec2 q=p.xz-uCg.xy;float g=.45+1.5*uGece;if(m==1.||m==19.){m=18.;c=mix(c,vec3(.16,.20,.30),.7);}if(m==18.&&abs(n.y)<.5){float z=zcg(floor(r.rg*255.+.5)),f=abs(fract((p.y-.4)/9.6)-.5)*9.6;ex+=(z<.4?vec3(.05,.75,1.):z<.7?vec3(1.,.12,.62):vec3(.45,.25,1.))*smoothstep(.20,.05,f)*g*1.5;}else if(m==4.&&n.y>.6){highp vec2 s=p.xz-uSeh.xy;if(max(abs(s.x),abs(s.y))<uSeh.z+4.){highp vec2 k=mod(s+uSeh.z,60.);vec2 a=abs(k-30.);float x=smoothstep(.22,.04,abs(a.x-24.5))*step(a.y,24.6),y=smoothstep(.22,.04,abs(a.y-24.5))*step(a.x,24.6);ex+=vec3(.05,.85,1.)*(x*(.55+.45*sin(k.y*.42-uZaman*7.))+y*(.55+.45*sin(k.x*.42-uZaman*7.)))*g*1.6;c*=.6;}}}}
    void main(){vec3 n=normalize(vN),V=uGoz-vP;float u=length(V);V/=u;vec3 c=vR.rgb*vR.rgb*.86;float m=floor(vR.a*255.+.5),par=0.,al=1.,ao=1.;vec3 ek=vec3(0.);float ekk=0.,hh=0.;cagla(vP,n,vR,m,c);
      vec2 uv=abs(n.y)>.6?vL.xz:abs(n.x)>.6?vL.zy:vL.xy;vec4 d=texture2D(uDok,uv*.23);float yakin=smoothstep(140.,30.,u);
      
      #if defined(YZ)&&!defined(YUZ)
      if(m<.5){c*=yzc(uv,.33,2.,1.1);}
      else if(m==27.){vec3 R=reflect(-V,n);R.y=abs(R.y);float fr=.10+.9*pow(1.-max(dot(n,V),0.),4.);vec2 B=vec2(4.6,2.7),p=vec2(uv.x,vP.y-.45),k=vec2(floor(p.x/B.x),0.);float z=zar(k+floor(vP.zx*vec2(abs(n.z),abs(n.x))*.11));vec3 v=vec3(abs(n.x)>.6?-V.z:-V.x,-V.y,max(dot(V,n),.05)),w=vec3(1.3,1.12,.86);vec2 f=p-k*B;vec3 ic=vec3(.2);
          float D=2.6,t=min(D/v.z,min((v.x>0.?B.x-f.x:f.x)/max(abs(v.x),.001),(v.y>0.?B.y-f.y:f.y)/max(abs(v.y),.001)));vec3 h=vec3(f,0.)+v*t;vec3 du=mix(vec3(.62,.55,.46),z<.33?vec3(.75,.38,.42):z<.66?vec3(.30,.52,.58):vec3(.66,.58,.34),.7);ic=du;if(h.z>D-.02){float s=fract(h.y*1.55),q=floor(h.y*1.55);float g=zar(vec2(floor(h.x*4.2),q+z*9.));ic=mix(ic,neonR(fract(g*5.))*.4+.18,step(.16,s)*step(s,.30+.5*g)*step(.25,g)*step(h.y,2.3));ic=mix(ic,vec3(.24,.15,.09),step(s,.10));}else if(h.y<.02)ic=vec3(.30,.24,.18);else if(h.y>B.y-.02)ic=vec3(.9);
          float tm=(D*.45)/v.z;vec3 mk=vec3(f,0.)+v*tm;float mx=abs(mk.x-B.x*(.3+.4*z));if(tm<t){float ab=step(length(vec2(mx,mk.y-1.62)),.12)+step(abs(mk.y-1.05),.42)*step(mx,.16+.10*smoothstep(.6,1.45,mk.y))+step(mk.y,.64)*step(abs(mx-.08),.06);if(ab>.5)ic=mk.y>1.48?vec3(.75,.62,.52):neonR(fract(z*3.7+.2))*.55+.1;}
          ek=ic*w*(uOrt*.55+vec3(.10)+uGece*vec3(1.05));ek=mix(ek,cev(R)*.8,fr);ek+=uIsik*pow(max(dot(R,uGunes),0.),180.)*2.;c=vec3(0.);}
      else if(m==26.){ek=c*mix(.22,3.6,uGece)*(.86+.14*sin(uZaman*3.+vP.x*.3+vP.z*.2));c*=.4;}
      else if(m==25.){vec2 q=vR.rg;float s=mod(floor(vR.b*4.+.1)+floor(uZaman/9.),4.),g=fract(uZaman/9.);vec3 r=yz(vec2(q.x,(s+clamp(q.y,.004,.996))*.25),9.).rgb;r*=r;float w=smoothstep(.0,.05,g)*smoothstep(1.,.95,g);float pk=.86+.14*smoothstep(60.,14.,u)*sin(q.x*900.)*sin(q.y*300.);ek=r*w*pk*mix(1.25,1.9,uGece);c=vec3(.02);ekk=.4;}
      #else
      if(m<.5){c*=vU<-.1?.93+.14*d.r:.84+.32*d.r;hh=d.r*.004;}
      #endif
      #ifdef YUZ
      if(vU<-.9)yuzBoya(c,vL);
      #endif
      #ifdef YAPRAK
      else if(m>20.5&&m<22.5){vec4 y=texture2D(uYap,vL.xy);if(y.a<.4)discard;c=mix(vec3(dot(c,vec3(.3,.58,.12))),c,.72)*vec3(1.06,.90,.86);c*=y.rgb*1.15;}
      #endif
     
      else if(m==1.||m==18.||m==19.){if(abs(n.y)<.5){float yy=vP.y-.4;vec2 g=m==18.?vec2(uv.x/1.7,yy/3.2):vec2(uv.x/3.,yy/3.2),k=floor(g),f=fract(g),w=max(fwidth(g),.004);float yk=1.-smoothstep(.25,.7,max(w.x,w.y));
          float x0=m==18.?.04:.21,y0=m==18.?.16:.29,y1=m==18.?.97:.83;float cam=kn(x0,1.-x0,f.x,w.x)*kn(y0,y1,f.y,w.y),cer=kn(x0-.045,1.045-x0,f.x,w.x)*kn(y0-.05,y1+.04,f.y,w.y)-cam;
          float ort=(1.-2.*x0)*(y1-y0);cam=mix(ort,cam,yk);cer=mix(.08,cer,yk);float z=zar(k+floor(vR.rg*255.+.5)+abs(n.x)*7.);
          
          #ifdef YZ
          if(m==19.)c*=yzc(uv,.5,3.,2.2*(1.-cam));else c*=yzc(uv,.33,2.,1.1*(1.-cam));
          #else
          if(m==19.){c*=.5+.72*d.b;hh=d.b*.014*(1.-cam);}else{c*=.84+.32*d.r;hh=d.r*.004*(1.-cam);}
          #endif
          c*=1.-.16*kn(-.02,.055,f.y,w.y)*yk;c*=1.-.35*cer*0.;c=mix(c,vec3(.72,.70,.66),cer*(m==18.?.25:.8));
          if(cam>.004){vec3 R=reflect(-V,n);R.y=abs(R.y);float fr=.16+.84*pow(1.-max(dot(n,V),0.),4.);vec2 B=m==18.?vec2(5.1,3.2):vec2(3.,3.2),kO=floor(vec2(uv.x,yy)/B);float zo=zar(kO+floor(vR.rg*255.+.5)+abs(n.x)*7.);vec3 od=vec3(.16,.13,.10);
          #ifndef SADE
          if(yk>.02&&u<130.)od=mix(od,oda(vec2(uv.x,yy)-kO*B,B,vec3(abs(n.x)>.6?-V.z:-V.x,-V.y,max(dot(V,n),.02)),zo),yk*smoothstep(130.,90.,u));
          #endif
          float per=0.;
          #ifndef SADE
          per=step(.45,zo)*(1.-smoothstep(.10,.13,min(f.x-x0,1.-x0-f.x)))*(m==18.?0.:1.)*yk;od=mix(od,mix(vec3(.72,.66,.55),vec3(.55,.24,.20),step(.8,zo))*(.62+.38*sin(f.x*120.)),per);float stor=step(.72,z)*smoothstep(.45+.4*fract(z*7.),.47+.4*fract(z*7.),f.y)*yk;od=mix(od,vec3(.62,.58,.50),stor);
          #endif
          vec3 ic=od*(uOrt*.42+uIsik*max(uGunes.y,0.)*.07);
          vec3 yan=cev(R)*(m==18.?.95:.75)
          #ifndef SADE
          *(.8+.35*texture2D(uDok,R.xz/(R.y+.35)*.16+z*.02).a)
          #endif
          ;yan+=uIsik*pow(max(dot(reflect(-V,n),uGunes),0.),180.)*2.;vec3 cc=mix(ic,yan,m==18.?min(1.,fr+.32):fr+.1);cc*=1.-.45*smoothstep(y1-.1,y1,f.y)*yk;c=mix(c,vec3(0.),cam);ek+=cc*cam;
          float yan2=step(m==18.?.64:.62,zo)*uGece*cam;ek+=yan2*od*mix(vec3(5.2,3.5,1.9),vec3(3.7,3.9,3.6),step(.8,fract(zo*13.)))*(.45+.55*fract(zo*29.));}}
        else c*=.7+.5*d.r;}
      
      #ifdef YZ
      else if(m==2.){highp vec2 q=vP.xz;float t=uZaman;vec4 A=yz(q*.025+t*vec2(.006,.0045),7.),B=yz(q*.0625-t*vec2(.009,-.006),7.),C=yz(q.yx*.1875+t*vec2(.017,.011),7.);float yk=smoothstep(700.,25.,u),y2=smoothstep(140.,10.,u);vec2 e=(A.rg-.5)*.62+(B.rg-.5)*.42*yk+(C.rg-.5)*.34*y2;n=normalize(vec3(-e.x*(.25+.55*yk)+.0001,1.,-e.y*(.25+.55*yk)));float fr=.025+.975*pow(1.-max(dot(n,V),0.),5.);vec3 R=reflect(-V,n);R.y=abs(R.y);
        float de=clamp(vU,0.,1.),is=max(uGunes.y,0.);vec3 su=mix(vec3(.10,.50,.46),vec3(.012,.17,.24),smoothstep(0.,.42,de));su=mix(su,vec3(.006,.060,.125),smoothstep(.35,.95,de))*(uOrt*.9+uIsik*is*.42);su+=vec3(.02,.20,.17)*uIsik*(.5+.5*is)*pow(max(dot(-V,uGunes)*.5+.5,0.),4.)*max(A.a+B.a-.95,0.)*.9;
        float ks=.5+.5*sin(t*.55+q.x*.035),kop=smoothstep(.13,.0,de-.045*ks-(A.a-.5)*.10)*smoothstep(.18,.62,B.b+C.b*.45+smoothstep(.05,.0,de)*.6)*step(.0005,de);kop=max(kop,smoothstep(.80,.95,A.a*.62+B.a*.38)*B.b*.55*y2);
        ek=mix(su,gokR(R),fr);float sg=max(dot(R,uGunes),0.);ek+=uIsik*(pow(sg,420.)*7.+pow(sg,60.)*.30)*(1.-uGece*.4);if(uGece>.02){float a=atan(-V.x,-V.z)*24.,z=zar(vec2(floor(a),3.)),w=fract(a)-.5;ek+=neonR(fract(z*9.))*step(.5,z)*exp(-w*w*30.)*uGece*.16*pow(1.-max(V.y,0.),9.)*(.2+1.4*C.a);}
        ek=mix(ek,vec3(.86)*(uOrt+uIsik*(.25+.5*is)),clamp(kop,0.,.92));c=vec3(0.);al=mix(mix(.50,.97,smoothstep(0.,.38,de)),1.,max(fr,kop));}
      #else
      else if(m==2.){vec2 q=vP.xz;vec3 a=texture2D(uDok,q*.021+uZaman*vec2(.008,.005)).rga,b=texture2D(uDok,q*.057-uZaman*vec2(.011,-.007)).rga;vec2 e=(a.xz+b.xz-1.);float yk=smoothstep(420.,20.,u);n=normalize(vec3(e.x*.42*yk+.0001,1.,e.y*.42*yk));float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.);vec3 R=reflect(-V,n);R.y=abs(R.y);
        float de=clamp(vU,0.,1.);vec3 su=mix(vec3(.09,.42,.42),vec3(.008,.075,.13),smoothstep(0.,.8,de))*(uOrt+uIsik*max(uGunes.y,0.)*.55);float kop=smoothstep(.10,.0,de-(b.z-.5)*.16-.02*sin(uZaman*1.2+q.x*.1))*.75*step(.0005,de);
        ek=mix(su,gokR(R),fr)+uIsik*pow(max(dot(R,uGunes),0.),240.)*3.5;ek=mix(ek,vec3(.8)*(uOrt+uIsik*.6),kop);c=vec3(0.);al=mix(mix(.55,.97,smoothstep(0.,.45,de)),1.,max(fr,kop));}
      
      #endif
      else if(m==3.){ekk=.75+.25*uGece;ek=c*mix(1.1,2.4,uGece);c*=1.-ekk*.6;}
      else if(m==4.){float l=texture2D(uDok,uv*.017).a;
      #ifdef YZ
      c*=yzc(uv,.2,0.,1.5)*(.44+.42*l);c*=1.-.16*smoothstep(.52,.7,texture2D(uDok,uv*vec2(.004,.031)).a);par=mix(.075,.55,uGece);
      #elif !defined(SADE)
      c*=(.60+.62*d.r)*(.70+.55*l);
      float ct=texture2D(uDok,uv*.041+.37).a,yk=yakin*smoothstep(60.,14.,u);c*=1.-.3*yk*(1.-smoothstep(.0,.010,abs(ct-.52)))*smoothstep(.52,.66,l);c*=mix(1.,.90,smoothstep(.70,.705,ct)*yakin);hh=d.r*.008;par=.06;
      #endif
      }
      else if(m==5.){vec4 e=texture2D(uDok,uv*.027);float ot=clamp(vU*1.01,0.,1.);if(vL.y>.1&&vU==0.&&uSeh.z>0.&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z)ot=1.;vec3 cc=c*vec3(.70,.86,.80)*(.42+.95*mix(.5,d.g,yakin))*(.66+.7*e.a);cc=mix(cc,cc*vec3(1.35,1.06,.6),smoothstep(.45,.75,e.g)*.35);
        #ifdef YZ
        {vec4 t=yz(uv*.4,4.);cc=mix(vec3(dot(c,vec3(.3,.58,.12))),c,.70)*t.rgb*2.*(.42+.55*e.a)*vec3(.98,.88,.74);cc=mix(cc,cc*vec3(1.30,1.04,.62),smoothstep(.45,.75,e.g)*.4);c=mix(c*yz(uv*.3333,5.).rgb*2.*(.78+.35*e.a),cc,ot);yzK=ot>.5?4.:5.;yzO=ot>.5?.4:.3333;yzG=ot>.5?1.6:1.4;}
        #else
        c=mix(c*(.74+.3*d.r+.22*e.a),cc,ot);hh=d.g*.05*yakin;
        #endif
        if(vU>.01){float tp=max(smoothstep(.60,.70,texture2D(uDok,uv*.0113+.6).a+.12*(d.r-.5)),smoothstep(.93,.80,n.y));
        #ifdef YZ
        c=mix(c,vec3(.150,.098,.058)*yz(uv*.3333,5.).rgb*2.*(.7+.6*e.a),tp*.94);
        #else
        c=mix(c,vec3(.135,.088,.052)*(.45+.8*d.r)*(.7+.6*e.a),tp*.92);hh=mix(hh,d.r*.05*yakin,tp);
        #endif
        }}
      
      #ifdef YZ
      else if(m==6.){float l=texture2D(uDok,uv*.013).a;c=mix(vec3(dot(c,vec3(.3,.58,.12))),c,.55);c=min(c,vec3(.46));c*=yzc(uv,.27778,1.,2.0)*(.44+.36*l);par=mix(.04,.22,uGece);if(uGece>.02){vec2 b=floor(vP.xz/14.);float z=zar(b),z2=zar(b+9.);vec2 q=(fract(vP.xz/14.)-.5)*14.;c+=0.;ek+=c*neonR(fract(z*7.))*uGece*step(.5,z2)*2.6*exp(-dot(q,q)*.075)*step(max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y)),uSeh.z+3.);}}
      else if(m==7.){c*=yzc(uv,.5,3.,2.2);}
      else if(m==8.){vec2 g=vec2(abs(n.x)>.5?vL.z:vL.x,vL.y*2.);uv=g;c*=yzc(g,.5,6.,0.);hh=yz(g*.5,6.).a*.09*yakin;}
      else if(m==24.){float b=texture2D(uDok,uv*.05).a;c*=yzc(uv,.3333,5.,1.8)*(.62+.6*b);}
      #endif
      else if(m==6.){vec2 g=uv/1.2,f=abs(fract(g)-.5),w=max(fwidth(g),.003);float yk=1.-smoothstep(.12,.5,max(w.x,w.y));float zz=zar(floor(g)),dz=max(smoothstep(.478-w.x,.496,f.x),smoothstep(.478-w.y,.496,f.y))*yk;c*=(.62+.3*d.r)*(1.-.2*zz*yk)*(.76+.42*texture2D(uDok,uv*.013).a);c*=vec3(.80,.81,.85);c=mix(c,c*vec3(1.05,.98,.90),step(.6,fract(zz*7.))*yk);c=mix(c,vec3(dot(c,vec3(.3)))*.62,dz*.7);hh=d.r*.004-dz*.012;par=.035;}
      else if(m==7.){c*=.5+.72*d.b;hh=d.b*.016;}
      else if(m==8.){vec2 g=vec2(abs(n.x)>.5?vL.z:vL.x,vL.y*2.)*vec2(3.2,2.4),f=fract(g);float yk=yakin;c*=mix(.9,(.62+.5*sin(f.x*3.14))*(.7+.4*f.y),yk)*(.8+.4*d.r);hh=sin(f.x*3.14)*.05*yk+f.y*.03*yk;}
      else if(m==15.){c=mix(vec3(dot(c,vec3(.3,.58,.12))),c,.70)*vec3(1.05,.88,.80);c*=.55+.95*d.g;c+=c*uIsik*.12*pow(max(dot(-V,uGunes),0.),3.);}
      else if(m==24.){vec4 e=texture2D(uDok,uv*.9);float b=texture2D(uDok,uv*.05).a;c*=(.46+.75*d.r)*(.62+.72*b);c=mix(c,c*1.55+.012,smoothstep(.66,.80,e.r)*.55*yakin);c*=.72+.5*e.r;hh=(d.r*.035+e.r*.012);}else if(m==23.){c=vec3(.03);ek+=cev(-V)*1.1;}else if(m==16.){float a=texture2D(uDok,uv*vec2(.06,.9)).r;c*=.72+.5*a;hh=a*.0016;}
      else if(m==17.){par=1.;}
      
      #ifndef SADE
      if(m!=2.&&(m<20.5||m==24.)&&vU>-.1&&hh!=0.&&u<38.)n=kabar(n,hh*smoothstep(38.,6.,u));
      #ifdef YZ
      vec3 n0=n;if(yzG>.05&&u<60.)n=normalize(mix(n,yzN(n,uv),smoothstep(60.,20.,u)));
      #endif
      #endif

      #ifndef YUZ
      if(uHv.x+uHv.y>.01&&m!=2.&&m!=3.&&m!=23.&&u<300.){highp vec2 hq=vP.xz;float us=smoothstep(.35,.85,n.y),hb=texture2D(uDok,hq*.023+.3).a;
        if(uHv.x>.01){float yl=m==4.||m==6.?1.:0.,g=yl*us*smoothstep(.52,.66,hb+uHv.x*.10-.08);c*=1.-uHv.x*(us*(.30+.18*yl)+.08);c*=1.-g*uHv.x*.35;par=max(par,uHv.x*us*yl*(.55+1.1*g));n=normalize(mix(n,vec3(0.,1.,0.),g*uHv.x*.9));}
        if(uHv.y>.01){float yp=m>20.5&&m<22.5?1.:0.,k=yp>.5?uHv.y*.42:us*smoothstep(hb*.62,hb*.62+.30,uHv.y*(m==4.?.62:1.15));c=mix(c,vec3(.60,.65,.73)*(.88+.16*hb),k);par*=1.-k;}}
      #endif
      float ic=uIc;float yuk=vP.y;if(abs(n.y)<.7&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z+6.)ao=mix(.6,1.,smoothstep(-.1,2.4,yuk));
      float gg=golge(),L=max(dot(n,uGunes),0.);if(m==15.||(m>20.5&&m<22.5))L=L*.72+.2+.35*pow(max(dot(-V,uGunes),0.),3.);if(vU<-.5&&vU>-1.5)L=mix(L,max(dot(n,uGunes)*.6+.4,0.)*.9,.45);L*=gg;if(uGece<.7&&m!=2.)L*=1.-.45*smoothstep(.54,.68,texture2D(uDok,vP.xz/600.+uZaman*.0011).a)*(1.-uHv.x);vec3 hem=mix(uOrt*vec3(.62,.55,.46),uOrt,n.y*.5+.5);vec3 s=c*(hem*ao+uIsik*L);if(vU<-.5&&vU>-1.5)s+=c*vec3(.30,.09,.04)*uIsik*gg*smoothstep(.0,.35,L)*(1.-smoothstep(.35,.8,L))*.16;if(vU<-1.5){vec3 hR=normalize(uGunes+V);float hs=dot(n,hR);s+=uIsik*gg*vec3(.05,.044,.038)*pow(max(1.-abs(hs-.86)*4.,0.),2.);}if(vU<-.5)s+=uOrt*.10*pow(1.-max(dot(n,V),0.),3.);
      s+=c*ic*vec3(1.02,.86,.66)*(.74+.22*n.y);if(uFn>0&&uGece>.25)s+=(c+.012)*uGece*farI(vP,n.y);
      if(uGece>.02&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z+3.){vec2 q=vP.xz-uSeh.xy,r=abs(mod(q+uSeh.z,60.)-30.);vec2 a=vec2(min(r.x,abs(r.x-23.4)),abs(r.y-23.4));if(uSeh.w>.5&&max(abs(q.x),abs(q.y))<54.){vec2 t=abs(q);a=vec2(min(length(t-18.),min(length(t-vec2(48.,0.)),length(t-vec2(0.,48.)))),0.);}float h=4.6-vP.y,dd=dot(a,a)+h*h;float yon=clamp((n.y*h+1.5)/sqrt(dd+.1),.12,1.);s+=c*vec3(5.2,3.3,1.55)*uGece*yon*13./(6.+dd*1.5)*pow(clamp(1.-dd/210.,0.,1.),1.5)*step(-.4,h);}
      if(par>0.){vec3 R=reflect(-V,n);float fr=par*(.05+.6*pow(1.-max(dot(n,V),0.),4.));cevP=1.;if(fr>.014)s=mix(s,cev(R),fr*(1.-ic*.6)*smoothstep(.014,.024,fr));s+=uIsik*gg*par*(pow(max(dot(R,uGunes),0.),90.)*1.6+pow(max(dot(R,uGunes),0.),12.)*.08);}
      s+=ek;s+=uParla*vec3(.12,.42,.85)*(.35+.65*pow(1.-max(dot(n,V),0.),2.));
      s+=ex;float f=u*uSisK;f=1.-exp(-f*f);vec3 fc=mix(uSis,gokR(vec3(-V.x,.02,-V.z)),alaca())+uIsik*.22*pow(max(dot(-V,uGunes),0.),7.);s=mix(s,fc,f*(1.-ic*.5));al=max(al,f);
      gl_FragColor=vec4(bitir(s),m==2.?al:isi(s));}`;
  const V1 = `attribute vec3 aP;attribute vec4 aN,aR;uniform mat4 uVP,uGM;uniform float uZaman;varying vec3 vP,vN,vL;varying vec4 vR;varying float vU;uniform vec2 uKay;
    #ifdef IKI
    varying vec3 vG;
    #endif
    void main(){vP=aP;vL=aP;vN=aN.xyz;vR=aR;vU=aN.w;
    #ifdef YAPRAK
    float mm=floor(aR.a*255.+.5);if(mm>20.5&&mm<22.5){float k=floor(aN.w*127.+.5);vec2 q=vec2(k>1.5&&k<3.5?1.:0.,k>2.5?1.:0.);vL=vec3((q.x*.98+.01+(mm-21.))*.5,q.y*.98+.01,0.);float s=mm>21.5?q.y*1.6:1.;vP.x+=sin(uZaman*1.7+aP.x*.6+aP.z*.4)*.045*s;vP.z+=cos(uZaman*1.4+aP.z*.7)*.035*s;vU=0.;}
    #endif
    if(aN.w>0.&&floor(aR.a*255.+.5)==15.){float s=aN.w*127.;vP.x+=sin(uZaman*1.5+aP.x*.35+aP.z*.2)*.07*s;vP.z+=cos(uZaman*1.2+aP.z*.4)*.05*s;}
    #ifdef IKI
    vG=(uGM*vec4(vP+vN*.09,1.)).xyz*.5+.5;
    #endif
    gl_Position=uVP*vec4(vP,1.);}`.replace('vP=aP;', 'vP=aP;vP.xz+=uKay;');
  const UZUV = `uniform vec4 uK,uQ;uniform vec3 uS,uPv;uniform vec2 uYur;uniform float uYat,uRag,uEl;uniform vec4 uRq[9],uRp[9];vec3 dq(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
    void yat(inout vec3 p,inout vec3 n){if(uQ.w<.99999){p=dq(uQ,p-uPv)+uPv;n=dq(uQ,n);}if(uYat>.01){float a=uYat*1.5708,s=sin(a),c=cos(a);p=vec3(p.x,p.y*c-p.z*s+.15*uYat,p.y*s+p.z*c-.9*uYat);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);}}
    void don2(inout vec3 p,inout vec3 n,float y,float a){float s=sin(a),c=cos(a),q=p.y-y;p.yz=vec2(y+q*c-p.z*s,q*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
    void uzuv1(float u,inout vec3 p,inout vec3 n){float kol=(u<2.5||(u>4.5&&u<6.5))?1.:0.,sag=mod(u-1.,2.),y=(kol>.5)==(sag<.5)?1.:-1.,g=abs(uYur.y),sel=(uYur.y<0.&&kol>.5&&sag>.5)?1.:0.;if(uYur.y<0.)g=0.;if(uEl>.5&&kol>.5&&sag>.5){if(u>4.5)don2(p,n,1.1,1.35);don2(p,n,1.36,.35);return;}
      if(u>4.5){if(kol>.5)don2(p,n,1.1,sel>.5?(uYur.y<-1.5?(1.-uYur.x)*2.1:.35+.4*sin(uYur.x*3.)):.16+g*(.9+.35*sin(uYur.x)*y));else don2(p,n,.47,-g*1.5*max(0.,cos(uYur.x)*y)-.03);}
      if(kol>.5)don2(p,n,1.36,sel>.5?(uYur.y<-1.5?.35+uYur.x*1.25:2.5):sin(uYur.x)*g*y*.9);else don2(p,n,.86,sin(uYur.x)*g*y);}
    void uzuv(float u,inout vec3 p,inout vec3 n){if(uRag>.5){int j=int(u);p=dq(uRq[j],p)+uRp[j].xyz;n=dq(uRq[j],n);return;}float g0=max(uYur.y,0.),h0=p.y,tw=(u>.5&&(u<2.5||(u>4.5&&u<6.5)))?1.:smoothstep(.88,1.3,h0)*(1.-.8*smoothstep(1.42,1.54,h0));if(u>.5)uzuv1(u,p,n);if(g0>0.){float a=-sin(uYur.x)*.20*g0*tw,s=sin(a),c=cos(a);p.xz=vec2(p.x*c-p.z*s,p.x*s+p.z*c);n.xz=vec2(n.x*c-n.z*s,n.x*s+n.z*c);float e=smoothstep(.55,1.,g0)*.13*step(.86,h0+step(.5,tw));don2(p,n,.86,-e*max(tw,smoothstep(.86,1.,h0)));}}
    void uzuvK(float k,inout vec3 p,inout vec3 n){float b=floor(k*.1+.001),u=k-b*10.;if(b<.5){uzuv(u,p,n);return;}vec3 q=p,m=n;uzuv(u,p,n);uzuv(u>4.5?u-4.:0.,q,m);b/=11.;p=mix(p,q,b);n=mix(n,m,b);}
    vec3 dunyaya(vec3 p){float s=sin(uK.w),c=cos(uK.w);return vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);}`;
  const V2 = `attribute vec3 aP;attribute vec4 aN,aR;uniform mat4 uVP,uGM;uniform float uZaman;uniform vec3 uB[5];varying vec3 vP,vN,vL;varying vec4 vR;varying float vU;` + UZUV + `
    #ifdef IKI
    varying vec3 vG;
    #endif
    void main(){vec3 p=aP,n=aN.xyz;float m=floor(aR.a*255.+.5);vR=aR;vL=aP*1.6;vU=-.25;if(uYur.y==0.&&uYat<.5&&uRag<.5&&aN.w>0.){float k=floor(aN.w*127.+.5),b=floor(k*.1+.001);k-=b*10.;if(k<2.5||(k>4.5&&k<6.5))don2(p,n,1.36,.05*(k>4.5?1.:1.-b/11.)*sin(uZaman*1.1+uK.x*3.+mod(k-1.,4.)));}uzuvK(floor(aN.w*127.+.5),p,n);
      if(m>9.5&&(m<14.5||m>19.5)){int i=m>24.5?2:m>19.5?0:int(m-10.+.5);vec3 b=i==0?uB[0]:i==1?uB[1]:i==2?uB[2]:i==3?uB[3]:uB[4];if(m<14.5||m>24.5)b=mix(vec3(dot(b,vec3(.3,.58,.12))),b,i==2?.80:.86);vR=vec4(b*aR.rgb,m>19.5&&m<24.5?17./255.:0.);if(i==2)vU=m>25.5?-1.3:m>24.5?-1.15:-1.;if(i==3)vU=-2.;}
      p*=uS;if(uYur.y>0.)p.y+=abs(cos(uYur.x))*.03*min(1.,abs(uYur.y));yat(p,n);vP=dunyaya(p)+uK.xyz;vN=dunyaya(uYat>.01?n:n/uS);
      #ifdef IKI
      vG=(uGM*vec4(vP+normalize(vN)*.06,1.)).xyz*.5+.5;
      #endif
      gl_Position=uVP*vec4(vP,1.);}`;
  const VY = `attribute vec3 aP;attribute vec4 aN;uniform mat4 uVP;uniform vec3 uGunes;` + UZUV + `void main(){vec3 p=aP,n=aN.xyz;uzuvK(floor(aN.w*127.+.5),p,n);p*=uS;yat(p,n);p=dunyaya(p);p.xz-=uGunes.xz/max(uGunes.y,.3)*p.y;p.y=.035;gl_Position=uVP*vec4(p+uK.xyz,1.);}`;
  const FY = `precision mediump float;uniform float uKoyu;void main(){gl_FragColor=vec4(0.,.01,.04,uKoyu);}`;
  const VG = `attribute vec3 aP;uniform mat4 uGM;uniform vec2 uKay;void main(){gl_Position=uGM*vec4(aP.x+uKay.x,aP.y,aP.z+uKay.y,1.);}`, FG = `precision mediump float;void main(){gl_FragColor=vec4(1.);}`;
  const VG2 = `attribute vec3 aP;attribute vec4 aN,aR;uniform mat4 uGM;uniform vec2 uKay;varying vec3 vT;void main(){float m=floor(aR.a*255.+.5),k=floor(aN.w*127.+.5);vT=vec3(((k>1.5&&k<3.5?.99:.01)+(m-21.))*.5,k>2.5?.99:.01,m>20.5&&m<22.5?1.:0.);gl_Position=uGM*vec4(aP.x+uKay.x,aP.y,aP.z+uKay.y,1.);}`, FG2 = `precision mediump float;uniform sampler2D uYap;varying vec3 vT;void main(){if(vT.z>.5&&texture2D(uYap,vT.xy).a<.4)discard;gl_FragColor=vec4(1.);}`;
  // ---------- son işlem: parlama, köşe gölgesi, güneş ışınları, renk ----------
  const VS = `attribute vec2 aP;varying vec2 vT;void main(){vT=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}`, OS = 'precision highp float;varying vec2 vT;';
  const FKUC = OS + `uniform sampler2D uR;uniform vec2 uP;uniform float uIlk;vec3 al(vec2 o){vec4 c=texture2D(uR,vT+o*uP);return uIlk>.5?c.rgb*c.a*3.:c.rgb;}void main(){gl_FragColor=vec4((al(vec2(-1.,-1.))+al(vec2(1.,-1.))+al(vec2(-1.,1.))+al(vec2(1.,1.)))*.25,1.);}`;
  const FBUL = OS + `uniform sampler2D uR;uniform vec2 uP;void main(){vec3 c=texture2D(uR,vT).rgb*.227;c+=(texture2D(uR,vT+uP*1.385).rgb+texture2D(uR,vT-uP*1.385).rgb)*.316;c+=(texture2D(uR,vT+uP*3.231).rgb+texture2D(uR,vT-uP*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`;
  const FAO = OS + `uniform highp sampler2D uD;uniform vec2 uP,uAci;float z(vec2 t){return 312.12/(1300.12-(2.*texture2D(uD,t).r-1.)*1299.88);}vec3 yer(vec2 t){float q=z(t);return vec3((t*2.-1.)*uAci*q,q);}
    vec2 ks(vec2 t){return (floor(t/uP+.25)+.5)*uP;}
    void main(){vec2 t0=ks(vT);vec3 p=yer(t0);if(p.z>70.){gl_FragColor=vec4(1.);return;}vec2 e=uP;vec3 a=yer(t0+vec2(e.x,0.))-p,b=p-yer(t0-vec2(e.x,0.)),c=yer(t0+vec2(0.,e.y))-p,d=p-yer(t0-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));if(n.z>0.)n=-n;
      float R=.75,s=0.,h=(mod(floor(gl_FragCoord.x),4.)+4.*mod(floor(gl_FragCoord.y)*3.+floor(gl_FragCoord.x),4.))/16.*6.283;vec2 k=min(R/(p.z*uAci*2.),vec2(.16));for(int i=0;i<9;i++){float f=(float(i)+.6)/9.,w=h+float(i)*2.4;vec2 T=ks(t0+vec2(cos(w),sin(w))*k*f);if(T.x<.002||T.y<.002||T.x>.998||T.y>.998)continue;vec3 v=yer(T)-p;float l=dot(v,v);s+=max(dot(v,n)-.004*p.z-.034,0.)/(l+.02)*step(l,R*R*2.);}
      gl_FragColor=vec4(mix(clamp(1.-s*.20,.25,1.),1.,smoothstep(40.,70.,p.z)));}`;
  // Sinema ayarı: ışığın yüzeylerden sekmesi, güneşe doğru temas gölgesi ve ekran yansıması (derinlikten hesaplanır)
  const DRN = `uniform highp sampler2D uD;uniform vec2 uP,uAci;float z(vec2 t){return 312.12/(1300.12-(2.*texture2D(uD,t).r-1.)*1299.88);}vec3 yer(vec2 t){float q=z(t);return vec3((t*2.-1.)*uAci*q,q);}vec2 ks(vec2 t){return (floor(t/uP+.25)+.5)*uP;}
    vec3 nrm(vec2 t0,vec3 p){vec2 e=uP;vec3 a=yer(t0+vec2(e.x,0.))-p,b=p-yer(t0-vec2(e.x,0.)),c=yer(t0+vec2(0.,e.y))-p,d=p-yer(t0-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));return n.z>0.?-n:n;}
    float gur(vec2 f){return fract(52.98*fract(dot(f,vec2(.0671,.00584))));}`;
  const FGI = OS + `uniform sampler2D uR;uniform vec3 uGv;uniform float uGn;` + DRN + `
    void main(){vec2 t0=ks(vT);vec3 p=yer(t0);if(p.z>90.){gl_FragColor=vec4(0.,0.,0.,1.);return;}vec3 n=nrm(t0,p);float h=(mod(floor(gl_FragCoord.x),4.)+4.*mod(floor(gl_FragCoord.y)*3.+floor(gl_FragCoord.x),4.))/16.;
      vec3 g=vec3(0.);float s=0.,R=3.2;vec2 k=min(R/(p.z*uAci*2.),vec2(.3));
      for(int i=0;i<18;i++){float f=(float(i)+h)/18.;f*=f;float w=h*6.283+float(i)*2.4;vec2 T=t0+vec2(cos(w),sin(w))*(k*f+uP*1.5);if(T.x<.002||T.y<.002||T.x>.998||T.y>.998)continue;T=ks(T);vec3 v=yer(T)-p;float l=dot(v,v),d=max(dot(v,n)-.004*p.z-.03,0.);
        s+=d/(l+.02)*step(l,1.1);vec3 c=texture2D(uR,T).rgb;g+=c*c*d/sqrt(l+.001)/(1.+l*.55)*step(l,R*R*2.);}
      float a=clamp(1.-s*.13,.22,1.);
      if(uGn>.0&&dot(n,uGv)>.05){vec3 q=p+n*(.02+.004*p.z);float b=min(.9,.25+p.z*.03),go=0.;for(int i=0;i<12;i++){vec3 r=q+uGv*b*(float(i)+h+.15)/12.;if(r.z<.2)break;vec2 T=r.xy/(uAci*r.z)*.5+.5;if(T.x<0.||T.y<0.||T.x>1.||T.y>1.)break;float d=r.z-z(T);if(d>.012+.004*r.z&&d<.35){go=1.;break;}}a*=1.-go*uGn*.42*smoothstep(60.,30.,p.z);}
      float so=smoothstep(60.,90.,p.z);gl_FragColor=vec4(sqrt(clamp(g/18.*2.4,0.,1.))*(1.-so),mix(a,1.,so));}`;
  const FYAN = OS + `uniform sampler2D uR;uniform vec3 uSag,uUst,uOn;uniform float uGy,uIsl,uSuy;` + DRN + `
    void main(){vec2 t0=ks(vT);vec3 p=yer(t0);gl_FragColor=vec4(0.);if(p.z>220.)return;vec3 n=nrm(t0,p),N=uSag*n.x+uUst*n.y+uOn*n.z;float Y=uGy+dot(vec3(uSag.y,uUst.y,uOn.y),p);if(N.y<.9)return;
      bool su=abs(Y-uSuy)<.35;vec3 c=texture2D(uR,t0).rgb;float ot=1.-smoothstep(.015,.09,c.g-max(c.r,c.b*.98)),k=su?.75:(.16+.62*uIsl)*mix(.12,1.,ot)*smoothstep(.955,.995,N.y);if(k<.01)return;
      vec3 u=vec3(uSag.y,uUst.y,uOn.y),V=normalize(p),m=normalize(mix(n,u,.92));if(su)m=normalize(u+vec3(sin(p.x*1.7+p.z*2.3),0.,cos(p.z*1.3-p.x*2.1))*.012);float fr=.06+.94*pow(1.-max(-dot(V,m),0.),su?3.:4.);vec3 r=reflect(V,m);if(r.z<-.55)return;
      float ad=.18+p.z*.012,y=ad*(.3+gur(gl_FragCoord.xy)),on=0.;vec2 T;float bul=0.;
      for(int i=0;i<34;i++){vec3 q=p+m*(.03+.003*p.z)+r*y;if(q.z<.15)return;T=q.xy/(uAci*q.z)*.5+.5;if(T.x<0.||T.y<0.||T.x>1.||T.y>1.)return;float d=q.z-z(T);if(d>0.&&d<ad*1.8+.3){bul=1.;break;}on=y;y+=ad;ad*=1.115;}
      if(bul<.5)return;float a=on,b=y;for(int i=0;i<5;i++){float o=(a+b)*.5;vec3 q=p+m*(.03+.003*p.z)+r*o;T=q.xy/(uAci*q.z)*.5+.5;if(q.z-z(T)>0.)b=o;else a=o;}
      vec2 e=smoothstep(vec2(0.),vec2(.09),T)*smoothstep(vec2(0.),vec2(.09),1.-T);vec3 h=texture2D(uR,T).rgb;gl_FragColor=vec4(h,clamp(k*fr*e.x*e.y*smoothstep(-.55,-.15,r.z)*smoothstep(220.,120.,p.z),0.,.92));}`;
  const FPUS = OS + `uniform sampler2D uR;` + DRN + `void main(){float q=z(vT),w=0.;vec4 s=vec4(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 t=vT+(vec2(float(i),float(j))-1.5)*uP;float a=1./(.02+abs(z(t)-q)/q*8.);s+=texture2D(uR,t)*a;w+=a;}gl_FragColor=s/w;}`;
  const FISN = OS + `uniform sampler2D uR;uniform vec2 uGun;uniform float uGuc;void main(){vec2 d=(uGun-vT)/14.*.8,t=vT+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 c=vec3(0.);float g=1.;for(int i=0;i<14;i++){c+=texture2D(uR,t).rgb*g;g*=.92;t+=d;}gl_FragColor=vec4(c*uGuc/14.,1.);}`;
  const FSON = OS + `uniform sampler2D uR,uB,uB2,uA,uI;uniform vec2 uP;uniform float uAo,uIsn,uGeceS;
    #ifdef SINEMA
    uniform sampler2D uY;uniform highp sampler2D uD;float zz(vec2 t){return 312.12/(1300.12-(2.*texture2D(uD,t).r-1.)*1299.88);}
    #endif
    void main(){vec3 c=texture2D(uR,vT).rgb,q=(texture2D(uR,vT+vec2(uP.x,0.)).rgb+texture2D(uR,vT-vec2(uP.x,0.)).rgb+texture2D(uR,vT+vec2(0.,uP.y)).rgb+texture2D(uR,vT-vec2(0.,uP.y)).rgb)*.25;c=clamp(c+(c-q)*.32,0.,1.);
      #ifdef SINEMA
      {vec2 S=vec2(textureSize(uA,0)),f=vT*S-.5,b=floor(f),e=fract(f);float q0=zz(vT),w=0.;vec4 g=vec4(0.),y=g;for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec2 o=vec2(float(i),float(j)),t=(b+o+.5)/S;float k=((i==0?1.-e.x:e.x)*(j==0?1.-e.y:e.y)+.01)/(.01+abs(zz(t)-q0)/q0*6.);g+=texture2D(uA,t)*k;y+=texture2D(uY,t)*k;w+=k;}g/=w;y/=w;
        vec3 L=c*c;L=mix(L,y.rgb*y.rgb,y.a);float a=mix(g.a,1.,y.a*.8);L*=mix(vec3(1.),vec3(a,a*.99+.005,a*.96+.03),1.-.3*dot(L,vec3(.33)));L+=g.rgb*g.rgb*(.2+c*c*1.6)*1.25;c=sqrt(L);}
      #else
      if(uAo>.5){vec2 S=vec2(textureSize(uA,0)),e=1./S,q2=floor(vT*S+.5)/S;float a=(texture2D(uA,q2+e*vec2(-1.,-1.)).r+texture2D(uA,q2+e*vec2(1.,-1.)).r+texture2D(uA,q2+e*vec2(-1.,1.)).r+texture2D(uA,q2+e).r)*.25;c*=mix(vec3(1.),vec3(a,a*.985+.01,a*.95+.04),.9-.35*dot(c,vec3(.33)));}
      #endif
      vec3 b=texture2D(uB,vT).rgb*.55+texture2D(uB2,vT).rgb*.75;if(uIsn>.5)b+=texture2D(uI,vT).rgb;b=b/(1.+b*.35);c=1.-(1.-c)*(1.-clamp(b,0.,1.));
      float l=dot(c,vec3(.3,.58,.12));c=mix(c,c*c*(3.-2.*c),.22);c=mix(vec3(l),c,1.10);c+=mix(vec3(-.006,.001,.014),vec3(.014,.005,-.012),smoothstep(.1,.8,l))*(1.-uGeceS*.6);vec2 v=vT-.5;c*=1.-dot(v,v)*.42;c+=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)/200.;gl_FragColor=vec4(c,1.);}`;
  const V3 = `attribute vec2 aP;varying vec2 vQ;void main(){vQ=aP;gl_Position=vec4(aP,.99999,1.);}`;
  const F3 = ORTAK + `varying vec2 vQ;uniform vec3 uSag,uUst,uOn;uniform vec2 uAci;uniform float uYarik;
    void main(){vec3 d=normalize(uOn+uSag*vQ.x*uAci.x+uUst*vQ.y*uAci.y);vec3 c=gokR(d);float g=max(dot(d,uGunes),0.);
      if(uGece<.7)c+=uIsik*(pow(g,1400.)*9.+pow(g,60.)*.18+pow(g,7.)*.13);else c+=vec3(.9,1.,1.2)*(smoothstep(.9990,.9994,g)*1.6+pow(g,220.)*.12);
      
      #ifdef YZ
      float b=0.;if(d.y>.012){vec2 q=d.xz/(d.y+.16);float ruz=uZaman*.0009,al=alaca();
        float ty=texture(uYz,vec3(q*vec2(.10,.16)+ruz*.6,8.)).g,ty2=texture(uYz,vec3(q.yx*.31-ruz,8.)).g;float si=smoothstep(.50,.92,ty*.6+ty2*.45)*smoothstep(.05,.35,d.y)*.32;vec3 sk=mix(uOrt*1.25+uIsik*.30,mix(vec3(1.35,.42,.34),vec3(1.7,.95,.42),pow(g,3.)),al);c=mix(c,sk*(1.-uGece*.93),si);
        float T=1.;vec3 I=vec3(0.);float ort=texture(uYz,vec3(q*.021+ruz*.4,8.)).a;
        
        #ifdef YUMUSAK
        const int ADM=7;const float AO=.52;
        #else
        const int ADM=4;const float AO=.72;
        #endif
        for(int k=0;k<ADM;k++){float h=float(k)/float(ADM-1);vec2 p=d.xz/(d.y+.16)*(1.+h*.085)*.105+ruz;vec4 a=texture(uYz,vec3(p,8.));float e=texture(uYz,vec3(p.yx*2.9+.3,8.)).b;float ro=a.r*.90+e*.12-(.565-(ort-.5)*.36)-abs(h-.30)*.17;ro=clamp(ro*7.,0.,1.);if(ro>.01){float a2=texture(uYz,vec3(p+uGunes.xz*.022,8.)).r;float is=clamp(.52+(a.r-a2)*3.2+h*.75,.08,1.5);vec3 r=uOrt*(.62+.55*h)+uIsik*is*.44+uIsik*pow(g,9.)*(1.-ro)*.9;r=mix(r,mix(vec3(.34,.17,.33),mix(vec3(1.15,.42,.34),vec3(1.9,1.02,.42),pow(g,2.)),clamp(is*.9,0.,1.)),al*.9);r=mix(r,vec3(.016,.021,.040)*(.5+is)+vec3(.06,.022,.05)*(1.-h)*smoothstep(.45,.05,d.y),uGece);float o=ro*AO;I+=T*o*r;T*=1.-o;}}
        float u2=smoothstep(.012,.15,d.y);b=(1.-T)*u2;c=mix(c,I/max(1.-T,.001),b*.96);
      #else
      if(d.y>.015){vec2 q=d.xz/(d.y+.09);vec2 k=q*.043+uZaman*.00035;float a=texture2D(uDok,k).a*.62+texture2D(uDok,k*2.7+.3).a*.38;float b=smoothstep(.50,.72,a)*smoothstep(.015,.2,d.y);float a2=texture2D(uDok,k+uGunes.xz*.012).a*.62+texture2D(uDok,k*2.7+.3+uGunes.xz*.03).a*.38;float is=clamp(.75+(a-a2)*5.,.35,1.35);vec3 bul=mix(uOrt*1.15+uIsik*.42*is,vec3(.018,.024,.045)*(.6+is),smoothstep(.6,1.,uGece));bul+=uIsik*pow(g,10.)*.35*(1.-b*.5);c=mix(c,mix(bul,uSis,smoothstep(.3,.02,d.y)*.7),b*.88);
        
      #endif
        vec2 y=d.xz/(d.y+.5)*95.,i=floor(y);float z=zar(i);c+=step(.988,z)*smoothstep(.27,.02,length(fract(y)-.5))*uGece*uGece*(1.-b)*(.35+1.3*fract(z*91.))*(.75+.25*sin(uZaman*2.+z*90.));}
      if(uYarik>0.){vec3 k=normalize(vec3(0.,1.,-.55));float e=acos(clamp(dot(d,k),-1.,1.)),a=atan(d.x,d.z),z=uYarik*.62*(.72+.2*sin(a*5.+uZaman*.6)+.12*sin(a*11.-uZaman));float s=smoothstep(z,z*.35,e),kn=smoothstep(.09,.0,abs(e-z*.8));float t=texture2D(uDok,vec2(a*.32,e*1.2-uZaman*.05)).a;c=mix(c,vec3(.05,.006,.14)+vec3(.55,.09,1.1)*t*t*1.6,s);c+=vec3(.75,.35,1.5)*kn*.8;}
      if(uCs>.02){float q=dot(d,vec3(.352,.553,.755)),h=smoothstep(.0,.12,d.y);float b=smoothstep(.022,.016,abs(q-.30)),t=fract(atan(d.x*.906-d.z*.42,d.y*.8-d.z*.58)*46.);c=mix(c,vec3(.10,.16,.26)+vec3(.15,.75,1.1)*step(.35,t)*.8+vec3(.5,.9,1.2)*smoothstep(.004,.0,abs(abs(q-.30)-.018))*1.6,b*h*uCs*.9);c+=vec3(.05,.35,.55)*exp(-abs(q-.30)*26.)*h*uCs;}cg=uCs;
      gl_FragColor=vec4(bitir(c),uGece<.7?clamp(isi(c)*.5+pow(g,240.)*.6+pow(g,24.)*.05,0.,1.):isi(c));}`;
  // Akıcı ayar: zayıf ekran kartları için tek dokulu, yansımasız ve son işlemsiz çizici
  const FHAF = `precision mediump float;uniform highp vec3 uGoz;uniform highp vec4 uSeh;uniform highp float uZaman;uniform vec3 uGunes,uIsik,uOrt,uSis,uTepe;uniform float uGece,uSisK,uDon,uIc,uParla;uniform vec2 uHv;uniform sampler2D uDok;varying highp vec3 vP,vL;varying vec3 vN;varying vec4 vR;varying float vU;
    #ifdef IKI
    varying highp vec3 vG;uniform mediump sampler2DShadow uGol;uniform vec2 uGolV;
    #endif
    #ifdef YAPRAK
    uniform sampler2D uYap;
    #endif
    #ifdef YUZ
    uniform sampler2D uYuz;
    void yuzBoya(inout vec3 c,highp vec3 l){if(vU<-1.5){float t=texture2D(uDok,vec2(l.x*3.1+l.z*2.6,l.y*.22)).r;c*=.72+.56*t;return;}if(vU>-1.08)return;bool k=vU<-1.22;highp vec2 q=(l.xy/1.6-vec2(k?-.014:-.005,1.58))*5.;if(abs(q.x)>.5||abs(q.y)>.5)return;vec4 y=texture2D(uYuz,vec2(.25-q.x*.5+(k?.5:0.),q.y+.5));c=sqrt(c)*(1.-y.a)+y.rgb;c*=c;}
    #endif
    highp float zar(highp vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    #ifdef YZ
    precision mediump sampler2DArray;uniform sampler2DArray uYz;
    #endif
    float alaca(){return smoothstep(1.9,3.6,uIsik.r/max(uIsik.b,.01))*(1.-uGece);}
    vec3 gokR(vec3 d){float h=clamp(d.y,0.,1.);vec3 c=mix(uSis,uTepe,1.-exp(-h*3.6));float a=alaca();if(a>.01){float g=dot(normalize(d.xz+.001),normalize(uGunes.xz+.001))*.5+.5;vec3 e=mix(vec3(.60,.27,.40),vec3(1.25,.52,.16),g*g);e=mix(e,mix(vec3(.36,.18,.42),vec3(.95,.27,.27),g),smoothstep(.02,.22,h));e=mix(e,vec3(.24,.15,.42),smoothstep(.16,.48,h));e=mix(e,vec3(.05,.075,.26),smoothstep(.40,.95,h));c=mix(c,e,a*.92);}return c;}
    vec3 neonR(float z){return z<.3?vec3(1.,.10,.52):z<.55?vec3(.06,.72,1.):z<.75?vec3(1.,.42,.08):vec3(.55,.16,1.);}
    #define FN 1
    uniform highp float uFarY;uniform highp vec4 uFar[FN];uniform int uFn;
    vec3 farI(highp vec3 p,float ny){float t=0.;for(int i=0;i<FN;i++){if(i>=uFn)break;highp vec2 q=p.xz-uFar[i].xy;float a=dot(q,uFar[i].zw);if(a<0.||a>60.)continue;float b=abs(dot(q,vec2(-uFar[i].w,uFar[i].z)));t+=smoothstep(0.,2.5,a)*exp(-a*.040)*smoothstep(.34*a+1.35,.06*a+.35,b)*smoothstep(3.4,.5,p.y-uFarY);}return vec3(17.,15.2,11.6)*t*mix(.8,.62,ny);}
    uniform highp vec4 uCg;uniform float uCe,uCs;float cg=0.;vec3 ex=vec3(0.);vec3 cagR(vec3 s){float g=dot(s,vec3(.3,.58,.12));if(cg<0.)return mix(s,vec3(g*1.10+.022,g*.90+.012,g*.64),-cg*.72);return mix(s,s*vec3(.86,1.,1.18)+vec3(.012,0.,.035),cg*.85);}float zcg(highp vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void cagla(highp vec3 p,vec3 n,vec4 r,inout float m,inout vec3 c){highp float d=distance(p.xz,uCg.xy);cg=d<uCg.z?uCg.w:uCe;if(uCg.z<900.){float w=exp(-abs(d-uCg.z)*.22),k=step(.93,fract(p.y*.5))+step(.93,fract((p.x+p.z)*.25));ex=(uCg.w<-.5?vec3(1.6,.85,.25):vec3(.25,1.1,1.7))*w*(.9+k*1.4);}if(cg<-.5){if(m==18.){m=19.;c=mix(c,vec3(.36,.22,.13),.62);}else if(m==27.){m=1.;c=vec3(.22,.13,.08);}else if(m==25.||m==26.){m=10.;c=vec3(.10,.065,.04);}else if(m==4.){m=6.;c*=1.5;}}else if(cg>.5){highp vec2 q=p.xz-uCg.xy;float g=.45+1.5*uGece;if(m==1.||m==19.){m=18.;c=mix(c,vec3(.16,.20,.30),.7);}if(m==18.&&abs(n.y)<.5){float z=zcg(floor(r.rg*255.+.5)),f=abs(fract((p.y-.4)/9.6)-.5)*9.6;ex+=(z<.4?vec3(.05,.75,1.):z<.7?vec3(1.,.12,.62):vec3(.45,.25,1.))*smoothstep(.20,.05,f)*g*1.5;}else if(m==4.&&n.y>.6){highp vec2 s=p.xz-uSeh.xy;if(max(abs(s.x),abs(s.y))<uSeh.z+4.){highp vec2 k=mod(s+uSeh.z,60.);vec2 a=abs(k-30.);float x=smoothstep(.22,.04,abs(a.x-24.5))*step(a.y,24.6),y=smoothstep(.22,.04,abs(a.y-24.5))*step(a.x,24.6);ex+=vec3(.05,.85,1.)*(x*(.55+.45*sin(k.y*.42-uZaman*7.))+y*(.55+.45*sin(k.x*.42-uZaman*7.)))*g*1.6;c*=.6;}}}}
    void main(){vec3 n=vN,c=vR.rgb*vR.rgb,ek=vec3(0.);highp vec3 gz=uGoz-vP;float u=length(gz),m=floor(vR.a*255.+.5),al=1.,y=0.,par=0.;vec3 V=gz/u;cagla(vP,n,vR,m,c);
      #ifdef YAPRAK
      if(m>20.5&&m<22.5){vec4 t=texture2D(uYap,vL.xy);if(t.a<.4)discard;c=mix(vec3(dot(c,vec3(.3,.58,.12))),c,.72)*vec3(1.06,.90,.86);c*=t.rgb*1.15;y=1.;}else
      #endif
      {highp vec2 uv=abs(n.y)>.6?vL.xz:abs(n.x)>.6?vL.zy:vL.xy;
      #if defined(YZ)&&!defined(YUZ)
      if(m==8.)uv=vec2(abs(n.x)>.5?vL.z:vL.x,vL.y*2.);float kt=m==4.?0.:m==6.?1.:m==7.||m==19.?3.:m==5.||m==15.?4.:m==24.?5.:m==8.?6.:2.,ol=m==4.?.2:m==6.?.27778:m==5.?(vU>.5?.4:.3333):m==24.||kt==2.?.3333:.5;if(m==5.&&vU<.5&&vL.y<.1)kt=5.;vec4 t=texture(uYz,vec3(uv*ol,kt)),d=vec4(t.g);t.rgb*=2.;
      #else
      vec4 d=texture2D(uDok,uv*(m==24.?.6:.23));
      #endif
      
      if(m==1.||m>17.5&&m<19.5){
      #if defined(YZ)&&!defined(YUZ)
      c*=t.rgb;
      #else
      c*=m==19.?.5+.72*d.b:.84+.3*d.r;
      #endif
      if(abs(n.y)<.5){highp vec2 g=vec2(uv.x/(m==18.?1.7:3.),(vP.y-.4)/3.2);vec2 f=fract(g),e=m==18.?vec2(.46,.41):vec2(.29,.27),o=vec2(.5,.56);vec2 q=abs(f-o)-e;float k=max(q.x,q.y),w=step(k,0.);c=mix(c,vec3(.72,.70,.66)*(m==18.?.5:1.),step(k,.045)*step(u,120.));
        if(w>.5){highp vec2 b=floor(g);float z=zar(b+floor(vR.rg*255.+.5)+abs(n.x)*7.),zo=m==18.?zar(vec2(floor(b.x/3.),b.y)+floor(vR.rg*255.+.5)+abs(n.x)*3.):z,yy=(f.y-o.y)/e.y;vec3 R=reflect(-V,n);R.y=abs(R.y);float fr=pow(1.-max(dot(n,V),0.),3.);vec3 ya=gokR(R);
        #ifdef ZEN
        ya*=.72+.5*texture2D(uDok,R.xz/(R.y+.35)*.16+z*.02).a;
        #endif
        vec3 ic=mix(vec3(.13,.11,.09),vec3(.55,.51,.44),step(.7,z)*step(fract(z*7.)*1.5-.7,yy))*(.6+.5*z)*(uOrt+uIsik*max(uGunes.y,0.)*.12);vec3 cam=mix(ic,ya,m==18.?.52+.45*fr:.26+.6*fr);cam+=uIsik*pow(max(dot(R,uGunes),0.),90.)*1.5;cam*=1.-.4*smoothstep(.55,1.,yy);
        float pe=(1.-smoothstep(.0,.10,min(e.x-abs(f.x-.5),1.)))*step(.45,zo)*(m==18.?0.:1.);cam+=uGece*step(.54,zo)*mix(vec3(1.5,.92,.46),vec3(1.15,1.12,.98),step(.76,fract(zo*13.)))*(.28+.72*fract(zo*29.))*(.62+.38*yy)*(1.-.45*pe);c=vec3(0.);ek=cam;}}}
      
      #if defined(YZ)&&!defined(YUZ)
      else if(m==4.){float l=texture2D(uDok,uv*.017).a;c*=t.rgb*(.44+.42*l);par=mix(.06,.40,uGece);}
      else if(m==6.){c=min(mix(vec3(dot(c,vec3(.3,.58,.12))),c,.55),vec3(.46));c*=t.rgb*(.44+.36*texture2D(uDok,uv*.013).a);par=mix(.03,.18,uGece);if(uGece>.02){highp vec2 b=floor(vP.xz/14.);float z=zar(b);vec2 q=(fract(vP.xz/14.)-.5)*14.;ek=c*neonR(fract(z*7.))*uGece*step(.5,fract(z*31.))*2.6*exp(-dot(q,q)*.075)*step(max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y)),uSeh.z+3.);}}
      else if(m==7.||m==0.)c*=t.rgb;
      else if(m==8.)c*=t.rgb*1.05;
      else if(m==24.)c*=t.rgb*(.62+.6*texture2D(uDok,uv*.05).a);
      else if(m==5.){float e=texture2D(uDok,uv*.027).a;c*=t.rgb*(.52+.6*e)*(kt<4.5?vec3(.80,.74,.70):vec3(.95));if(vU>.01)c=mix(c,vec3(.150,.098,.058)*(.5+t.g*.5),.92*max(smoothstep(.60,.70,texture2D(uDok,uv*.0113+.6).a),smoothstep(.93,.80,n.y)));}
      else if(m==27.){float z=zar(floor(vec2(uv.x/4.6,3.))),q=zar(floor(vec2(uv.x*3.6,vP.y*1.9)));vec3 R=reflect(-V,n);R.y=abs(R.y);float fr=.12+.8*pow(1.-max(dot(n,V),0.),4.);ek=mix(vec3(.50,.42,.32),neonR(fract(q*5.))*.35+.2,step(.45,q)*step(.25,fract(vP.y*1.9)))*(uOrt*.5+.08+uGece*vec3(1.15,.95,.7));ek=mix(ek,gokR(R)*.8,fr);c=vec3(0.);}
      else if(m==26.){ek=c*mix(.22,3.,uGece);c*=.4;}
      else if(m==25.){vec2 q=vR.rg;float z=mod(floor(vR.b*4.+.1)+floor(uZaman/9.),4.);vec3 r=texture(uYz,vec3(q.x,(z+clamp(q.y,.01,.99))*.25,9.)).rgb;ek=r*r*mix(1.2,1.6,uGece);c=vec3(.02);}
      else if(m==2.){highp vec2 q=vP.xz;float T=uZaman;vec4 A=texture(uYz,vec3(q*.025+T*vec2(.006,.0045),7.)),B=texture(uYz,vec3(q*.0775-T*vec2(.009,-.006),7.));float yk=smoothstep(500.,20.,u);vec2 e=((A.rg-.5)*.6+(B.rg-.5)*.5*yk)*(.25+.5*yk);n=normalize(vec3(-e.x+.001,1.,-e.y));float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.),de=clamp(vU,0.,1.);vec3 R=reflect(-V,n);R.y=abs(R.y);vec3 su=mix(mix(vec3(.10,.50,.46),vec3(.012,.17,.24),smoothstep(0.,.42,de)),vec3(.006,.060,.125),smoothstep(.35,.95,de))*(uOrt*.9+uIsik*max(uGunes.y,0.)*.42);
        float kop=smoothstep(.13,.0,de-(A.a-.5)*.12-.03*sin(uZaman*.55))*smoothstep(.2,.7,B.b+smoothstep(.05,.0,de)*.6)*step(.0005,de);ek=mix(su,gokR(R),fr)+uIsik*pow(max(dot(R,uGunes),0.),120.)*2.5;ek=mix(ek,vec3(.8)*(uOrt+uIsik*.45),kop);al=mix(mix(.5,.97,smoothstep(0.,.38,de)),1.,max(fr,kop));c=vec3(0.);}
      #endif
      else if(m==2.){
        #ifdef ZEN
        highp vec2 p=vP.xz;vec2 e=texture2D(uDok,p*.021+uZaman*vec2(.008,.005)).ra+texture2D(uDok,p*.057-uZaman*vec2(.011,-.007)).ra-1.;float yk=smoothstep(420.,20.,u);n=normalize(vec3(e.x*.40*yk+.0001,1.,e.y*.40*yk));float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.),de=clamp(vU,0.,1.);vec3 R=reflect(-V,n);R.y=abs(R.y);
        ek=mix(mix(vec3(.07,.34,.36),vec3(.008,.075,.13),smoothstep(0.,.8,de))*(uOrt+uIsik*max(uGunes.y,0.)*.5),gokR(R),fr)+uIsik*pow(max(dot(R,uGunes),0.),200.)*3.;float kop=smoothstep(.09,.0,de-e.y*.10-.02*sin(uZaman*1.2+p.x*.1))*.6*step(.0005,de);ek=mix(ek,vec3(.7)*(uOrt+uIsik*.5),kop);al=mix(mix(.55,.97,smoothstep(0.,.45,de)),1.,max(fr,kop));
        #else
        float t=texture2D(uDok,uv*.03+vec2(uZaman*.008,uZaman*.005)).r;ek=mix(vec3(.02,.17,.23)*(uOrt+uIsik*.5),uSis,.25+.45*t*smoothstep(0.,120.,u)+.12*t);al=.93;
        #endif
        c=vec3(0.);}
      else if(m==3.){ek=c*mix(1.1,2.2,uGece);c*=.3;}
      else if(m==23.){c=vec3(.04);ek=uSis*.32;}
      else if(m==5.){
        #ifdef ZEN
        vec4 e=texture2D(uDok,uv*.027);float ot=clamp(vU*1.01,0.,1.);if(vL.y>.1&&vU==0.&&uSeh.z>0.&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z)ot=1.;vec3 cc=c*vec3(.70,.86,.80)*(.42+.95*d.g)*(.66+.7*e.a);cc=mix(cc,cc*vec3(1.35,1.06,.6),smoothstep(.45,.75,e.g)*.35);c=mix(c*(.74+.3*d.r+.22*e.a),cc,ot);if(vU>.01)c=mix(c,vec3(.135,.088,.052)*(.45+.8*d.r)*(.7+.6*e.a),.92*max(smoothstep(.60,.70,texture2D(uDok,uv*.0113+.6).a+.12*(d.r-.5)),smoothstep(.93,.80,n.y)));
        #else
        c*=vec3(.74,.88,.80)*(.46+.85*d.g);
        #endif
        }
      else if(m==4.){c*=.62+.5*d.r;par=.06;
        #ifdef ZEN
        float l=texture2D(uDok,uv*.017).a,ct=texture2D(uDok,uv*.041+.37).a;c*=(.74+.5*l)*(1.-.28*smoothstep(50.,12.,u)*(1.-smoothstep(.0,.010,abs(ct-.52)))*smoothstep(.52,.66,l));
        #endif
        }
      else if(m==6.){highp vec2 g=abs(fract(uv/1.2)-.5),t=floor(uv/1.2);float z=zar(t),yk=smoothstep(60.,25.,u);c*=(.62+.3*d.r)*vec3(.70,.71,.75)*(1.-.18*z*yk);c=mix(c,c*vec3(1.05,.98,.90),step(.6,fract(z*7.))*yk);c*=1.-.34*smoothstep(.470,.492,max(g.x,g.y))*yk;
        #ifdef ZEN
        c*=.76+.42*texture2D(uDok,uv*.013).a;
        #else
        c*=.96;
        #endif
        par=.03;}
      else if(m==7.)c*=.5+.72*d.b;
      else if(m==8.)c*=.74+.34*step(.18,fract(vL.y*4.8));
      else if(m==15.){c=mix(vec3(dot(c,vec3(.3,.58,.12))),c,.70)*vec3(1.05,.88,.80);c*=.55+.95*d.g;y=1.;}
      else if(m==24.)c*=.45+.8*d.r;
      else if(m==17.||m==20.)par=1.;
      else c*=vU<-.1?1.:.84+.3*d.r;}
      #ifdef YUZ
      if(vU<-.9)yuzBoya(c,vL);
      #endif

      #ifndef YUZ
      if(uHv.x+uHv.y>.01&&m!=2.&&m!=3.&&m!=23.&&u<300.){highp vec2 hq=vP.xz;float us=smoothstep(.35,.85,n.y),hb=texture2D(uDok,hq*.023+.3).a;
        if(uHv.x>.01){float yl=m==4.||m==6.?1.:0.,g=yl*us*smoothstep(.52,.66,hb+uHv.x*.10-.08);c*=1.-uHv.x*(us*(.30+.18*yl)+.08);c*=1.-g*uHv.x*.35;par=max(par,uHv.x*us*yl*(.55+1.1*g));n=normalize(mix(n,vec3(0.,1.,0.),g*uHv.x*.9));}
        if(uHv.y>.01){float yp=m>20.5&&m<22.5?1.:0.,k=yp>.5?uHv.y*.42:us*smoothstep(hb*.62,hb*.62+.30,uHv.y*(m==4.?.62:1.15));c=mix(c,vec3(.60,.65,.73)*(.88+.16*hb),k);par*=1.-k;}}
      #endif
      float L=max(dot(n,uGunes),0.);if(y>.5)L=L*.72+.24;
      #ifdef IKI
      if(uGolV.x>.5){vec2 k=abs(vG.xy-.5);if(max(k.x,k.y)<.49&&vG.z<1.)L*=texture(uGol,vec3(vG.xy,vG.z-.0016));}
      #endif
      float ao=abs(n.y)<.7&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z+6.?mix(.66,1.,smoothstep(-.1,2.4,vP.y)):1.;if(vU<-.5&&vU>-1.5)L=L*.82+.12;
      vec3 s=c*(mix(uOrt*vec3(.60,.50,.40),uOrt,n.y*.5+.5)*.92*ao+uIsik*L+uIc*vec3(1.,.86,.66)*(.74+.22*n.y))+ek+uParla*vec3(.08,.28,.55);
      if(uGece>.02&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z+3.){highp vec2 r=abs(mod(vP.xz-uSeh.xy+uSeh.z,60.)-30.);vec2 a=vec2(min(r.x,abs(r.x-23.4)),abs(r.y-23.4));float h=4.6-vP.y,dd=dot(a,a)+h*h;s+=c*vec3(5.2,3.3,1.55)*uGece*clamp(n.y*.6+.5,.12,1.)*13./(6.+dd*1.5)*clamp(1.-dd/210.,0.,1.);}
      if(uFn>0&&uGece>.25)s+=(c+.012)*uGece*farI(vP,n.y);
      if(par>0.){vec3 R=reflect(-V,n);float fr=par*(.05+.6*pow(1.-max(dot(n,V),0.),4.));s=mix(s,mix(uOrt*.30,gokR(R),smoothstep(-.12,.06,R.y)),fr*(1.-uIc*.6));s+=uIsik*L*par*pow(max(dot(R,uGunes),0.),60.)*1.1;}
      s+=ex;float f=u*uSisK;f=1.-exp(-f*f);s=mix(s,mix(uSis,gokR(vec3(-V.x,.02,-V.z)),alaca()),f);s*=.80;s=s*(2.51*s+.03)/(s*(2.43*s+.59)+.14);s=sqrt(clamp(s,0.,1.));s=mix(s,s*s*(3.-2.*s),.25);s=clamp(mix(vec3(dot(s,vec3(.3,.58,.12))),s,1.13),0.,1.);if(cg!=0.)s=cagR(s);if(uDon>.01)s=mix(s,dot(s,vec3(.3,.58,.12))*vec3(.8,.97,1.14),uDon);gl_FragColor=vec4(s,m==2.?max(al,f):1.);}`;
  // Telefon çizicisi: her malzeme öbeği kendi küçük gölgelendiricisini kullanır. GR 0 zemin, 1 cephe, 2 eşya, 3 su, 4 yaprak
  const FTEL = `precision mediump float;precision mediump sampler2DArray;uniform highp vec3 uGoz;uniform highp vec4 uSeh;uniform highp float uZaman;uniform vec3 uGunes,uIsik,uOrt,uSis,uTepe,uFo;uniform float uGece,uSisK,uDon,uIc,uAl;uniform vec2 uHv;uniform sampler2D uDok;uniform sampler2DArray uYz;varying highp vec3 vP,vL;varying vec3 vN;varying vec4 vR;varying float vU;varying highp vec3 vG;uniform mediump sampler2DShadow uGol;uniform vec2 uGolV;
    #define FN 1
    uniform highp float uFarY;uniform highp vec4 uFar[FN];uniform int uFn;
    vec3 farI(highp vec3 p,float ny){float t=0.;for(int i=0;i<FN;i++){if(i>=uFn)break;highp vec2 q=p.xz-uFar[i].xy;float a=dot(q,uFar[i].zw);if(a<0.||a>60.)continue;float b=abs(dot(q,vec2(-uFar[i].w,uFar[i].z)));t+=smoothstep(0.,2.5,a)*exp(-a*.040)*smoothstep(.34*a+1.35,.06*a+.35,b)*smoothstep(3.4,.5,p.y-uFarY);}return vec3(17.,15.2,11.6)*t*mix(.8,.62,ny);}
    #if GR==4
    uniform sampler2D uYap;
    #endif
    highp float zar(highp vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    vec3 neonR(float z){return z<.3?vec3(1.,.10,.52):z<.55?vec3(.06,.72,1.):z<.75?vec3(1.,.42,.08):vec3(.55,.16,1.);}
    vec3 gokR(vec3 d){float h=clamp(d.y,0.,1.);vec3 c=mix(uSis,uTepe,1.-exp(-h*3.6));if(uAl>.01)c=mix(c,mix(uFo,mix(vec3(.66,.24,.36),vec3(.10,.10,.32),smoothstep(.15,.7,h)),smoothstep(0.,.3,h)),uAl);return c;}
    uniform highp vec4 uCg;uniform float uCe,uCs;float cg=0.;vec3 ex=vec3(0.);vec3 cagR(vec3 s){float g=dot(s,vec3(.3,.58,.12));if(cg<0.)return mix(s,vec3(g*1.10+.022,g*.90+.012,g*.64),-cg*.72);return mix(s,s*vec3(.86,1.,1.18)+vec3(.012,0.,.035),cg*.85);}float zcg(highp vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void cagla(highp vec3 p,vec3 n,vec4 r,inout float m,inout vec3 c){highp float d=distance(p.xz,uCg.xy);cg=d<uCg.z?uCg.w:uCe;if(uCg.z<900.){float w=exp(-abs(d-uCg.z)*.22),k=step(.93,fract(p.y*.5))+step(.93,fract((p.x+p.z)*.25));ex=(uCg.w<-.5?vec3(1.6,.85,.25):vec3(.25,1.1,1.7))*w*(.9+k*1.4);}if(cg<-.5){if(m==18.){m=19.;c=mix(c,vec3(.36,.22,.13),.62);}else if(m==27.){m=1.;c=vec3(.22,.13,.08);}else if(m==25.||m==26.){m=10.;c=vec3(.10,.065,.04);}else if(m==4.){m=6.;c*=1.5;}}else if(cg>.5){highp vec2 q=p.xz-uCg.xy;float g=.45+1.5*uGece;if(m==1.||m==19.){m=18.;c=mix(c,vec3(.16,.20,.30),.7);}if(m==18.&&abs(n.y)<.5){float z=zcg(floor(r.rg*255.+.5)),f=abs(fract((p.y-.4)/9.6)-.5)*9.6;ex+=(z<.4?vec3(.05,.75,1.):z<.7?vec3(1.,.12,.62):vec3(.45,.25,1.))*smoothstep(.20,.05,f)*g*1.5;}else if(m==4.&&n.y>.6){highp vec2 s=p.xz-uSeh.xy;if(max(abs(s.x),abs(s.y))<uSeh.z+4.){highp vec2 k=mod(s+uSeh.z,60.);vec2 a=abs(k-30.);float x=smoothstep(.22,.04,abs(a.x-24.5))*step(a.y,24.6),y=smoothstep(.22,.04,abs(a.y-24.5))*step(a.x,24.6);ex+=vec3(.05,.85,1.)*(x*(.55+.45*sin(k.y*.42-uZaman*7.))+y*(.55+.45*sin(k.x*.42-uZaman*7.)))*g*1.6;c*=.6;}}}}
    void main(){vec3 n=vN,c=vR.rgb*vR.rgb*.86,ek=vec3(0.);highp vec3 gz=uGoz-vP;float u=length(gz),m=floor(vR.a*255.+.5),al=1.,par=0.,y=0.;vec3 V=gz/u;cagla(vP,n,vR,m,c);highp vec2 sq=vP.xz-uSeh.xy;float sh=uSeh.z+4.-max(abs(sq.x),abs(sq.y));
    #if GR==4
      vec4 t=texture2D(uYap,vL.xy);if(t.a<.4)discard;c=mix(vec3(dot(c,vec3(.3,.58,.12))),c,.72)*vec3(1.06,.90,.86)*t.rgb*1.15;y=1.;
    #elif GR==3
      highp vec2 q=vP.xz;float T=uZaman;vec4 A=texture(uYz,vec3(q*.025+T*vec2(.006,.0045),7.)),B=texture(uYz,vec3(q*.0775-T*vec2(.009,-.006),7.));float yk=smoothstep(500.,20.,u);vec2 e=((A.rg-.5)*.6+(B.rg-.5)*.5*yk)*(.25+.5*yk);n=normalize(vec3(-e.x+.001,1.,-e.y));float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.),de=clamp(vU,0.,1.);vec3 R=reflect(-V,n);R.y=abs(R.y);vec3 su=mix(mix(vec3(.10,.50,.46),vec3(.012,.17,.24),smoothstep(0.,.42,de)),vec3(.006,.060,.125),smoothstep(.35,.95,de))*(uOrt*.9+uIsik*max(uGunes.y,0.)*.42);
      float kop=smoothstep(.13,.0,de-(A.a-.5)*.12-.03*sin(uZaman*.55))*smoothstep(.2,.7,B.b+smoothstep(.05,.0,de)*.6)*step(.0005,de);ek=mix(su,gokR(R),fr)+uIsik*pow(max(dot(R,uGunes),0.),120.)*2.5;ek=mix(ek,vec3(.8)*(uOrt+uIsik*.45),kop);al=mix(mix(.5,.97,smoothstep(0.,.38,de)),1.,max(fr,kop));
    #else
      highp vec2 uv=abs(n.y)>.6?vL.xz:abs(n.x)>.6?vL.zy:vL.xy;
    #if GR==0
      vec4 t=texture(uYz,m==4.?vec3(uv*.2,0.):m==6.?vec3(uv*.27778,1.):vec3(uv*(vU>.5?.4:.3333),m==5.&&(vU>.5||vL.y>.1)?4.:5.));float l=texture2D(uDok,uv*(m==5.?.027:.015)).a;t.rgb*=2.;
      if(m==4.){c*=t.rgb*(.42+.40*l);par=mix(.05,.40,uGece);}
      else if(m==6.){c=min(mix(vec3(dot(c,vec3(.3,.58,.12))),c,.55),vec3(.46))*t.rgb*(.42+.36*l);par=.18*uGece;if(uGece>.02&&sh>0.){highp vec2 k=vP.xz/14.,b=floor(k);float z=zar(b);vec2 q=(k-b-.5)*14.;ek=c*neonR(fract(z*7.))*uGece*step(.5,fract(z*31.))*2.6*exp(-dot(q,q)*.075);}}
      else if(m==5.){c*=t.rgb*(.48+.56*l)*(vU>.5||vL.y>.1?vec3(.80,.74,.70):vec3(.95));if(vU>.01)c=mix(c,vec3(.150,.098,.058)*(.5+t.g*.5),.92*smoothstep(.93,.80,n.y));}
      else c*=t.rgb*(.62+.6*l);
    #elif GR==1
      vec4 t=texture(uYz,vec3(uv*(m==19.?.5:.3333),m==19.?3.:2.));
      if(m==27.){float z=zar(floor(vec2(uv.x/4.6,3.))),q=zar(floor(vec2(uv.x*3.6,vP.y*1.9)));vec3 R=reflect(-V,n);R.y=abs(R.y);float fr=.12+.8*pow(1.-max(dot(n,V),0.),4.);ek=mix(vec3(.50,.42,.32),neonR(fract(q*5.))*.35+.2,step(.45,q)*step(.25,fract(vP.y*1.9)))*(uOrt*.5+.08+uGece*vec3(1.15,.95,.7));ek=mix(ek,gokR(R)*.8,fr);c=vec3(0.);}
      else{c*=t.rgb*2.;if(abs(n.y)<.5){highp vec2 g=vec2(uv.x/(m==18.?1.7:3.),(vP.y-.4)/3.2),b=floor(g);vec2 f=g-b,e=m==18.?vec2(.46,.41):vec2(.29,.27),o=vec2(.5,.56),q=abs(f-o)-e;float k=max(q.x,q.y);if(k<.045)c=mix(c,vec3(.66,.64,.60)*(m==18.?.5:1.),step(u,130.));
        if(k<=0.){float z=zar(b+floor(vR.rg*255.+.5)+abs(n.x)*7.),zo=m==18.?zar(vec2(floor(b.x/3.),b.y)+floor(vR.rg*255.+.5)+abs(n.x)*3.):z,yy=(f.y-o.y)/e.y;vec3 R=reflect(-V,n);R.y=abs(R.y);float fr=pow(1.-max(dot(n,V),0.),3.);
          vec3 ic=mix(vec3(.13,.11,.09),vec3(.55,.51,.44),step(.7,z)*step(fract(z*7.)*1.5-.7,yy))*(.6+.5*z)*(uOrt+uIsik*max(uGunes.y,0.)*.12),cam=mix(ic,gokR(R),m==18.?.52+.45*fr:.26+.6*fr);cam+=uIsik*pow(max(dot(R,uGunes),0.),90.)*1.5;cam*=1.-.4*smoothstep(.55,1.,yy);cam+=uGece*step(.62,zo)*mix(vec3(1.5,.92,.46),vec3(1.15,1.12,.98),step(.76,fract(zo*13.)))*(.28+.72*fract(zo*29.))*(.62+.38*yy);c=vec3(0.);ek=cam;}}}
    #else
      if(m==26.){ek=c*mix(.22,3.,uGece);c*=.4;}
      else if(m==3.){ek=c*mix(1.1,2.2,uGece);c*=.3;}
      else if(m==25.){vec2 q=vR.rg;float z=mod(floor(vR.b*4.+.1)+floor(uZaman/9.),4.);vec3 r=texture(uYz,vec3(q.x,(z+clamp(q.y,.01,.99))*.25,9.)).rgb;ek=r*r*mix(1.2,1.6,uGece);c=vec3(.02);}
      else if(m==23.){c=vec3(.04);ek=uSis*.32;}
      else if(m==15.){c=mix(vec3(dot(c,vec3(.3,.58,.12))),c,.70)*vec3(1.05,.88,.80)*(.55+.95*texture(uYz,vec3(uv*.5,4.)).g);y=1.;}
      else if(m==17.||m==20.){par=1.;c*=.9;}
      else{if(m==8.)uv=vec2(abs(n.x)>.5?vL.z:vL.x,vL.y*2.);c*=texture(uYz,vec3(uv*(m==7.||m==8.?.5:.3333),m==7.?3.:m==8.?6.:2.)).rgb*2.;}
    #endif
    #endif
    #if GR==3
      vec3 s=ek;
    #else
      if(uHv.x+uHv.y>.01){float us=smoothstep(.35,.85,n.y);
        #if GR==0
        highp vec2 hq=vP.xz;float hb=texture2D(uDok,hq*.023+.3).a;
        #else
        float hb=.5;
        #endif
        if(uHv.x>.01){
        #if GR==0
        float g=us*smoothstep(.52,.66,hb+uHv.x*.10-.08);c*=1.-g*uHv.x*.35;par=max(par,uHv.x*us*(m==4.||m==6.?.55+1.1*g:0.));
        #endif
        c*=1.-uHv.x*(us*.38+.08);}
        if(uHv.y>.01){float k=y>.5?uHv.y*.42:us*smoothstep(hb*.62,hb*.62+.30,uHv.y*(m==4.?.62:1.15));c=mix(c,vec3(.60,.65,.73),k);par*=1.-k;}}
      float L=max(dot(n,uGunes),0.);if(y>.5)L=L*.72+.24;if(uGolV.x>.5){vec2 k=abs(vG.xy-.5);if(max(k.x,k.y)<.49&&vG.z<1.)L*=texture(uGol,vec3(vG.xy,vG.z-.0016));}
      float ao=abs(n.y)<.7&&sh>0.?mix(.66,1.,smoothstep(-.1,2.4,vP.y)):1.;
      vec3 s=c*(mix(uOrt*vec3(.60,.50,.40),uOrt,n.y*.5+.5)*.92*ao+uIsik*L+uIc*vec3(1.,.86,.66)*(.74+.22*n.y))+ek;
      if(uGece>.02&&sh>0.){vec2 r=abs(mod(sq+uSeh.z,60.)-30.),a=vec2(min(r.x,abs(r.x-23.4)),abs(r.y-23.4));float h=4.6-vP.y,dd=dot(a,a)+h*h;s+=c*vec3(5.2,3.3,1.55)*uGece*clamp(n.y*.6+.5,.12,1.)*13./(6.+dd*1.5)*clamp(1.-dd/210.,0.,1.);if(uFn>0)s+=(c+.012)*uGece*farI(vP,n.y);}
      if(par>.08){vec3 R=reflect(-V,n);float fr=par*(.05+.6*pow(1.-max(dot(n,V),0.),4.));s=mix(s,mix(uOrt*.30,gokR(R),smoothstep(-.12,.06,R.y)),fr*(1.-uIc*.6));s+=uIsik*L*par*pow(max(dot(R,uGunes),0.),60.)*1.1;}
    #endif
      s+=ex;float f=u*uSisK;f=1.-exp(-f*f);s=mix(s,mix(uSis,uFo,uAl),f)*.80;s=s*(2.51*s+.03)/(s*(2.43*s+.59)+.14);s=sqrt(clamp(s,0.,1.));s=mix(s,s*s*(3.-2.*s),.25);s=clamp(mix(vec3(dot(s,vec3(.3,.58,.12))),s,1.13),0.,1.);if(cg!=0.)s=cagR(s);if(uDon>.01)s=mix(s,dot(s,vec3(.3,.58,.12))*vec3(.8,.97,1.14),uDon);
    #if GR==3
      gl_FragColor=vec4(s,max(al,f));
    #else
      gl_FragColor=vec4(s,1.);
    #endif
    }`;
  const F3H = `precision mediump float;varying vec2 vQ;uniform vec3 uSag,uUst,uOn,uGunes,uIsik,uOrt,uSis,uTepe;uniform vec2 uAci;uniform float uGece,uDon,uYarik;uniform highp float uZaman;uniform sampler2D uDok;
    #ifdef YZ
    precision mediump sampler2DArray;uniform sampler2DArray uYz;
    #endif
    float alaca(){return smoothstep(1.9,3.6,uIsik.r/max(uIsik.b,.01))*(1.-uGece);}
    vec3 gokR(vec3 d){float h=clamp(d.y,0.,1.);vec3 c=mix(uSis,uTepe,1.-exp(-h*3.6));float a=alaca();if(a>.01){float g=dot(normalize(d.xz+.001),normalize(uGunes.xz+.001))*.5+.5;vec3 e=mix(vec3(.60,.27,.40),vec3(1.25,.52,.16),g*g);e=mix(e,mix(vec3(.36,.18,.42),vec3(.95,.27,.27),g),smoothstep(.02,.22,h));e=mix(e,vec3(.24,.15,.42),smoothstep(.16,.48,h));e=mix(e,vec3(.05,.075,.26),smoothstep(.40,.95,h));c=mix(c,e,a*.92);}return c;}
    uniform highp vec4 uCg;uniform float uCe,uCs;float cg=0.;vec3 ex=vec3(0.);vec3 cagR(vec3 s){float g=dot(s,vec3(.3,.58,.12));if(cg<0.)return mix(s,vec3(g*1.10+.022,g*.90+.012,g*.64),-cg*.72);return mix(s,s*vec3(.86,1.,1.18)+vec3(.012,0.,.035),cg*.85);}void main(){highp vec3 d=normalize(uOn+uSag*vQ.x*uAci.x+uUst*vQ.y*uAci.y);float al=alaca();vec3 c=gokR(d);float g=max(dot(d,uGunes),0.);c+=uGece<.7?uIsik*(step(.9992,g)*6.+pow(g,24.)*.16):vec3(.9,1.,1.2)*step(.9992,g);
      if(d.y>.02){highp vec2 q=d.xz/(d.y+.09);
      #ifdef YZ
      highp vec2 p=q*.115+uZaman*.0009;vec4 a=texture(uYz,vec3(p,8.));float a2=texture(uYz,vec3(p+uGunes.xz*.03,8.)).r,b=smoothstep(.53,.68,a.r)*smoothstep(.012,.15,d.y),is=clamp(.8+(a.r-a2)*3.4,.2,1.5);vec3 bl=uOrt*.95+uIsik*is*.42;bl=mix(bl,mix(vec3(.42,.20,.34),mix(vec3(1.1,.42,.34),vec3(1.8,1.,.42),g*g),clamp(is*.75,0.,1.)),al);c=mix(c,mix(bl,vec3(.02,.026,.05)*(.5+is),uGece),b*.9);
      #else
      float b=smoothstep(.5,.72,texture2D(uDok,q*.043+uZaman*.00035).a)*smoothstep(.02,.2,d.y);c=mix(c,mix(uOrt*1.15+uIsik*.36,vec3(.02,.026,.05),uGece),b*.75);
      #endif
      if(uGece>.3){highp vec2 k=d.xz/(d.y+.5)*95.,i=fract(floor(k)*vec2(.1234,.4562));i+=dot(i,i+4.532);c+=step(.988,fract(i.x*i.y*7.))*smoothstep(.27,.02,length(fract(k)-.5))*uGece*fract(i.x*31.)*1.6*(1.-b);}}
      if(uYarik>0.){float e=acos(clamp(dot(d,normalize(vec3(0.,1.,-.55))),-1.,1.)),z=uYarik*.5;c=mix(c,vec3(.2,.04,.42),smoothstep(z,z*.4,e));c+=vec3(.75,.35,1.5)*smoothstep(.07,0.,abs(e-z*.8))*.8;}
      if(uCs>.02){float q=dot(d,vec3(.352,.553,.755)),h=smoothstep(.0,.12,d.y);float b=smoothstep(.022,.016,abs(q-.30)),t=fract(atan(d.x*.906-d.z*.42,d.y*.8-d.z*.58)*46.);c=mix(c,vec3(.10,.16,.26)+vec3(.15,.75,1.1)*step(.35,t)*.8+vec3(.5,.9,1.2)*smoothstep(.004,.0,abs(abs(q-.30)-.018))*1.6,b*h*uCs*.9);c+=vec3(.05,.35,.55)*exp(-abs(q-.30)*26.)*h*uCs;}cg=uCs;
      c*=.80;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=sqrt(clamp(c,0.,1.));c=mix(c,c*c*(3.-2.*c),.25);c=clamp(mix(vec3(dot(c,vec3(.3,.58,.12))),c,1.16),0.,1.);if(cg!=0.)c=cagR(c);if(uDon>.01)c=mix(c,dot(c,vec3(.3,.58,.12))*vec3(.8,.97,1.14),uDon);gl_FragColor=vec4(c,1.);}`;
  const VL = `attribute vec3 aP;uniform mat4 uVP;uniform float uBoy;varying float vA;void main(){gl_Position=uVP*vec4(aP,1.);float w=gl_Position.w;gl_PointSize=clamp(uBoy/w,2.,220.);vA=smoothstep(330.,40.,w)*smoothstep(.5,5.,w);}`;
  const FL = `precision mediump float;varying float vA;uniform float uGece,uDon;void main(){float r=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-r);vec3 c=mix(vec3(1.,.72,.36),vec3(.7,.8,.95),uDon);gl_FragColor=vec4(c*(a*a*.42+pow(a,8.)*.6)*vA*uGece,1.);}`;
  function prog(v, f, ozn, ek = '') {
    const EK = ek; const bas = iki ? ['#version 300 es\n#define attribute in\n#define varying out\n#define texture2D texture\n#define IKI 1\n#define YZ 1\n' + ek, '#version 300 es\n#define varying in\n#define texture2D texture\n#define IKI 1\n#define YZ 1\n' + ek + 'precision highp float;\nout highp vec4 cikR;\n#define gl_FragColor cikR\n'] : [EK, '#extension GL_OES_standard_derivatives : enable\n' + EK], p = gl.createProgram();
    [[gl.VERTEX_SHADER, bas[0] + v], [gl.FRAGMENT_SHADER, bas[1] + f]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error('gölgelendirici: ' + gl.getShaderInfoLog(h)); gl.attachShader(p, h); });
    ozn.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = { p }; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } return u;
  }
  // ---------- tek dokuda dört desen: R tane, G çim, B tuğla, A bulut ----------
  function dokuKur() {
    const N = 512, px = new Uint8Array(N * N * 4); let t = 7; const rr = () => (t = t * 16807 % 2147483647) / 2147483647, kat = L => { const a = new Float32Array(L * L); for (let i = 0; i < a.length; i++) a[i] = rr(); return (x, y) => { x = x / N * L; y = y / N * L; const i = x | 0, j = y | 0; let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const p = i % L, q = j % L, p2 = (i + 1) % L, q2 = (j + 1) % L, A = a[q * L + p], B = a[q * L + p2], C = a[q2 * L + p], D = a[q2 * L + p2]; return A + (B - A) * u + (C - A) * v + (A - B - C + D) * u * v; }; };
    const k4 = kat(4), k8 = kat(8), k16 = kat(16), k32 = kat(32), k64 = kat(64), k128 = kat(128), tg = new Float32Array(32 * 17); for (let i = 0; i < tg.length; i++) tg[i] = rr();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, h = rr(), o = k32(x, y), c = k128(x, y), e = k64(x, y), s = y >> 4, kx = (x + (s & 1 ? 16 : 0)) % N, der = (y & 15) < 2 || (kx & 31) < 2 ? .3 : .62 + .42 * tg[s * 17 + (kx >> 5)] + (h - .5) * .12; px[i] = 255 * (.18 * o + .24 * e + .28 * c + .3 * h); px[i + 1] = 255 * Math.min(1, Math.max(0, .5 + ((.28 * k16(x, y) + .3 * e + .42 * k128(x, (y * .5) | 0)) - .5) * 1.7 + (h - .5) * .22)); px[i + 2] = 255 * Math.min(1, der); px[i + 3] = 255 * Math.min(1, Math.max(0, .5 + (.42 * k4(x, y) + .27 * k8(x, y) + .17 * k16(x, y) + .09 * o + .05 * e - .5) * 1.55)); }
    doku = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, doku); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const a = gl.getExtension('EXT_texture_filter_anisotropic'); if (a) gl.texParameterf(gl.TEXTURE_2D, a.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  }
  // yaprak ve çim dokusu: solda yaprak kümesi, sağda çim öbeği
  let yuzD = null; function yuzKur() { // yüz boyası: yuz.js çizer, bir kez yüklenir
    yuzD = gl.createTexture(); gl.activeTexture(iki ? gl.TEXTURE11 : gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, yuzD); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, yuzCiz()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.activeTexture(gl.TEXTURE0);
  }
  let yzD = null, yzB = 0; // yüzey dokuları: 10 katman (yuzey.webp renk, yuzey-y.webp yükseklik). Gelene kadar düz gri.
  const YZN = 10, yzBos = () => { yzD = gl.createTexture(); gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D_ARRAY, yzD); gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, 1, 1, YZN, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(YZN * 4).fill(128)); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.activeTexture(gl.TEXTURE0); };
  async function yuzeyKur(k) {
    if (!iki || typeof Image === 'undefined') return; if (!yzD) yzBos(); const uyg = location.protocol === 'file:', B = k && !uyg ? 1024 : 512; if (yzB >= B) return; yzB = B; const bmp = r => createImageBitmap(r, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), al = async i => { if (B > 512) return bmp(await (await fetch(i ? 'yuzey-y.webp' : 'yuzey.webp')).blob()); const h = atob(window.YZV[i]), u = new Uint8Array(h.length); for (let q = 0; q < u.length; q++) u[q] = h.charCodeAt(q); return bmp(new Blob([u], { type: 'image/webp' })); };
    try {
      if (B === 512 && !window.YZV) await new Promise((r, h) => { const e = document.createElement('script'); e.src = 'yuzey-k.js'; e.onload = r; e.onerror = h; document.head.append(e); }); const [a, b] = await Promise.all([al(0), al(1)]); window.YZV = null; const t = gl.createTexture(), c = document.createElement('canvas'); c.width = c.height = B; const x = c.getContext('2d', { willReadFrequently: true });
      const sv = Math.log2(B) + 1; gl.activeTexture(gl.TEXTURE13); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, sv, gl.RGBA8, B, B, YZN);
      for (let i = 0; i < YZN; i++) { x.drawImage(b, 0, i * B, B, B, 0, 0, B, B); const h = x.getImageData(0, 0, B, B).data; x.drawImage(a, 0, i * B, B, B, 0, 0, B, B); const m = x.getImageData(0, 0, B, B), p = m.data; for (let q = 3; q < p.length; q += 4) p[q] = h[q - 3]; gl.activeTexture(gl.TEXTURE13); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, B, B, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(p.buffer)); gl.activeTexture(gl.TEXTURE0); await new Promise(r => setTimeout(r, 0)); }
      gl.activeTexture(gl.TEXTURE13); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D_ARRAY, e.TEXTURE_MAX_ANISOTROPY_EXT, k > 1 ? 8 : 4);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, null); gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.deleteTexture(yzD); yzD = t; gl.activeTexture(gl.TEXTURE0); a.close(); b.close(); MOTOR.yzHazir = B;
    } catch (e) { yzB = 0; console.warn('yüzey dokusu', e); }
  }
  let yapD = null; function yaprakKur() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); let t = 11; const rr = () => (t = t * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 74; i++) { const a = rr() * 6.283, u = Math.sqrt(rr()) * 98, X = 128 + Math.cos(a) * u, Y = 128 + Math.sin(a) * u, l = 17 + rr() * 11, k = 120 + i * 1.35 + rr() * 34; x.save(); x.translate(X, Y); x.rotate(a + (rr() - .5) * 1.9); x.fillStyle = `rgb(${k * .95 | 0},${k | 0},${k * .82 | 0})`; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(-l * .1, -l * .62, l, 0); x.quadraticCurveTo(-l * .1, l * .62, -l, 0); x.fill(); x.strokeStyle = `rgba(255,255,220,.35)`; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-l, 0); x.lineTo(l * .8, 0); x.stroke(); x.restore(); }
    for (let i = 0; i < 46; i++) { const X = 384 + (rr() - .5) * 190, h = 90 + rr() * 150, e = (rr() - .5) * 70, g = 4 + rr() * 4, k = 110 + rr() * 120, G = x.createLinearGradient(0, 256, 0, 256 - h); G.addColorStop(0, `rgb(${k * .5 | 0},${k * .55 | 0},${k * .4 | 0})`); G.addColorStop(1, `rgb(${k | 0},${k | 0},${k * .7 | 0})`); x.fillStyle = G; x.beginPath(); x.moveTo(X - g, 256); x.quadraticCurveTo(X - g * .6, 256 - h * .5, X + e, 256 - h); x.quadraticCurveTo(X + g * .9, 256 - h * .5, X + g, 256); x.fill(); }
    const im = x.getImageData(0, 0, 512, 256), px = im.data; for (let i = 0; i < px.length; i += 4) if (px[i + 3] < 8) { const s = i % 2048 < 1024; px[i] = s ? 150 : 120; px[i + 1] = s ? 160 : 128; px[i + 2] = s ? 125 : 90; } yapD = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, yapD); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 512, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(px.buffer)); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, yapD); gl.activeTexture(gl.TEXTURE0);
  }
  // ---------- son işlem hedefleri ----------
  let sonK = 0, SF = null, PS = null; const dokuH = (w, h, ic, fmt, tip, sz) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ic, w, h, 0, fmt, tip, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, sz], [gl.TEXTURE_MAG_FILTER, sz], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  function hedef(w, h, der) { w = Math.max(2, w | 0); h = Math.max(2, h | 0); const f = gl.createFramebuffer(), t = dokuH(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR), d = der ? dokuH(w, h, gl.DEPTH24_STENCIL8, gl.DEPTH_STENCIL, gl.UNSIGNED_INT_24_8, gl.NEAREST) : null; gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); if (d) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.TEXTURE_2D, d, 0); return { f, t, d, w, h, ok: gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE }; }
  function sonSil() { if (!SF) return; for (const h of [SF.r, SF.a, SF.a2, SF.y, SF.y2, SF.b1, SF.b2, SF.c1, SF.c2, SF.i]) if (h) { gl.deleteFramebuffer(h.f); gl.deleteTexture(h.t); if (h.d) gl.deleteTexture(h.d); } gl.deleteFramebuffer(SF.m); gl.deleteRenderbuffer(SF.mc); gl.deleteRenderbuffer(SF.md); SF = null; }
  function sonKur() {
    if (!iki || !sonK) { sonSil(); return; } if (SF && SF.w === W && SF.h === H && SF.k === sonK) return; sonSil(); const n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), m = gl.createFramebuffer(), mc = gl.createRenderbuffer(), md = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, mc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA8, W, H); gl.bindRenderbuffer(gl.RENDERBUFFER, md); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH24_STENCIL8, W, H); gl.bindFramebuffer(gl.FRAMEBUFFER, m); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, mc); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, md); const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE, a = sonK > 1;
    SF = { m, mc, md, w: W, h: H, k: sonK, r: hedef(W, H, a), a: a ? hedef(W / 2, H / 2) : null, ...(sonK > 2 ? { a2: hedef(W / 2, H / 2), y: hedef(W / 2, H / 2), y2: hedef(W / 2, H / 2) } : 0), b1: hedef(W / 4, H / 4), b2: hedef(W / 4, H / 4), c1: hedef(W / 12, H / 12), c2: hedef(W / 12, H / 12), i: a ? hedef(W / 4, H / 4) : null }; gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (!ok || !SF.r.ok) { sonK = 0; sonSil(); }
  }
  function gecis(P, h, t, f) { gl.bindFramebuffer(gl.FRAMEBUFFER, h ? h.f : null); gl.viewport(0, 0, h ? h.w : W, h ? h.h : H); gl.useProgram(P.p); t.forEach(([ad, d], i) => { if (!P[ad]) return; gl.activeTexture(gl.TEXTURE3 + i); gl.bindTexture(gl.TEXTURE_2D, d); gl.uniform1i(P[ad], 3 + i); }); if (f) f(P); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function bitis() { // sahne bitti: çöz, parlat, ekrana bas
    gl.depthRange(0, 1); if (!SF) return; const a = SF.a, S = SF; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, S.m); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, S.r.f); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT | (a ? gl.DEPTH_BUFFER_BIT : 0), gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_STENCIL_ATTACHMENT]);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindBuffer(gl.ARRAY_BUFFER, dortgen); ozAc(1, 0, 0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); const p2 = (x, y) => P => gl.uniform2f(P.uP, x, y);
    if (S.y) { if (!PS.gi) { PS.gi = prog(VS, FGI, ['aP']); PS.yan = prog(VS, FYAN, ['aP']); PS.pus = prog(VS, FPUS, ['aP']); PS.son3 = prog(VS, FSON, ['aP'], '#define SINEMA 1\n'); gl.bindBuffer(gl.ARRAY_BUFFER, dortgen); }
      const u2 = P => { gl.uniform2f(P.uP, 1 / W, 1 / H); gl.uniform2fv(P.uAci, K.aci); }, pu = P => { gl.uniform2f(P.uP, 2 / W, 2 / H); }, gu = isik.gunes, dt = v => v[0] * gu[0] + v[1] * gu[1] + v[2] * gu[2];
      gecis(PS.gi, S.a2, [['uD', S.r.d], ['uR', S.r.t]], P => { u2(P); gl.uniform3f(P.uGv, dt(K.sag), dt(K.ust), dt(K.on)); gl.uniform1f(P.uGn, isik.ic > .5 ? 0 : Math.max(0, 1 - isik.gece * 1.3) * (1 - .8 * (isik.isl || 0))); }); gecis(PS.pus, a, [['uD', S.r.d], ['uR', S.a2.t]], pu);
      gecis(PS.yan, S.y2, [['uD', S.r.d], ['uR', S.r.t]], P => { u2(P); gl.uniform3fv(P.uSag, K.sag); gl.uniform3fv(P.uUst, K.ust); gl.uniform3fv(P.uOn, K.on); gl.uniform1f(P.uGy, K.y); gl.uniform1f(P.uIsl, isik.isl || 0); gl.uniform1f(P.uSuy, -1.2); }); gecis(PS.pus, S.y, [['uD', S.r.d], ['uR', S.y2.t]], pu);
    } else if (a) gecis(PS.ao, a, [['uD', S.r.d]], P => { gl.uniform2f(P.uP, 1 / W, 1 / H); gl.uniform2fv(P.uAci, K.aci); });
    gecis(PS.kuc, S.b1, [['uR', S.r.t]], P => { gl.uniform2f(P.uP, 1 / W, 1 / H); gl.uniform1f(P.uIlk, 1); }); let isn = 0; const g3 = isik.gunes, w = K.on[0] * g3[0] + K.on[1] * g3[1] + K.on[2] * g3[2]; if (S.i && w > .25 && isik.gece < .5) { const X = (K.sag[0] * g3[0] + K.sag[1] * g3[1] + K.sag[2] * g3[2]) / w / K.aci[0], Y = (K.ust[0] * g3[0] + K.ust[1] * g3[1] + K.ust[2] * g3[2]) / w / K.aci[1], q = Math.max(0, 1 - Math.max(0, Math.max(Math.abs(X), Math.abs(Y)) - 1) * 1.6); if (q > .02) { isn = 1; gecis(PS.isn, S.i, [['uR', S.b1.t]], P => { gl.uniform2f(P.uGun, X * .5 + .5, Y * .5 + .5); gl.uniform1f(P.uGuc, q * .8); }); } }
    gecis(PS.bul, S.b2, [['uR', S.b1.t]], p2(1 / S.b1.w, 0)); gecis(PS.bul, S.b1, [['uR', S.b2.t]], p2(0, 1 / S.b1.h)); gecis(PS.kuc, S.c1, [['uR', S.b1.t]], P => { gl.uniform2f(P.uP, 1 / S.b1.w, 1 / S.b1.h); gl.uniform1f(P.uIlk, 0); }); for (let q = 0; q < 2; q++) { gecis(PS.bul, S.c2, [['uR', S.c1.t]], p2((1 + q) / S.c1.w, 0)); gecis(PS.bul, S.c1, [['uR', S.c2.t]], p2(0, (1 + q) / S.c1.h)); }
    gecis(S.y ? PS.son3 : PS.son, null, [...(S.y ? [['uY', S.y.t], ['uD', S.r.d]] : []), ['uR', S.r.t], ['uB', S.b1.t], ['uB2', S.c1.t], ['uA', a ? a.t : S.b1.t], ['uI', isn ? S.i.t : S.b1.t]], P => { gl.uniform2f(P.uP, 1 / W, 1 / H); gl.uniform1f(P.uAo, a ? 1 : 0); gl.uniform1f(P.uIsn, isn); gl.uniform1f(P.uGeceS, isik.gece); }); gl.activeTexture(gl.TEXTURE0); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
  }
  function golgeKur(b) { if (!iki || golB === b) return; golB = b; golHazir = null; if (golT) gl.deleteTexture(golT); if (!golF) golF = gl.createFramebuffer(); if (!b) { golT = null; return; } golT = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, golT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, b, b, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, golF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, golT, 0); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { golT = null; golB = 0; } gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); }
  let PT_ = null, kart = {}, PA, P3A, PG2, bos, inceU = .13, hafifMi = false;
  function kur(tuval, bas = () => 1) {
    const o = { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }; gl = tuval.getContext('webgl2', o); iki = !!gl; if (!gl) { gl = tuval.getContext('webgl', o); if (gl) gl.getExtension('OES_standard_derivatives'); } if (!gl) throw Error('Bu cihaz 3D çizimi desteklemiyor.');
    const oz = ['aP', 'aN', 'aR']; PA = {}; P3A = []; PG2 = prog(VG2, FG2, oz); if (iki) PS = { kuc: prog(VS, FKUC, ['aP']), bul: prog(VS, FBUL, ['aP']), ao: prog(VS, FAO, ['aP']), isn: prog(VS, FISN, ['aP']), son: prog(VS, FSON, ['aP']) }; PG = prog(VG, FG, ['aP']); PY = prog(VY, FY, ['aP', 'aN']); PL = prog(VL, FL, ['aP']); { const e = gl.getExtension('WEBGL_debug_renderer_info'), a = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); kart = { ad: a, yazilim: /swiftshader|llvmpipe|softpipe|basic render|software/i.test(a), zayif: /intel|radeon\(tm\) (r\d|vega|graphics)|mali|adreno|powervr/i.test(a) }; } kalite(bas(kart));
    dortgen = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, dortgen); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); dokuKur(); yaprakKur(); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.depthFunc(gl.LEQUAL); return gl;
  }
  function kalite(k) { const y = !k ? '#define SADE 1\n' + (!iki || kart && kart.yazilim || typeof navigator !== 'undefined' && /Android|iPhone|iPad/.test(navigator.userAgent) ? '' : '#define ZEN 1\n') : iki && k > 1 ? '#define YUMUSAK 1\n' : '', oz = ['aP', 'aN', 'aR']; { const F = k ? FRAG : FHAF; PA[k] = PA[k] || (k > 2 && PA[2]) || [prog(V1, F, oz, y), prog(V1, F, oz, y + '#define YAPRAK 1\n'), prog(V2, F, oz, y + '#define YUZ 1\n')]; const g3 = k ? 1 : 0; P3 = P3A[Math.min(k, 2)] = P3A[Math.min(k, 2)] || prog(V3, g3 ? F3 : F3H, ['aP'], k > 1 ? '#define YUMUSAK 1\n' : ''); hafifMi = !k; if (!k && iki && !PT_) PT_ = [0, 1, 2, 3, 4].map(g => prog(V1, FTEL, oz, '#define SADE 1\n#define GR ' + g + '\n' + (g === 4 ? '#define YAPRAK 1\n' : ''))); } [P1, P1y, P2] = PA[k]; yuzeyKur(k); inceU = [.05, .09, .14, .2][k]; lodK = [130, 260, 480, 800][k]; sonK = iki ? k : 0; sonKur(); golgeKur([1024, 1536, 2048, 4096][k]); golHazir = null; if (iki && !bos) { bos = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, bos); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, 1, 1, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.activeTexture(gl.TEXTURE0); } }
  // Büyük örgü 40 metrelik bölmelere ayrılır; her bölmede parçalar büyükten küçüğe dizilir. Görünmeyen bölme ve uzaktan seçilmeyecek kadar küçük parça çizilmez.
  const LODE = [.10, .16, .24, .36, .5, .7, 1, 1.4, 2, 2.8, 4, 6], BLM = 40;
  function sirala(o, ince) {
    const n = o.n, I = o.i, v = o.v, ata = new Int32Array(n), kok = a => { while (ata[a] !== a) a = ata[a] = ata[ata[a]]; return a; }; for (let i = 0; i < n; i++) ata[i] = i; for (let i = 0; i < I.length; i += 3) { const a = kok(I[i]), b = kok(I[i + 1]); if (a !== b) ata[b] = a; const c = kok(I[i + 2]), a2 = kok(a); if (c !== a2) ata[c] = a2; }
    const no = new Int32Array(n).fill(-1), B = []; for (let i = 0; i < n; i++) { const k = kok(i); if (no[k] < 0) { no[k] = B.length; B.push([1e9, 1e9, 1e9, -1e9, -1e9, -1e9, 0]); } const b = B[no[k]]; no[i] = no[k]; for (let j = 0; j < 3; j++) { const q = v[i * 11 + j]; if (q < b[j]) b[j] = q; if (q > b[j + 3]) b[j + 3] = q; } const m = v[i * 11 + 10]; if (m === 15 || m === 21 || m === 22) b[6] = 1; b[7] = m === 4 || m === 5 || m === 6 || m === 24 ? 0 : m === 1 || m === 18 || m === 19 || m === 27 ? 1 : m === 2 ? 3 : m === 21 || m === 22 ? 4 : 2; }
    const N = B.length, O = new Float32Array(N), G = new Array(N); for (let i = 0; i < N; i++) { const b = B[i], x = b[3] - b[0], y = b[4] - b[1], z = b[5] - b[2], e = Math.min(x, y, z), g2 = Math.max(x, y, z); O[i] = Math.sqrt(g2 * Math.max(.02, x + y + z - e - g2)) * (b[6] ? 2.2 : 1); G[i] = (Math.floor((b[0] + b[3]) / 2 / BLM) * 4096 + Math.floor((b[2] + b[5]) / 2 / BLM)) * 8 + b[7]; }
    const S = Array.from({ length: N }, (_, i) => i).sort((a, b) => G[a] - G[b] || O[b] - O[a]), yer = new Int32Array(N), bas = new Int32Array(N + 1), bi = new Int32Array(N + 1); S.forEach((c, i) => yer[c] = i); for (let i = 0; i < n; i++) bas[yer[no[i]] + 1]++; for (let i = 0; i < I.length; i += 3) bi[yer[no[I[i]]] + 1] += 3; for (let i = 0; i < N; i++) { bas[i + 1] += bas[i]; bi[i + 1] += bi[i]; }
    const par = []; for (let a = 0; a < N;) { let b = a; const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], lod = new Int32Array(LODE.length + 1); while (b < N && G[S[b]] === G[S[a]]) { const q = B[S[b]], w = O[S[b]]; for (let j = 0; j < 3; j++) { if (q[j] < mn[j]) mn[j] = q[j]; if (q[j + 3] > mx[j]) mx[j] = q[j + 3]; } b++; for (let j = 0; j < LODE.length && w >= LODE[j]; j++) lod[j + 1] = bi[b] - bi[a]; } lod[0] = bi[b] - bi[a]; if (ince) lod.fill(lod[0]); if (lod[0]) par.push({ bas: bi[a] * 2, lod, mn, mx, uz: 0, gr: B[S[a]][7] }); a = b; }
    const yeni = new Int32Array(n), w = new Array(v.length), J = new Array(I.length); for (let i = 0; i < n; i++) { const k = bas[yer[no[i]]]++; yeni[i] = k; for (let j = 0; j < 11; j++) w[k * 11 + j] = v[i * 11 + j]; } for (let i = 0; i < I.length; i += 3) { const c = yer[no[I[i]]], k = bi[c]; bi[c] += 3; J[k] = yeni[I[i]]; J[k + 1] = yeni[I[i + 1]]; J[k + 2] = yeni[I[i + 2]]; } o.v = w; o.i = J; return par;
  }
  let lodK = 150; const uzak2 = m => { const X = K.x + K0[0], Zz = K.z + K0[1], dx = Math.max(m.mn[0] - X, 0, X - m.mx[0]), dz = Math.max(m.mn[2] - Zz, 0, Zz - m.mx[2]); return m.uz = dx * dx + dz * dz; }, lodN = p => { const e = Math.sqrt(p.uz) / lodK; let j = 0; while (j < LODE.length && LODE[j] < e) j++; return p.lod[j]; };
  function yukle(o, sr = 0) { // sr: 1 sabit örgü, 2 ince (çim, yaprak) örgü
    const par = sr ? sirala(o, sr > 1) : null;
    const ox = Math.round(o.v[0] / BOL_) * BOL_, oz = Math.round(o.v[2] / BOL_) * BOL_, b = new ArrayBuffer(o.n * 20), f = new Float32Array(b), s = new Int8Array(b), u = new Uint8Array(b), mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], v = o.v;
    for (let i = 0; i < o.n; i++) { const k = i * 11; for (let j = 0; j < 3; j++) { const q = v[k + j]; f[i * 5 + j] = j === 0 ? q - ox : j === 2 ? q - oz : q; if (q < mn[j]) mn[j] = q; if (q > mx[j]) mx[j] = q; s[i * 20 + 12 + j] = Math.round(v[k + 3 + j] * 127); u[i * 20 + 16 + j] = Math.max(0, Math.min(255, v[k + 7 + j])); } s[i * 20 + 15] = v[k + 6]; u[i * 20 + 19] = v[k + 10]; }
    const vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, b, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); if (o.n > 65535) throw Error('örgü çok büyük: ' + o.n); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(o.i), gl.STATIC_DRAW); return { vb, ib, n: o.i.length, mn, mx, ox, oz, par };
  }
  const bagla = m => { gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 20, 12); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 20, 16); };
  const ozAc = (a, b, c) => { for (const [i, v] of [[0, a], [1, b], [2, c]]) v ? gl.enableVertexAttribArray(i) : gl.disableVertexAttribArray(i); };
  // ---------- kamera ----------
  const BOL_ = 4800, K0 = [0, 0], VP = new Float32Array(16), PR = new Float32Array(16), duz = Array.from({ length: 6 }, () => new Float32Array(4)); let K = null;
  function kamera(x, y, z, yon, egim, aci, yat = 0) {
    const kx = Math.round(x / BOL_) * BOL_, kz = Math.round(z / BOL_) * BOL_; if (Math.abs(x - K0[0]) > 2900 || Math.abs(z - K0[1]) > 2900) { K0[0] = kx; K0[1] = kz; golHazir = null; izN = 0; izV.fill(0); izKir = 1; lambaYukle(lambaL); } x -= K0[0]; z -= K0[1];
    const cy = Math.cos(yon), sy = Math.sin(yon), ce = Math.cos(egim), se = Math.sin(egim), on = [sy * ce, se, -cy * ce], sg = [cy, 0, sy], us = [-sy * se, ce, cy * se], cr = Math.cos(yat), sr = Math.sin(yat), sag = sg.map((v, i) => v * cr + us[i] * sr), ust = us.map((v, i) => v * cr - sg[i] * sr), f = 1 / Math.tan(aci / 2), as = W / H, n = .12, u = 1300, A = (u + n) / (n - u), B = 2 * u * n / (n - u), d = a => -(a[0] * x + a[1] * y + a[2] * z);
    for (let i = 0; i < 3; i++) { VP[i * 4] = sag[i] * f / as; VP[i * 4 + 1] = ust[i] * f; VP[i * 4 + 2] = -on[i] * A; VP[i * 4 + 3] = on[i]; } VP[12] = d(sag) * f / as; VP[13] = d(ust) * f; VP[14] = -d(on) * A + B; VP[15] = d(on); PR.fill(0); const f2 = 1 / Math.tan(.55); PR[0] = f2 / as; PR[5] = f2; PR[10] = A; PR[11] = -1; PR[14] = B;
    for (let i = 0; i < 3; i++) for (let s = 0; s < 2; s++) { const p = duz[i * 2 + s], t = s ? -1 : 1; for (let j = 0; j < 4; j++) p[j] = VP[j * 4 + 3] + t * VP[j * 4 + i]; } K = { x, y, z, on, sag, ust, aci: [as / f, 1 / f] };
  }
  const gorunur = (mn, mx) => { for (const p of duz) if (p[0] * ((p[0] > 0 ? mx[0] : mn[0]) - K0[0]) + p[1] * (p[1] > 0 ? mx[1] : mn[1]) + p[2] * ((p[2] > 0 ? mx[2] : mn[2]) - K0[1]) + p[3] < 0) return false; return true; }, kureGor = (x, y, z, r) => { x -= K0[0]; z -= K0[1]; for (const p of duz) if (p[0] * x + p[1] * y + p[2] * z + p[3] < -r * Math.hypot(p[0], p[1], p[2])) return false; return true; };
  const ekrana = (x, y, z) => { x -= K0[0]; z -= K0[1]; const w = VP[3] * x + VP[7] * y + VP[11] * z + VP[15]; if (w <= .1) return null; return [(VP[0] * x + VP[4] * y + VP[8] * z + VP[12]) / w * .5 + .5, .5 - (VP[1] * x + VP[5] * y + VP[9] * z + VP[13]) / w * .5, w]; };
  // ---------- güneş gölgesi: yalnızca oyuncu ilerleyince ya da güneş dönünce yeniden çizilir ----------
  const GM = new Float32Array(16); let golHazir = null, isik = null;
  function golgeCiz(l, g2) {
    if (!golT) return; const R = 105, X = K.x + K.on[0] * 38, Zz = K.z + K.on[2] * 38, e = golHazir; if (e && Math.hypot(X - e.x, Zz - e.z) < 14 && Math.abs(K.y - e.y) < 25 && g2[0] * e.g[0] + g2[1] * e.g[1] + g2[2] * e.g[2] > (hafifMi ? .9997 : .999985)) return; golHazir = { x: X, z: Zz, y: K.y, g: g2.slice() };
    const L = g2; let sx = L[2], sz = -L[0]; const q = Math.hypot(sx, sz) || 1; sx /= q; sz /= q; const S = [sx, 0, sz], U = [L[1] * S[2] - L[2] * S[1], L[2] * S[0] - L[0] * S[2], L[0] * S[1] - L[1] * S[0]], D = 260, tx = 2 * R / golB, nk = v => v[0] * X + v[2] * Zz, cs = Math.round(nk(S) / tx) * tx, cu = Math.round(nk(U) / tx) * tx, cl = nk(L);
    for (let i = 0; i < 3; i++) { GM[i * 4] = S[i] / R; GM[i * 4 + 1] = U[i] / R; GM[i * 4 + 2] = -L[i] / D; GM[i * 4 + 3] = 0; } GM[12] = -cs / R; GM[13] = -cu / R; GM[14] = cl / D; GM[15] = 1;
    gl.bindFramebuffer(gl.FRAMEBUFFER, golF); gl.viewport(0, 0, golB, golB); gl.colorMask(false, false, false, false); gl.clear(gl.DEPTH_BUFFER_BIT); let G = null; const sec = q => { if (G === q) return; G = q; gl.useProgram(G.p); gl.uniformMatrix4fv(G.uGM, false, GM); if (G.uYap) gl.uniform1i(G.uYap, 2); G === PG2 ? ozAc(1, 1, 1) : ozAc(1, 0, 0); q === PG2 ? gl.disable(gl.CULL_FACE) : gl.enable(gl.CULL_FACE); }; gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.6, 3); cz.golge++;
    const dista = m => { const a = [(m.mn[0] + m.mx[0]) / 2 - K0[0], (m.mn[1] + m.mx[1]) / 2, (m.mn[2] + m.mx[2]) / 2 - K0[1]], h = [(m.mx[0] - m.mn[0]) / 2, (m.mx[1] - m.mn[1]) / 2, (m.mx[2] - m.mn[2]) / 2], dis = (V, c) => Math.abs(V[0] * a[0] + V[1] * a[1] + V[2] * a[2] - c) > R + Math.abs(V[0]) * h[0] + Math.abs(V[1]) * h[1] + Math.abs(V[2]) * h[2]; return dis(S, cs) || dis(U, cu); }; for (const m of l) { if (hafifMi && m.ince || dista(m)) continue; sec(m.ince ? PG2 : PG); gl.uniform2f(G.uKay, m.ox - K0[0], m.oz - K0[1]); if (m.ince) bagla(m); else { gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); } if (m.par) { for (const p of m.par) { const n = p.lod[hafifMi ? 6 : 1]; if (n && !dista(p)) gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, p.bas); } } else gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); }
    gl.enable(gl.CULL_FACE); gl.disable(gl.POLYGON_OFFSET_FILL); gl.colorMask(true, true, true, true); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function ortak(P) {
    gl.useProgram(P.p); const f = (a, v) => { if (P[a]) gl.uniform1f(P[a], v); }, v3 = (a, v) => { if (P[a]) gl.uniform3fv(P[a], v); }; if (P.uGoz) gl.uniform3f(P.uGoz, K.x, K.y, K.z); v3('uGunes', isik.gunes); v3('uSis', isik.sis); v3('uTepe', isik.tepe); v3('uIsik', isik.isik); v3('uOrt', isik.ort); if (P.uSeh) gl.uniform4f(P.uSeh, seh[0] - K0[0], seh[1] - K0[1], seh[2], seh[3]); f('uGece', isik.gece); if (P.uAl) { const al = 1 - isik.gece, r = isik.isik[0] / Math.max(isik.isik[2], .01), t = Math.max(0, Math.min(1, (r - 1.9) / 1.7)), g = isik.gunes, w = Math.hypot(g[0], g[2]) || 1, q = Math.hypot(K.on[0], K.on[2]) || 1, b = (K.on[0] * g[0] + K.on[2] * g[2]) / w / q * .5 + .5; f('uAl', al * t * t * (3 - 2 * t) * .92); v3('uFo', [.60, .27, .40].map((v, i) => v + ([1.25, .52, .16][i] - v) * b * b)); } if (P.uCg) gl.uniform4f(P.uCg, CAGU[0] - K0[0], CAGU[1] - K0[1], CAGU[2], CAGU[3]); f('uCe', CAGU[4]); f('uCs', CAGU[5]); f('uDon', isik.don || 0); f('uZaman', isik.zaman); f('uSisK', isik.sisK); f('uParla', 0); f('uIc', isik.ic || 0); if (P.uHv) gl.uniform2f(P.uHv, isik.isl || 0, isik.yk || 0); if (P.uVP) gl.uniformMatrix4fv(P.uVP, false, VP);
    if (P.uDok) gl.uniform1i(P.uDok, 0); if (P.uYz) gl.uniform1i(P.uYz, 12); if (P.uFn) { const n = Math.min(farN, hafifMi ? 1 : 4); gl.uniform1i(P.uFn, n); if (n) { for (let i = 0; i < n; i++) { farU[i * 4] = farL[i * 5] - K0[0]; farU[i * 4 + 1] = farL[i * 5 + 1] - K0[1]; farU[i * 4 + 2] = farL[i * 5 + 2]; farU[i * 4 + 3] = farL[i * 5 + 3]; } gl.uniform4fv(P.uFar, hafifMi ? farU.subarray(0, 4) : farU); gl.uniform1f(P.uFarY, farL[4]); } } if (P.uYuz) { if (!yuzD) yuzKur(); gl.uniform1i(P.uYuz, iki ? 11 : 7); } if (P.uYap) gl.uniform1i(P.uYap, 2); if (iki && P.uGol) { gl.uniform1i(P.uGol, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, golT || bos); gl.activeTexture(gl.TEXTURE0); gl.uniform2f(P.uGolV, golT && golHazir ? 1 : 0, 1.1 / (golB || 1)); gl.uniformMatrix4fv(P.uGM, false, GM); } gl.bindTexture(gl.TEXTURE_2D, doku);
  }
  const farL = new Float32Array(20), farU = new Float32Array(16); let farN = 0; const farlar = l => { farN = Math.min(4, l.length); for (let i = 0; i < farN; i++) farL.set(l[i], i * 5); };
  function basla(i, l) { isik = i; cz.cag = cz.ucgen = 0; gl.depthRange(0, 1); if (l) golgeCiz(l, i.gunes); sonKur(); gl.bindFramebuffer(gl.FRAMEBUFFER, SF ? SF.m : null); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); ozAc(1, 1, 1); }
  function sabitTel(l, uzak, su) { // telefon: önce cepheler, sonra eşya ve zemin, en son yapraklar
    for (const m of l) uzak2(m); if (l.length > 1) l.sort((a, b) => a.uz - b.uz); const G = l.filter(m => m.uz <= uzak * uzak * (m.ince ? inceU : 1) && gorunur(m.mn, m.mx)); for (const m of G) if (m.par) for (const p of m.par) { p.say = 0; if (uzak2(p) <= uzak * uzak * (m.ince ? inceU : 1) && gorunur(p.mn, p.mx)) p.say = lodN(p); }
    for (const g of su ? [3] : [1, 2, 0, 4]) { let P = null; for (const m of G) { let b = 0; for (const p of m.par || [{ gr: 3, say: m.n, bas: 0 }]) { if (p.gr !== g || !p.say) continue; if (!P) { P = PT_[g]; ortak(P); ozAc(1, 1, 1); if (g === 4) gl.disable(gl.CULL_FACE); } if (!b) { b = 1; bagla(m); gl.uniform2f(P.uKay, m.ox - K0[0], m.oz - K0[1]); } gl.drawElements(gl.TRIANGLES, p.say, gl.UNSIGNED_SHORT, p.bas); cz.cag++; cz.ucgen += p.say / 3; } } } gl.enable(gl.CULL_FACE);
  }
  function sabitler(l, uzak, su) { if (hafifMi && PT_) return sabitTel(l, uzak, su); ortak(P1); ozAc(1, 1, 1); for (const m of l) uzak2(m); if (l.length > 1) l.sort((a, b) => a.uz - b.uz); let ic = 0; const cizM = (m, P) => { bagla(m); gl.uniform2f(P.uKay, m.ox - K0[0], m.oz - K0[1]); if (m.par) { const u2 = uzak * uzak * (m.ince ? inceU : 1); for (const p of m.par) { if (uzak2(p) > u2 || !gorunur(p.mn, p.mx)) continue; const n = lodN(p); if (!n) continue; gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, p.bas); cz.cag++; cz.ucgen += n / 3; } return; } gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); cz.cag++; cz.ucgen += m.n / 3; }, sg = m => m.uz <= uzak * uzak * (m.ince ? inceU : 1) && gorunur(m.mn, m.mx); for (const m of l) if (m.ince) ic = 1; else if (sg(m)) cizM(m, P1); if (ic) { ortak(P1y); ozAc(1, 1, 1); gl.disable(gl.CULL_FACE); for (const m of l) if (m.ince && sg(m)) cizM(m, P1y); gl.enable(gl.CULL_FACE); } }
  function su(l) { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); sabitler(l, 9999, 1); gl.disable(gl.BLEND); }
  const CAGU = [0, 0, 1e6, 0, 0, 0], seh = [0, 0, 240, 1]; let sonM = null; const boya = new Float32Array(15).fill(1), kuyruk = [];
  function hareketBasla() { ortak(P2); ozAc(1, 1, 1); sonM = null; kuyruk.length = 0; }
  const yerles = (P, x, y, z, yon, o) => { const s = o.s || 1; gl.uniform4f(P.uK, x, y, z, yon); if (Array.isArray(s)) gl.uniform3f(P.uS, s[0], s[1], s[2]); else gl.uniform3f(P.uS, s, s, s); gl.uniform2f(P.uYur, o.faz || 0, o.yat ? 0 : o.adim || 0); gl.uniform1f(P.uYat, +o.yat || 0); const q = o.q; if (q) { gl.uniform4f(P.uQ, q[0], q[1], q[2], q[3]); const v = o.pv || SFR; gl.uniform3f(P.uPv, v[0], v[1], v[2]); } else gl.uniform4f(P.uQ, 0, 0, 0, 1); gl.uniform1f(P.uEl, o.el || 0); gl.uniform1f(P.uRag, o.rag ? 1 : 0); if (o.rag) { gl.uniform4fv(P.uRq, o.rag.q); gl.uniform4fv(P.uRp, o.rag.p); } }, SFR = [0, .3, 0];
  function hareket(m, x, y, z, yon, o = {}, el = 0) {
    if (!el) { x -= K0[0]; z -= K0[1]; }
    if (sonM !== m) { bagla(m); sonM = m; } yerles(P2, x, y, z, yon, o); if (o.b) { boya.fill(1); for (let i = 0; i < o.b.length; i++) for (let j = 0; j < 3; j++) boya[i * 3 + j] = o.b[i][j] / 255; if (m.ayk && o.b.length < 5) boya.set(m.ayk, 12); gl.uniform3fv(P2.uB, boya); } gl.uniform1f(P2.uParla, o.parla || 0); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); cz.cag++; cz.ucgen += m.n / 3; if (o.golge) kuyruk.push([o.golge === true ? m : o.golge, x, o.gy ?? y, z, yon, o]);
  }
  function yerGolge(koyu) { // hareketlilerin yere düşen gölgesi
    if (!kuyruk.length || koyu < .03) return; gl.useProgram(PY.p); gl.uniformMatrix4fv(PY.uVP, false, VP); gl.uniform3fv(PY.uGunes, isik.gunes); gl.uniform1f(PY.uKoyu, koyu); ozAc(1, 1, 0); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -2); sonM = null;
    for (const [m, x, y, z, yon, o] of kuyruk) { if (sonM !== m) { bagla(m); sonM = m; } yerles(PY, x, y, z, yon, o); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); cz.cag++; cz.ucgen += m.n / 3; } gl.disable(gl.POLYGON_OFFSET_FILL); gl.enable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.STENCIL_TEST); gl.disable(gl.BLEND);
  }
  function gok(yarik) { ortak(P3); gl.uniform3fv(P3.uSag, K.sag); gl.uniform3fv(P3.uUst, K.ust); gl.uniform3fv(P3.uOn, K.on); gl.uniform2fv(P3.uAci, K.aci); gl.uniform1f(P3.uYarik, yarik); gl.bindBuffer(gl.ARRAY_BUFFER, dortgen); ozAc(1, 0, 0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); cz.cag++; }
  let lambaL = []; function lambaYukle(l) { lambaL = l; if (!lambaB) lambaB = gl.createBuffer(); lambaN = l.length; gl.bindBuffer(gl.ARRAY_BUFFER, lambaB); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(l.flatMap(p => [p[0] - K0[0], p[1], p[2] - K0[1]])), gl.STATIC_DRAW); }
  function haleler() { if (!lambaN || isik.gece < .05) return; gl.useProgram(PL.p); gl.uniformMatrix4fv(PL.uVP, false, VP); gl.uniform1f(PL.uBoy, H * 2.6); gl.uniform1f(PL.uGece, isik.gece); gl.uniform1f(PL.uDon, isik.don || 0); gl.bindBuffer(gl.ARRAY_BUFFER, lambaB); ozAc(1, 0, 0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE); gl.depthMask(false); gl.drawArrays(gl.POINTS, 0, lambaN); gl.depthMask(true); gl.disable(gl.BLEND); cz.cag++; }
  // ---------- duman, toz, kıvılcım (yumuşak noktalar) ve lastik izleri ----------
  const IZN = 700, izV = new Float32Array(IZN * 16); let izN = 0, izKir = 0, izB = null, izI = null, tozB = null, PT, PZ; const tozV = new Float32Array(8 * 500);
  const VT = `attribute vec3 aP;attribute vec4 aN;attribute vec4 aR;uniform mat4 uVP;uniform float uBoy;varying vec4 vC;void main(){gl_Position=uVP*vec4(aP,1.);float w=max(gl_Position.w,.05);gl_PointSize=clamp(aN.x*uBoy/w,1.5,420.);vC=vec4(aN.yzw,aR.x*smoothstep(.25,1.2,w));}`, FT = `precision mediump float;varying vec4 vC;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb,vC.a*smoothstep(1.,.15,r));}`;
  const VZ = `attribute vec3 aP;attribute vec4 aN;uniform mat4 uVP;varying float vA;void main(){gl_Position=uVP*vec4(aP,1.);vA=aN.x*smoothstep(110.,50.,gl_Position.w);}`, FZ = `precision mediump float;varying float vA;void main(){gl_FragColor=vec4(.02,.02,.022,vA);}`;
  function izEkle(a, b, c, d, k) { const i = izN % IZN; izN++; const q = [a, b, c, d]; for (let j = 0; j < 4; j++) { const o = i * 16 + j * 4; izV[o] = q[j][0] - K0[0]; izV[o + 1] = q[j][1]; izV[o + 2] = q[j][2] - K0[1]; izV[o + 3] = k; } izKir = 1; }
  function izCiz() {
    if (!izN) return; if (!izB) { PZ = prog(VZ, FZ, ['aP', 'aN']); izB = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, izB); gl.bufferData(gl.ARRAY_BUFFER, izV.byteLength, gl.DYNAMIC_DRAW); izI = gl.createBuffer(); const n = new Uint16Array(IZN * 6); for (let i = 0; i < IZN; i++) n.set([0, 1, 2, 0, 2, 3].map(v => v + i * 4), i * 6); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, izI); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, n, gl.STATIC_DRAW); }
    gl.useProgram(PZ.p); gl.uniformMatrix4fv(PZ.uVP, false, VP); gl.bindBuffer(gl.ARRAY_BUFFER, izB); if (izKir) { izKir = 0; gl.bufferSubData(gl.ARRAY_BUFFER, 0, izV); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, izI); ozAc(1, 1, 0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1.5, -3); gl.drawElements(gl.TRIANGLES, Math.min(izN, IZN) * 6, gl.UNSIGNED_SHORT, 0); gl.disable(gl.POLYGON_OFFSET_FILL); gl.enable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.BLEND); sonM = null; cz.cag++;
  }
  function tozlar(l) { // l: {x,y,z,b,r,g,m,a}; uzaktan yakına çizilir
    if (!l.length) return; if (!tozB) { PT = prog(VT, FT, ['aP', 'aN', 'aR']); tozB = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tozB); gl.bufferData(gl.ARRAY_BUFFER, tozV.byteLength, gl.DYNAMIC_DRAW); } const n = Math.min(l.length, 500); for (let i = 0; i < n; i++) { const p = l[i]; tozV.set([p.x - K0[0], p.y, p.z - K0[1], p.b, p.r, p.g, p.m, p.a], i * 8); }
    gl.useProgram(PT.p); gl.uniformMatrix4fv(PT.uVP, false, VP); gl.uniform1f(PT.uBoy, H / 2 / K.aci[1]); gl.bindBuffer(gl.ARRAY_BUFFER, tozB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, tozV.subarray(0, n * 8)); ozAc(1, 1, 1); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 12); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 32, 28);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); gl.drawArrays(gl.POINTS, 0, n); gl.depthMask(true); gl.disable(gl.BLEND); sonM = null; cz.cag++;
  }
  function elde(m, x, y, z, yon, o = {}) { const g3 = isik.gunes, d = v => v[0] * g3[0] + v[1] * g3[1] + v[2] * g3[2]; ortak(P2); ozAc(1, 1, 1); gl.uniformMatrix4fv(P2.uVP, false, PR); gl.uniform3f(P2.uGoz, 0, 0, 0); gl.uniform3f(P2.uGunes, d(K.sag), Math.max(.35, d(K.ust)), -d(K.on)); gl.uniform1f(P2.uSisK, 0); if (iki) gl.uniform2f(P2.uGolV, 0, 0); gl.uniform1f(P2.uGece, 0); gl.depthRange(0, .02); sonM = null; hareket(m, x, y, z, yon, o, 1); }
  // ---------- yağmur, kar ve yere düşen damla halkaları: tek örgü, kameranın çevresinde döner ----------
  const YK = [20, 16, 20], VYG = `attribute vec3 aP;attribute vec2 aN;uniform mat4 uVP;uniform vec3 uGz,uKa,uHz,uSg,uUs;uniform float uMod,uT,uYr;varying vec2 vK;varying float vA;void main(){vec3 B=vec3(20.,16.,20.),p=mod(aP*B-uKa,B)-B*.5;vK=aN;vec2 k=aN;
      if(uMod>1.5){float f=fract(aP.y*7.+uT*2.2);p.y=uYr;float r=.02+.11*f;vA=(1.-f)*smoothstep(9.5,5.,length(p.xz));p+=vec3(k.x*r,0.,k.y*r);}
      else if(uMod>.5){p.xz+=sin(uT*(.8+aP.x)+aP.zy*40.)*.32;float u=length(p);vA=smoothstep(10.,6.,length(p.xz))*smoothstep(.35,1.1,u);float r=.018+.016*aP.x+u*.0009;p+=(uSg*k.x+uUs*k.y)*r;}
      else{float u=length(p);vA=smoothstep(10.,6.5,length(p.xz))*smoothstep(.4,1.4,u);vec3 y=normalize(uHz),s=normalize(cross(y,p+vec3(.001)));p+=s*k.x*(length(uHz)<.12?.011:.0075+u*.0011)+uHz*k.y*.5;}
      gl_Position=uVP*vec4(uGz+p,1.);}`, FYG = `precision mediump float;varying vec2 vK;varying float vA;uniform vec4 uRk;uniform float uMd;void main(){float r=length(vK),a=uMd>1.5?smoothstep(.55,.8,r)*smoothstep(1.,.85,r):uMd>.5?smoothstep(1.,.35,r):(1.-abs(vK.x))*(1.-.55*abs(vK.y));gl_FragColor=vec4(uRk.rgb,uRk.a*vA*a);}`; let YP = null, yagB = null, yagN = 0;
  function yagis(o) {
    if (!YP) { YP = prog(VYG, FYG, ['aP', 'aN']); yagN = 2600; const a = new Float32Array(yagN * 30); let t = 91; const rr = () => (t = t * 16807 % 2147483647) / 2147483647; for (let i = 0; i < yagN; i++) { const s = [rr(), rr(), rr()]; [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach((k, j) => a.set([...s, ...k], (i * 6 + j) * 5)); } yagB = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, yagB); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); }
    gl.useProgram(YP.p); gl.bindBuffer(gl.ARRAY_BUFFER, yagB); ozAc(1, 1, 0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12); const md = (a, b) => (a % b + b) % b, k = [K.x, K.y, K.z], h = Math.hypot(...o.hz) || 1, u3 = (a, v) => { if (YP[a]) gl.uniform3f(YP[a], v[0], v[1], v[2]); }, f1 = (a, v) => { if (YP[a]) gl.uniform1f(YP[a], v); };
    gl.uniformMatrix4fv(YP.uVP, false, VP); u3('uGz', k); u3('uSg', K.sag); u3('uUs', K.ust); u3('uHz', o.hz.map(v => v / h * Math.max(o.boy, .02))); f1('uT', md(o.t, 5000)); gl.uniform4f(YP.uRk, o.renk[0], o.renk[1], o.renk[2], o.a); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); gl.disable(gl.CULL_FACE); const n = Math.round(yagN * Math.min(1, o.n) * (hafifMi ? .32 : sonK > 1 ? 1 : .6));
    const ciz = (m, n, kay) => { f1('uMod', m); f1('uMd', m); u3('uKa', k.map((v, i) => md(v - (kay ? o.hz[i] * o.t : 0), YK[i]))); gl.drawArrays(gl.TRIANGLES, 0, n * 6); cz.cag++; cz.ucgen += n * 2; }; ciz(o.kar ? 1 : 0, n, 1); if (o.yer !== null && !o.kar) { f1('uYr', o.yer + .015 - K.y); ciz(2, Math.round(n * .3), 0); } gl.enable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.BLEND);
  }
  g.MOTOR = { farlar, yagis, get kart() { return kart; }, bitis, hafiflet() { if (!sonK) return false; sonK--; return true; }, get sonK() { return sonK; }, sil(m) { gl.deleteBuffer(m.vb); gl.deleteBuffer(m.ib); }, golgeYenile() { if (golHazir) golHazir.x = 1e9; }, cag(...a) { a.forEach((v, i) => CAGU[i] = v); }, sehir(x, z, h, m) { seh[0] = x; seh[1] = z; seh[2] = h; seh[3] = m; }, kur, Orgu, renk, yukle, kalite, kamera, basla, sabitler, su, hareketBasla, hareket, yerGolge, gok, lambaYukle, haleler, izEkle, izCiz, tozlar, elde, ekrana, kureGor, boyut(w, h) { W = w; H = h; }, cz, get iki() { return iki; } };
})(this);
