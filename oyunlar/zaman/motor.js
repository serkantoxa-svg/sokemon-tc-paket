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
    teker(x, y, z, R, w, N, dis = 1) { const h = (rr, xx) => Array.from({ length: N }, (_, j) => { const a = j / N * 6.2832; return [xx, y + Math.sin(a) * rr, z + Math.cos(a) * rr]; }), a = x - w / 2, b = x + w / 2, d = dis > 0 ? b : a; this.yuzey([h(R * .7, a), h(R * .95, a), h(R, a + w * .15), h(R, b - w * .15), h(R * .95, b), h(R * .7, b)], [30, 30, 33]); const s = dis > 0 ? 1 : -1, q = h(R * .72, d - .02 * s), k = h(R * .6, d - .05 * s); this.yuzey([q, k, k.map(() => [d - .03 * s, y, z])], [176, 180, 186], 17); this.yuzey([h(R * .2, d - .02 * s), h(.001, d + .005 * s)], [70, 74, 80], 17); }
    cubuk(a, b, k, r, m = 0, u = 0) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t = Math.abs(d[1]) > .9 * l ? [1, 0, 0] : [0, 1, 0]; let p = [d[1] * t[2] - d[2] * t[1], d[2] * t[0] - d[0] * t[2], d[0] * t[1] - d[1] * t[0]]; const pl = Math.hypot(...p); p = p.map(v => v / pl); const q = [d[1] * p[2] - d[2] * p[1], d[2] * p[0] - d[0] * p[2], d[0] * p[1] - d[1] * p[0]].map(v => v / l), h = c => Array.from({ length: 6 }, (_, j) => { const w = j / 6 * 6.2832; return c.map((v, i) => v + (p[i] * Math.cos(w) + q[i] * Math.sin(w)) * k); }); this.yuzey([h(a), h(b)], r, m, u); }
    koni(x, y, z, r0, r1, h, n, r, m = 0, u = 0) {
      r = R_(r); const h2 = (yy, k) => Array.from({ length: n }, (_, j) => { const a = j / n * 6.2832; return [x + Math.cos(a) * k, yy, z + Math.sin(a) * k]; }); this.yuzey([h2(y, r0), h2(y + h, Math.max(r1, .002))], r, m, u); if (r1 > .01) { const t = h2(y + h, r1); for (let i = 0; i < n; i++) this.uc([x, y + h, z], t[(i + 1) % n], t[i], r, m, u); }
    }
    top(x, y, z, r, c, m = 0, u = 0) { this.kure(x, y, z, r, r, r, 12, 8, c, m, u); }
    ekle(o, x, y, z, yon, b = []) { const c = Math.cos(yon), s = Math.sin(yon), v = o.v, n0 = this.n; for (let k = 0; k < v.length; k += 11) { let m = v[k + 10], r = [v[k + 7], v[k + 8], v[k + 9]]; if ((m > 9 && m < 15) || m === 20) { const q = b[m === 20 ? 0 : m - 10] || [255, 255, 255]; r = r.map((e, i) => e * q[i] / 255); m = m === 20 ? 17 : 0; } this.v.push(v[k] * c - v[k + 2] * s + x, v[k + 1] + y, v[k] * s + v[k + 2] * c + z, v[k + 3] * c - v[k + 5] * s, v[k + 4], v[k + 3] * s + v[k + 5] * c, 0, ...r, m); } for (const i of o.i) this.i.push(n0 + i); this.n += o.n; }
  }

  let gl, iki = false, P1, P2, P3, PG, PY, PL, W = 1, H = 1, dortgen, doku, golT, golF, golB = 0, lambaB = null, lambaN = 0; const cz = { cag: 0, ucgen: 0, golge: 0 };
  const ORTAK = `precision highp float;uniform vec3 uGoz,uGunes,uIsik,uOrt,uSis,uTepe;uniform vec4 uSeh;uniform float uGece,uZaman,uSisK,uDon,uIc;uniform sampler2D uDok;
    vec3 bitir(vec3 c){c=max(c,0.);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=sqrt(clamp(c,0.,1.));float g=dot(c,vec3(.3,.58,.12));c=mix(vec3(g),c,1.12);return mix(c,vec3(g*.80,g*.97,g*1.14),uDon);}
    vec3 gokR(vec3 d){float h=clamp(d.y,0.,1.);return mix(uSis,uTepe,1.-exp(-h*3.6));}
    float zar(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`;
  const FRAG = ORTAK + `varying vec3 vP,vN,vL;varying vec4 vR;varying float vU;uniform float uParla;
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
    float kn(float a,float b,float x,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}
    void main(){vec3 n=normalize(vN),V=uGoz-vP;float u=length(V);V/=u;vec3 c=vR.rgb*vR.rgb;float m=floor(vR.a*255.+.5),par=0.,al=1.,ao=1.;vec3 ek=vec3(0.);float ekk=0.;
      vec2 uv=abs(n.y)>.6?vL.xz:abs(n.x)>.6?vL.zy:vL.xy;vec4 d=texture2D(uDok,uv*.23);float yakin=smoothstep(140.,30.,u);
      if(m<.5)c*=.84+.32*d.r;
      else if(m==1.||m==18.||m==19.){if(abs(n.y)<.5){float yy=vP.y-.4;vec2 g=m==18.?vec2(uv.x/1.7,yy/3.2):vec2(uv.x/3.,yy/3.2),k=floor(g),f=fract(g),w=max(fwidth(g),.004);float yk=1.-smoothstep(.25,.7,max(w.x,w.y));
          float x0=m==18.?.04:.21,y0=m==18.?.16:.29,y1=m==18.?.97:.83;float cam=kn(x0,1.-x0,f.x,w.x)*kn(y0,y1,f.y,w.y),cer=kn(x0-.045,1.045-x0,f.x,w.x)*kn(y0-.05,y1+.04,f.y,w.y)-cam;
          float ort=(1.-2.*x0)*(y1-y0);cam=mix(ort,cam,yk);cer=mix(.08,cer,yk);float z=zar(k+floor(vR.rg*37.)+abs(n.x)*7.);
          if(m==19.)c*=.5+.72*d.b;else c*=.84+.32*d.r;c*=1.-.16*kn(-.02,.055,f.y,w.y)*yk;c*=1.-.35*cer*0.;c=mix(c,vec3(.72,.70,.66),cer*(m==18.?.25:.8));
          vec3 R=reflect(-V,n);R.y=abs(R.y);float fr=.16+.84*pow(1.-max(dot(n,V),0.),4.);vec3 ic=mix(vec3(.018,.026,.036),vec3(.30,.26,.20)*(.25+.75*max(uGunes.y,0.)),step(.62,z)*step(.5+.4*fract(z*7.),f.y)*yk);
          vec3 yan=gokR(R)*(m==18.?.95:.75)*(.8+.35*texture2D(uDok,R.xz/(R.y+.35)*.16+z*.02).a);yan+=uIsik*pow(max(dot(reflect(-V,n),uGunes),0.),180.)*2.;vec3 cc=mix(ic,yan,m==18.?min(1.,fr+.32):fr+.1);cc*=1.-.45*smoothstep(y1-.1,y1,f.y)*yk;c=mix(c,vec3(0.),cam);ek+=cc*cam;
          float yan2=step(m==18.?.6:.58,z)*uGece*cam;ek+=yan2*mix(vec3(1.5,.92,.42),vec3(1.1,1.05,.85),step(.8,fract(z*13.)))*(.35+.65*fract(z*29.));}
        else c*=.7+.5*d.r;}
      else if(m==2.){vec2 q=vP.xz;vec3 a=texture2D(uDok,q*.021+uZaman*vec2(.008,.005)).rga,b=texture2D(uDok,q*.057-uZaman*vec2(.011,-.007)).rga;vec2 e=(a.xz+b.xz-1.);float yk=smoothstep(420.,20.,u);n=normalize(vec3(e.x*.42*yk+.0001,1.,e.y*.42*yk));float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.);vec3 R=reflect(-V,n);R.y=abs(R.y);
        float de=clamp(vU,0.,1.);vec3 su=mix(vec3(.09,.42,.42),vec3(.008,.075,.13),smoothstep(0.,.8,de))*(uOrt+uIsik*max(uGunes.y,0.)*.55);float kop=smoothstep(.10,.0,de-(b.z-.5)*.16-.02*sin(uZaman*1.2+q.x*.1))*.75*step(.0005,de);
        ek=mix(su,gokR(R),fr)+uIsik*pow(max(dot(R,uGunes),0.),240.)*3.5;ek=mix(ek,vec3(.8)*(uOrt+uIsik*.6),kop);c=vec3(0.);al=mix(mix(.55,.97,smoothstep(0.,.45,de)),1.,max(fr,kop));}
      else if(m==3.){ekk=.75+.25*uGece;ek=c*mix(1.1,2.4,uGece);c*=1.-ekk*.6;}
      else if(m==4.){float l=texture2D(uDok,uv*.017).a;c*=(.62+.62*d.r)*(.74+.5*l);par=.05;}
      else if(m==5.){vec4 e=texture2D(uDok,uv*.027);float ot=abs(vP.x)<0.?1.:clamp(vU*1.01,0.,1.);if(vL.y>.1&&vU==0.&&uSeh.z>0.&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z)ot=1.;vec3 cc=c*(.42+.95*mix(.5,d.g,yakin))*(.66+.7*e.a);cc=mix(cc,cc*vec3(1.4,1.1,.55),smoothstep(.45,.75,e.g)*.45);c=mix(c*(.74+.3*d.r+.22*e.a),cc,ot);}
      else if(m==6.){vec2 g=uv/1.2,f=abs(fract(g)-.5),w=max(fwidth(g),.003);float yk=1.-smoothstep(.12,.5,max(w.x,w.y));c*=(.8+.3*d.r)*(1.-.09*zar(floor(g))*yk);c*=1.-.32*yk*max(smoothstep(.485-w.x,.5,f.x),smoothstep(.485-w.y,.5,f.y));}
      else if(m==7.)c*=.5+.72*d.b;
      else if(m==8.){vec2 g=vec2(abs(n.x)>.5?vL.z:vL.x,vL.y*2.)*vec2(3.2,2.4),f=fract(g);float yk=yakin;c*=mix(.9,(.62+.5*sin(f.x*3.14))*(.7+.4*f.y),yk)*(.8+.4*d.r);}
      else if(m==15.){c*=.55+.95*d.g;c+=c*uIsik*.12*pow(max(dot(-V,uGunes),0.),3.);}
      else if(m==16.)c*=.62+.68*texture2D(uDok,uv*vec2(.06,.9)).r;
      else if(m==17.){par=1.;}
      float ic=uIc;float yuk=vP.y;if(abs(n.y)<.7&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z+6.)ao=mix(.6,1.,smoothstep(-.1,2.4,yuk));
      float gg=golge(),L=max(dot(n,uGunes),0.);if(m==15.)L=L*.75+.18;L*=gg;vec3 hem=mix(uOrt*vec3(.62,.55,.46),uOrt,n.y*.5+.5);vec3 s=c*(hem*ao+uIsik*L);
      s+=c*ic*vec3(.95,.80,.60)*(.55+.45*n.y);
      if(uGece>.02&&max(abs(vP.x-uSeh.x),abs(vP.z-uSeh.y))<uSeh.z+3.){vec2 q=vP.xz-uSeh.xy,r=abs(mod(q+uSeh.z,60.)-30.);vec2 a=vec2(min(r.x,abs(r.x-23.4)),abs(r.y-23.4));if(uSeh.w>.5&&max(abs(q.x),abs(q.y))<54.){vec2 t=abs(q);a=vec2(min(length(t-18.),min(length(t-vec2(48.,0.)),length(t-vec2(0.,48.)))),0.);}float h=4.6-vP.y,dd=dot(a,a)+h*h;float yon=clamp((n.y*h+1.5)/sqrt(dd+.1),.12,1.);s+=c*vec3(3.4,2.15,1.0)*uGece*yon*9./(6.+dd*1.5)*step(-.4,h);}
      if(par>0.){vec3 R=reflect(-V,n);float fr=par*(.05+.6*pow(1.-max(dot(n,V),0.),4.));vec3 y=gokR(vec3(R.x,abs(R.y),R.z));y*=R.y<0.?.35:1.;s=mix(s,y,fr*(1.-ic*.6))+uIsik*gg*par*(pow(max(dot(R,uGunes),0.),90.)*1.6+pow(max(dot(R,uGunes),0.),12.)*.08);}
      s+=ek;s+=uParla*vec3(.12,.42,.85)*(.35+.65*pow(1.-max(dot(n,V),0.),2.));
      float f=u*uSisK;f=1.-exp(-f*f);vec3 fc=uSis+uIsik*.22*pow(max(dot(-V,uGunes),0.),7.);s=mix(s,fc,f*(1.-ic*.5));al=max(al,f);
      gl_FragColor=vec4(bitir(s),al);}`;
  const V1 = `attribute vec3 aP;attribute vec4 aN,aR;uniform mat4 uVP,uGM;uniform float uZaman;varying vec3 vP,vN,vL;varying vec4 vR;varying float vU;uniform vec2 uKay;
    #ifdef IKI
    varying vec3 vG;
    #endif
    void main(){vP=aP;vL=aP;vN=aN.xyz;vR=aR;vU=aN.w;if(aN.w>0.&&floor(aR.a*255.+.5)==15.){float s=aN.w*127.;vP.x+=sin(uZaman*1.5+aP.x*.35+aP.z*.2)*.07*s;vP.z+=cos(uZaman*1.2+aP.z*.4)*.05*s;}
    #ifdef IKI
    vG=(uGM*vec4(vP+vN*.09,1.)).xyz*.5+.5;
    #endif
    gl_Position=uVP*vec4(vP,1.);}`.replace('vP=aP;', 'vP=aP;vP.xz+=uKay;');
  const UZUV = `uniform vec4 uK;uniform vec3 uS;uniform vec2 uYur;uniform float uYat;void yat(inout vec3 p,inout vec3 n){if(uYat>.5){p=vec3(p.x,.15-p.z,p.y-.9);n=vec3(n.x,-n.z,n.y);}}
    void don2(inout vec3 p,inout vec3 n,float y,float a){float s=sin(a),c=cos(a),q=p.y-y;p.yz=vec2(y+q*c-p.z*s,q*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
    void uzuv(float u,inout vec3 p,inout vec3 n){if(u<.5)return;float kol=(u<2.5||(u>4.5&&u<6.5))?1.:0.,sag=mod(u-1.,2.),y=(kol>.5)==(sag<.5)?1.:-1.,g=abs(uYur.y),sel=(uYur.y<0.&&kol>.5&&sag>.5)?1.:0.;if(uYur.y<0.)g=0.;
      if(u>4.5){if(kol>.5)don2(p,n,1.1,sel>.5?.35+.4*sin(uYur.x*3.):.16+g*(.9+.35*sin(uYur.x)*y));else don2(p,n,.47,-g*1.5*max(0.,cos(uYur.x)*y)-.03);}
      if(kol>.5)don2(p,n,1.36,sel>.5?2.5:sin(uYur.x)*g*y*.9);else don2(p,n,.86,sin(uYur.x)*g*y);}
    vec3 dunyaya(vec3 p){float s=sin(uK.w),c=cos(uK.w);return vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);}`;
  const V2 = `attribute vec3 aP;attribute vec4 aN,aR;uniform mat4 uVP,uGM;uniform vec3 uB[5];varying vec3 vP,vN,vL;varying vec4 vR;varying float vU;` + UZUV + `
    #ifdef IKI
    varying vec3 vG;
    #endif
    void main(){vec3 p=aP,n=aN.xyz;float m=floor(aR.a*255.+.5);vR=aR;vL=aP;vU=0.;uzuv(floor(aN.w*127.+.5),p,n);
      if(m>9.5&&(m<14.5||m>19.5)){int i=m>19.5?0:int(m-10.+.5);vec3 b=i==0?uB[0]:i==1?uB[1]:i==2?uB[2]:i==3?uB[3]:uB[4];vR=vec4(b*aR.rgb,m>19.5?17./255.:0.);}
      p*=uS;if(uYur.y!=0.)p.y+=abs(cos(uYur.x))*.03*min(1.,abs(uYur.y));yat(p,n);vP=dunyaya(p)+uK.xyz;vN=dunyaya(uYat>.5?n:n/uS);
      #ifdef IKI
      vG=(uGM*vec4(vP+normalize(vN)*.06,1.)).xyz*.5+.5;
      #endif
      gl_Position=uVP*vec4(vP,1.);}`;
  const VY = `attribute vec3 aP;attribute vec4 aN;uniform mat4 uVP;uniform vec3 uGunes;` + UZUV + `void main(){vec3 p=aP,n=aN.xyz;uzuv(floor(aN.w*127.+.5),p,n);p*=uS;yat(p,n);p=dunyaya(p);p.xz-=uGunes.xz/max(uGunes.y,.3)*p.y;p.y=.035;gl_Position=uVP*vec4(p+uK.xyz,1.);}`;
  const FY = `precision mediump float;uniform float uKoyu;void main(){gl_FragColor=vec4(0.,.01,.04,uKoyu);}`;
  const VG = `attribute vec3 aP;uniform mat4 uGM;uniform vec2 uKay;void main(){gl_Position=uGM*vec4(aP.x+uKay.x,aP.y,aP.z+uKay.y,1.);}`, FG = `precision mediump float;void main(){gl_FragColor=vec4(1.);}`;
  const V3 = `attribute vec2 aP;varying vec2 vQ;void main(){vQ=aP;gl_Position=vec4(aP,.99999,1.);}`;
  const F3 = ORTAK + `varying vec2 vQ;uniform vec3 uSag,uUst,uOn;uniform vec2 uAci;uniform float uYarik;
    void main(){vec3 d=normalize(uOn+uSag*vQ.x*uAci.x+uUst*vQ.y*uAci.y);vec3 c=gokR(d);float g=max(dot(d,uGunes),0.);
      if(uGece<.7)c+=uIsik*(pow(g,1400.)*9.+pow(g,60.)*.18+pow(g,7.)*.13);else c+=vec3(.9,1.,1.2)*(smoothstep(.9990,.9994,g)*1.6+pow(g,220.)*.12);
      if(d.y>.015){vec2 q=d.xz/(d.y+.09);vec2 k=q*.043+uZaman*.00035;float a=texture2D(uDok,k).a*.62+texture2D(uDok,k*2.7+.3).a*.38;float b=smoothstep(.50,.72,a)*smoothstep(.015,.2,d.y);float a2=texture2D(uDok,k+uGunes.xz*.012).a*.62+texture2D(uDok,k*2.7+.3+uGunes.xz*.03).a*.38;float is=clamp(.75+(a-a2)*5.,.35,1.35);vec3 bul=mix(uOrt*1.15+uIsik*.42*is,vec3(.018,.024,.045)*(.6+is),smoothstep(.6,1.,uGece));bul+=uIsik*pow(g,10.)*.35*(1.-b*.5);c=mix(c,mix(bul,uSis,smoothstep(.3,.02,d.y)*.7),b*.88);
        vec2 y=d.xz/(d.y+.5)*95.,i=floor(y);float z=zar(i);c+=step(.988,z)*smoothstep(.42,.05,length(fract(y)-.5))*uGece*uGece*(1.-b)*(.35+1.3*fract(z*91.))*(.75+.25*sin(uZaman*2.+z*90.));}
      if(uYarik>0.){vec3 k=normalize(vec3(0.,1.,-.55));float e=acos(clamp(dot(d,k),-1.,1.)),a=atan(d.x,d.z),z=uYarik*.62*(.72+.2*sin(a*5.+uZaman*.6)+.12*sin(a*11.-uZaman));float s=smoothstep(z,z*.35,e),kn=smoothstep(.09,.0,abs(e-z*.8));float t=texture2D(uDok,vec2(a*.32,e*1.2-uZaman*.05)).a;c=mix(c,vec3(.05,.006,.14)+vec3(.55,.09,1.1)*t*t*1.6,s);c+=vec3(.75,.35,1.5)*kn*.8;}
      gl_FragColor=vec4(bitir(c),1.);}`;
  const VL = `attribute vec3 aP;uniform mat4 uVP;uniform float uBoy;varying float vA;void main(){gl_Position=uVP*vec4(aP,1.);float w=gl_Position.w;gl_PointSize=clamp(uBoy/w,2.,220.);vA=smoothstep(330.,40.,w)*smoothstep(.5,5.,w);}`;
  const FL = `precision mediump float;varying float vA;uniform float uGece,uDon;void main(){float r=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-r);vec3 c=mix(vec3(1.,.72,.36),vec3(.7,.8,.95),uDon);gl_FragColor=vec4(c*(a*a*.42+pow(a,8.)*.6)*vA*uGece,1.);}`;
  function prog(v, f, ozn, ek = '') {
    const bas = iki ? ['#version 300 es\n#define attribute in\n#define varying out\n#define texture2D texture\n#define IKI 1\n' + ek, '#version 300 es\n#define varying in\n#define texture2D texture\n#define IKI 1\n' + ek + 'precision highp float;\nout highp vec4 cikR;\n#define gl_FragColor cikR\n'] : ['', '#extension GL_OES_standard_derivatives : enable\n'], p = gl.createProgram();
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
  function golgeKur(b) { if (!iki || golB === b) return; golB = b; golHazir = null; if (golT) gl.deleteTexture(golT); if (!golF) golF = gl.createFramebuffer(); if (!b) { golT = null; return; } golT = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, golT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, b, b, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, golF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, golT, 0); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { golT = null; golB = 0; } gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); }
  let PA, PB, bos;
  function kur(tuval) {
    const o = { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }; gl = tuval.getContext('webgl2', o); iki = !!gl; if (!gl) { gl = tuval.getContext('webgl', o); if (gl) gl.getExtension('OES_standard_derivatives'); } if (!gl) throw Error('Bu cihaz 3D çizimi desteklemiyor.');
    const oz = ['aP', 'aN', 'aR']; PA = [prog(V1, FRAG, oz), iki ? prog(V1, FRAG, oz, '#define YUMUSAK 1\n') : null]; PB = [prog(V2, FRAG, oz), iki ? prog(V2, FRAG, oz, '#define YUMUSAK 1\n') : null]; P3 = prog(V3, F3, ['aP']); PG = prog(VG, FG, ['aP']); PY = prog(VY, FY, ['aP', 'aN']); PL = prog(VL, FL, ['aP']); kalite(1);
    dortgen = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, dortgen); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); dokuKur(); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.depthFunc(gl.LEQUAL); return gl;
  }
  function kalite(k) { const y = iki && k > 1 ? 1 : 0; P1 = PA[y]; P2 = PB[y]; golgeKur([1024, 1536, 2048][k]); if (iki && !bos) { bos = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, bos); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, 1, 1, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.activeTexture(gl.TEXTURE0); } }
  function yukle(o) {
    const ox = Math.round(o.v[0] / BOL_) * BOL_, oz = Math.round(o.v[2] / BOL_) * BOL_, b = new ArrayBuffer(o.n * 20), f = new Float32Array(b), s = new Int8Array(b), u = new Uint8Array(b), mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], v = o.v;
    for (let i = 0; i < o.n; i++) { const k = i * 11; for (let j = 0; j < 3; j++) { const q = v[k + j]; f[i * 5 + j] = j === 0 ? q - ox : j === 2 ? q - oz : q; if (q < mn[j]) mn[j] = q; if (q > mx[j]) mx[j] = q; s[i * 20 + 12 + j] = Math.round(v[k + 3 + j] * 127); u[i * 20 + 16 + j] = Math.max(0, Math.min(255, v[k + 7 + j])); } s[i * 20 + 15] = v[k + 6]; u[i * 20 + 19] = v[k + 10]; }
    const vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, b, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); if (o.n > 65535) throw Error('örgü çok büyük: ' + o.n); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(o.i), gl.STATIC_DRAW); return { vb, ib, n: o.i.length, mn, mx, ox, oz };
  }
  const bagla = m => { gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 20, 12); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 20, 16); };
  const ozAc = (a, b, c) => { for (const [i, v] of [[0, a], [1, b], [2, c]]) v ? gl.enableVertexAttribArray(i) : gl.disableVertexAttribArray(i); };
  // ---------- kamera ----------
  const BOL_ = 4800, K0 = [0, 0], VP = new Float32Array(16), PR = new Float32Array(16), duz = Array.from({ length: 6 }, () => new Float32Array(4)); let K = null;
  function kamera(x, y, z, yon, egim, aci) {
    const kx = Math.round(x / BOL_) * BOL_, kz = Math.round(z / BOL_) * BOL_; if (Math.abs(x - K0[0]) > 2900 || Math.abs(z - K0[1]) > 2900) { K0[0] = kx; K0[1] = kz; golHazir = null; lambaYukle(lambaL); } x -= K0[0]; z -= K0[1];
    const cy = Math.cos(yon), sy = Math.sin(yon), ce = Math.cos(egim), se = Math.sin(egim), on = [sy * ce, se, -cy * ce], sag = [cy, 0, sy], ust = [-sy * se, ce, cy * se], f = 1 / Math.tan(aci / 2), as = W / H, n = .12, u = 1300, A = (u + n) / (n - u), B = 2 * u * n / (n - u), d = a => -(a[0] * x + a[1] * y + a[2] * z);
    for (let i = 0; i < 3; i++) { VP[i * 4] = sag[i] * f / as; VP[i * 4 + 1] = ust[i] * f; VP[i * 4 + 2] = -on[i] * A; VP[i * 4 + 3] = on[i]; } VP[12] = d(sag) * f / as; VP[13] = d(ust) * f; VP[14] = -d(on) * A + B; VP[15] = d(on); PR.fill(0); const f2 = 1 / Math.tan(.55); PR[0] = f2 / as; PR[5] = f2; PR[10] = A; PR[11] = -1; PR[14] = B;
    for (let i = 0; i < 3; i++) for (let s = 0; s < 2; s++) { const p = duz[i * 2 + s], t = s ? -1 : 1; for (let j = 0; j < 4; j++) p[j] = VP[j * 4 + 3] + t * VP[j * 4 + i]; } K = { x, y, z, on, sag, ust, aci: [as / f, 1 / f] };
  }
  const gorunur = (mn, mx) => { for (const p of duz) if (p[0] * ((p[0] > 0 ? mx[0] : mn[0]) - K0[0]) + p[1] * (p[1] > 0 ? mx[1] : mn[1]) + p[2] * ((p[2] > 0 ? mx[2] : mn[2]) - K0[1]) + p[3] < 0) return false; return true; }, kureGor = (x, y, z, r) => { x -= K0[0]; z -= K0[1]; for (const p of duz) if (p[0] * x + p[1] * y + p[2] * z + p[3] < -r * Math.hypot(p[0], p[1], p[2])) return false; return true; };
  const ekrana = (x, y, z) => { x -= K0[0]; z -= K0[1]; const w = VP[3] * x + VP[7] * y + VP[11] * z + VP[15]; if (w <= .1) return null; return [(VP[0] * x + VP[4] * y + VP[8] * z + VP[12]) / w * .5 + .5, .5 - (VP[1] * x + VP[5] * y + VP[9] * z + VP[13]) / w * .5, w]; };
  // ---------- güneş gölgesi: yalnızca oyuncu ilerleyince ya da güneş dönünce yeniden çizilir ----------
  const GM = new Float32Array(16); let golHazir = null, isik = null;
  function golgeCiz(l, g2) {
    if (!golT) return; const R = 105, X = K.x + K.on[0] * 38, Zz = K.z + K.on[2] * 38, e = golHazir; if (e && Math.hypot(X - e.x, Zz - e.z) < 14 && Math.abs(K.y - e.y) < 25 && g2[0] * e.g[0] + g2[1] * e.g[1] + g2[2] * e.g[2] > .999985) return; golHazir = { x: X, z: Zz, y: K.y, g: g2.slice() };
    const L = g2; let sx = L[2], sz = -L[0]; const q = Math.hypot(sx, sz) || 1; sx /= q; sz /= q; const S = [sx, 0, sz], U = [L[1] * S[2] - L[2] * S[1], L[2] * S[0] - L[0] * S[2], L[0] * S[1] - L[1] * S[0]], D = 260, tx = 2 * R / golB, nk = v => v[0] * X + v[2] * Zz, cs = Math.round(nk(S) / tx) * tx, cu = Math.round(nk(U) / tx) * tx, cl = nk(L);
    for (let i = 0; i < 3; i++) { GM[i * 4] = S[i] / R; GM[i * 4 + 1] = U[i] / R; GM[i * 4 + 2] = -L[i] / D; GM[i * 4 + 3] = 0; } GM[12] = -cs / R; GM[13] = -cu / R; GM[14] = cl / D; GM[15] = 1;
    gl.bindFramebuffer(gl.FRAMEBUFFER, golF); gl.viewport(0, 0, golB, golB); gl.colorMask(false, false, false, false); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(PG.p); gl.uniformMatrix4fv(PG.uGM, false, GM); ozAc(1, 0, 0); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.6, 3); cz.golge++;
    for (const m of l) { const a = [(m.mn[0] + m.mx[0]) / 2 - K0[0], (m.mn[1] + m.mx[1]) / 2, (m.mn[2] + m.mx[2]) / 2 - K0[1]], h = [(m.mx[0] - m.mn[0]) / 2, (m.mx[1] - m.mn[1]) / 2, (m.mx[2] - m.mn[2]) / 2], dis = (V, c) => Math.abs(V[0] * a[0] + V[1] * a[1] + V[2] * a[2] - c) > R + Math.abs(V[0]) * h[0] + Math.abs(V[1]) * h[1] + Math.abs(V[2]) * h[2]; if (dis(S, cs) || dis(U, cu)) continue; gl.uniform2f(PG.uKay, m.ox - K0[0], m.oz - K0[1]); gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.colorMask(true, true, true, true); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function ortak(P) {
    gl.useProgram(P.p); const f = (a, v) => { if (P[a]) gl.uniform1f(P[a], v); }, v3 = (a, v) => { if (P[a]) gl.uniform3fv(P[a], v); }; if (P.uGoz) gl.uniform3f(P.uGoz, K.x, K.y, K.z); v3('uGunes', isik.gunes); v3('uSis', isik.sis); v3('uTepe', isik.tepe); v3('uIsik', isik.isik); v3('uOrt', isik.ort); if (P.uSeh) gl.uniform4f(P.uSeh, seh[0] - K0[0], seh[1] - K0[1], seh[2], seh[3]); f('uGece', isik.gece); f('uDon', isik.don || 0); f('uZaman', isik.zaman); f('uSisK', isik.sisK); f('uParla', 0); f('uIc', isik.ic || 0); if (P.uVP) gl.uniformMatrix4fv(P.uVP, false, VP);
    if (P.uDok) gl.uniform1i(P.uDok, 0); if (iki && P.uGol) { gl.uniform1i(P.uGol, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, golT || bos); gl.activeTexture(gl.TEXTURE0); gl.uniform2f(P.uGolV, golT && golHazir ? 1 : 0, 1.1 / (golB || 1)); gl.uniformMatrix4fv(P.uGM, false, GM); } gl.bindTexture(gl.TEXTURE_2D, doku);
  }
  function basla(i, l) { isik = i; cz.cag = cz.ucgen = 0; if (l) golgeCiz(l, i.gunes); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); ozAc(1, 1, 1); }
  function sabitler(l, uzak) { ortak(P1); ozAc(1, 1, 1); for (const m of l) { const X = K.x + K0[0], Zz = K.z + K0[1], dx = Math.max(m.mn[0] - X, 0, X - m.mx[0]), dz = Math.max(m.mn[2] - Zz, 0, Zz - m.mx[2]); m.uz = dx * dx + dz * dz; } if (l.length > 1) l.sort((a, b) => a.uz - b.uz); for (const m of l) { if (m.uz > uzak * uzak * (m.ince ? .13 : 1) || !gorunur(m.mn, m.mx)) continue; bagla(m); gl.uniform2f(P1.uKay, m.ox - K0[0], m.oz - K0[1]); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); cz.cag++; cz.ucgen += m.n / 3; } }
  function su(l) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); sabitler(l, 9999); gl.disable(gl.BLEND); }
  const seh = [0, 0, 240, 1]; let sonM = null; const boya = new Float32Array(15).fill(1), kuyruk = [];
  function hareketBasla() { ortak(P2); ozAc(1, 1, 1); sonM = null; kuyruk.length = 0; }
  const yerles = (P, x, y, z, yon, o) => { const s = o.s || 1; gl.uniform4f(P.uK, x, y, z, yon); if (Array.isArray(s)) gl.uniform3f(P.uS, s[0], s[1], s[2]); else gl.uniform3f(P.uS, s, s, s); gl.uniform2f(P.uYur, o.faz || 0, o.yat ? 0 : o.adim || 0); gl.uniform1f(P.uYat, o.yat ? 1 : 0); };
  function hareket(m, x, y, z, yon, o = {}, el = 0) {
    if (!el) { x -= K0[0]; z -= K0[1]; }
    if (sonM !== m) { bagla(m); sonM = m; } yerles(P2, x, y, z, yon, o); if (o.b) { boya.fill(1); for (let i = 0; i < o.b.length; i++) for (let j = 0; j < 3; j++) boya[i * 3 + j] = o.b[i][j] / 255; gl.uniform3fv(P2.uB, boya); } gl.uniform1f(P2.uParla, o.parla || 0); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); cz.cag++; cz.ucgen += m.n / 3; if (o.golge) kuyruk.push([o.golge === true ? m : o.golge, x, o.gy ?? y, z, yon, o]);
  }
  function yerGolge(koyu) { // hareketlilerin yere düşen gölgesi
    if (!kuyruk.length || koyu < .03) return; gl.useProgram(PY.p); gl.uniformMatrix4fv(PY.uVP, false, VP); gl.uniform3fv(PY.uGunes, isik.gunes); gl.uniform1f(PY.uKoyu, koyu); ozAc(1, 1, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -2); sonM = null;
    for (const [m, x, y, z, yon, o] of kuyruk) { if (sonM !== m) { bagla(m); sonM = m; } yerles(PY, x, y, z, yon, o); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); cz.cag++; cz.ucgen += m.n / 3; } gl.disable(gl.POLYGON_OFFSET_FILL); gl.enable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.STENCIL_TEST); gl.disable(gl.BLEND);
  }
  function gok(yarik) { ortak(P3); gl.uniform3fv(P3.uSag, K.sag); gl.uniform3fv(P3.uUst, K.ust); gl.uniform3fv(P3.uOn, K.on); gl.uniform2fv(P3.uAci, K.aci); gl.uniform1f(P3.uYarik, yarik); gl.bindBuffer(gl.ARRAY_BUFFER, dortgen); ozAc(1, 0, 0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); cz.cag++; }
  let lambaL = []; function lambaYukle(l) { lambaL = l; if (!lambaB) lambaB = gl.createBuffer(); lambaN = l.length; gl.bindBuffer(gl.ARRAY_BUFFER, lambaB); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(l.flatMap(p => [p[0] - K0[0], p[1], p[2] - K0[1]])), gl.STATIC_DRAW); }
  function haleler() { if (!lambaN || isik.gece < .05) return; gl.useProgram(PL.p); gl.uniformMatrix4fv(PL.uVP, false, VP); gl.uniform1f(PL.uBoy, H * 2.6); gl.uniform1f(PL.uGece, isik.gece); gl.uniform1f(PL.uDon, isik.don || 0); gl.bindBuffer(gl.ARRAY_BUFFER, lambaB); ozAc(1, 0, 0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.drawArrays(gl.POINTS, 0, lambaN); gl.depthMask(true); gl.disable(gl.BLEND); cz.cag++; }
  function elde(m, x, y, z, yon, o = {}) { const g3 = isik.gunes, d = v => v[0] * g3[0] + v[1] * g3[1] + v[2] * g3[2]; ortak(P2); ozAc(1, 1, 1); gl.uniformMatrix4fv(P2.uVP, false, PR); gl.uniform3f(P2.uGoz, 0, 0, 0); gl.uniform3f(P2.uGunes, d(K.sag), Math.max(.35, d(K.ust)), -d(K.on)); gl.uniform1f(P2.uSisK, 0); if (iki) gl.uniform2f(P2.uGolV, 0, 0); gl.uniform1f(P2.uGece, 0); gl.clear(gl.DEPTH_BUFFER_BIT); sonM = null; hareket(m, x, y, z, yon, o, 1); }
  g.MOTOR = { sil(m) { gl.deleteBuffer(m.vb); gl.deleteBuffer(m.ib); }, golgeYenile() { if (golHazir) golHazir.x = 1e9; }, sehir(x, z, h, m) { seh[0] = x; seh[1] = z; seh[2] = h; seh[3] = m; }, kur, Orgu, renk, yukle, kalite, kamera, basla, sabitler, su, hareketBasla, hareket, yerGolge, gok, lambaYukle, haleler, elde, ekrana, kureGor, boyut(w, h) { W = w; H = h; }, cz, get iki() { return iki; } };
})(this);
