/* Concept v3 hero (Olga 07.12): «Полосы + диагональ» — built by tools/v3-hero-combo.js from drafts/v3-hero-bg/rflag-x.js */
/* DRAFT copy of publish/rids-concept-v3/rflag.js for the «Вариант 1» refinements (Olga 04.12): same flag, colour, depth and
   motion, with switchable surfaces — window.RFX_SET(name): now | silk | waves | breath | silkpulse | diag | combo.
   Extra uniforms (0 = the original): SILK (no ribs, silk folds and weave), SOFT (wide soft waves), PULSE (rare warm/cool
   impulses), DIAG (waves and folds along the 45° diagonal of the logo).
   Concept v3: the ribbed glass "waving flag" (variant 7).
   The hero gets the live animation; the turquoise-blue blocks get a still frame of the same flag. */
(function(){
var FS=`precision highp float;
uniform vec2 R;uniform float T,RW,DPR,WID,ECHO,AMP,MAG,SPD,STR,REL,FLG,FLAT,BOOST,DEEP,DEPTH,SILK,SOFT,PULSE,DIAG,SAW,GRAIN;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
/* the v2 hero background, p in pixels, y down */
vec3 v2(vec2 p){
 vec2 d=vec2(.788,.616);float L=abs(R.x*d.x)+abs(R.y*d.y);
 float t=dot(p-R*.5,d)/L+.5;
 vec3 c=mix(vec3(.071,.655,.592),vec3(.043,.498,.525),smoothstep(0.,.32,t));
 c=mix(c,vec3(.039,.306,.467),smoothstep(.32,.70,t));
 c=mix(c,vec3(.027,.173,.294),smoothstep(.70,1.,t));
 vec2 q=(p/R-vec2(.66,.46))/vec2(.42,.60);float r=length(q);
 c=mix(c,vec3(.173,.839,.753),.28*max(0.,1.-r/.7));
 vec2 v=(p/R-vec2(.55,.45))/vec2(1.3,1.1);float rv=length(v);
 c=mix(c,vec3(.012,.078,.149),.45*smoothstep(.52,1.,rv));
 /* DEEP: the corners sink into a deep blue for more depth and contrast */
 vec2 dq=(p/R-vec2(.5,.48))/vec2(.5,.52);float dr=length(dq);
 c=mix(c,vec3(.016,.07,.19),DEEP*.78*smoothstep(.62,1.38,dr));
 /* DEPTH: less saturated, darker, the left edge deeper */
 c=mix(c,vec3(dot(c,vec3(.30,.56,.14))),DEPTH*.30);
 c*=1.-DEPTH*.14;
 c*=1.-DEPTH*.20*(1.-smoothstep(0.,.6,p.x/R.x));
 return c;}
/* the wave: bands running down, tilted like the reference (rising to the right) */
float wave(vec2 n,float t){
 float c=mix(-.50*n.x,-n.x*R.x/R.y*.62,DIAG)+AMP*sin(n.x*4.2+.6);
 c+=FLG*(.07*sin(n.x*6.5-t*.9)+.03*sin(n.x*11.-t*1.4))*(.3+.7*n.x);
 float ph=(n.y-c)*4.4-t*SPD;
 float s=.5+.5*sin(ph);
 float w=pow(s,WID);
 float e=pow(.5+.5*sin(ph+1.1),WID*1.6)*ECHO;
 return w+e;}
void main(){
 vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float t=T;
 float w=RW*DPR;
 float xw=fc.x+w*.22*sin(fc.x/w*.41)+w*.14*sin(fc.x/w*.13+1.);
 float i=floor(xw/w),u=fract(xw/w);
 float xs=(i+.5)*w+(u-.5)*w*MAG;
 float ys=fc.y+(h1(i)-.5)*w*.5*REL;
 /* FLAT: the same colour, folds and light, without the ribs */
 if(FLAT>.5||SILK>.5){xs=fc.x;ys=fc.y;u=.5;}
 ys+=FLG*R.y*.035*sin(xs/R.x*6.5-t*.9)*(.3+.7*xs/R.x);
 vec2 sp=vec2(xs,ys);
 vec3 col=v2(sp);
 /* flag folds: broad diagonal light and shade, growing toward the free edge */
 vec2 nn=sp/R;float fph=mix(nn.x*6.5-nn.y*1.6,(nn.x*R.x/R.y+nn.y)*3.6,DIAG)-t*.9;
 float fold=sin(fph)*(.35+.65*nn.x);
 col*=1.+FLG*(.16*fold);
 col=mix(col,col*vec3(.86,.93,1.05),FLG*.5*max(0.,-fold));
 /* SILK: softer second fold, a turquoise sheen on the lit side, the fine plain weave of the cloth */
 float fold2=sin(fph*.47+1.3+nn.y*2.)*.6;
 float TX=max(SILK,GRAIN); /* GRAIN: the silk sheen and weave on any surface, without removing the stripes */
 col*=1.+TX*.09*fold2;
 col=mix(col,vec3(.42,.86,.80),TX*.16*max(0.,fold)*(.4+.6*nn.x));
 float cell=1.6*DPR,wv=mod(floor(fc.x/cell)+floor(fc.y/cell),2.);
 col*=1.+TX*(wv-.5)*.07;
 /* PULSE: now and then a warm and a cool impulse run across the cloth along the folds, lighting them up and fading */
 float pa=fract(t/9.),pb=fract(t/9.+.5);
 float along=mix(nn.x*1.25+(1.-nn.y)*.35,(nn.x*R.x/R.y+(1.-nn.y))*.62,DIAG);
 /* Olga 07.12: the impulse runs its whole way and leaves past the far corner — the path is measured on this screen
    (its far end plus a margin of more than three band widths), so it never switches off while still on screen */
 float aEnd=mix(1.6,(R.x/R.y+1.)*.62,DIAG)+.6,aLen=aEnd+.6;
 float gA=exp(-pow((along-(pa*aLen-.6))/.17,2.)),gB=exp(-pow((along-(pb*aLen-.6))/.17,2.));
 float lit=.45+.55*max(0.,fold);
 col=mix(col,vec3(.93,.60,.30),PULSE*.34*gA*lit);
 col=mix(col,vec3(.40,.52,.95),PULSE*.32*gB*lit);
 float W=wave(sp/R,t);
 float nx=(u-.5)*2.;
 float lens=sqrt(max(0.,1.-nx*nx));
 float edge=smoothstep(0.,.05+.22*SOFT,u)*smoothstep(1.,.95-.22*SOFT,u);
 /* relief: rounded rib, a groove between ribs, the right side in shadow */
 col*=mix(1.,.80+.26*lens,REL);
 col*=mix(1.,.66+.34*edge,REL);
 col*=1.-.14*REL*smoothstep(.55,1.,u);
 /* light of the wave rides the ribs: strongest on each rib's rounded face */
 vec3 glow=mix(vec3(.30,.86,.78),vec3(.40,.70,.72),DEPTH);
 col=mix(col,glow,clamp(W*STR*(.35+.65*lens),0.,.6+.2*BOOST));
 /* SAW: flat stripes with a small step at each joint (a notch, not a rounded rib): the face brightens gently across,
    a thin shadow just after the step, a hairline of light just before it */
 col*=1.+SAW*(u-.5)*.10;
 col*=1.-SAW*.13*smoothstep(.05,0.,u);
 col+=vec3(.30,.70,.66)*SAW*.035*smoothstep(.965,1.,u);
 float spec=exp(-pow((u-.27-.08*SOFT)/(.06+.12*SOFT),2.));
 col+=vec3(.55,.95,.90)*spec*(.02+.14*W)*REL;
 float rim=exp(-pow((u-.06)/.03,2.));col+=vec3(.4,.9,.85)*rim*.05*W*REL;
 col+=vec3(.45,.95,.88)*W*W*.10*BOOST*(.4+.6*lens);
 col=min(col,vec3(.62,.93,.88)+vec3(.12,.05,.07)*BOOST);
 col+=(h2(fc+fract(t))-.5)/255.;
 gl_FragColor=vec4(col,1.);}`;
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
/* soft relief: the ribs only hint at the glass, the colour depth and the light carry the picture */
/* ribs 32 px everywhere — variant 1 «рёбра ×2», approved by the client (Olga 01.12); DEPTH: closer to the v2 hero */
var P={WID:8,ECHO:.2,AMP:.05,MAG:-1.2,SPD:.7,STR:.34,REL:.38,FLG:1.6,BOOST:0,DEEP:0,DEPTH:0,SILK:0,SOFT:0,PULSE:0,DIAG:0,SAW:0,GRAIN:0},RIB=32,STILL_T=1.2;
/* a page may make the hero light brighter: window.RFLAG_HERO={STR:..,BOOST:..} set before this script */
if(window.RFLAG_HERO)for(var hk in window.RFLAG_HERO)P[hk]=window.RFLAG_HERO[hk];
/* blocks carry text on top: the same pattern with quieter light and relief, so white text stays readable */
var PS={WID:8,ECHO:.2,AMP:.05,MAG:-1.0,SPD:.7,STR:.16,REL:.20,FLG:1.6,BOOST:0,DEEP:0,DEPTH:1,SILK:0,SOFT:0,PULSE:0,DIAG:0,SAW:0,GRAIN:0};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function prog(gl,PP){
 function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x}
 var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);
 var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 var al=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
  var U={};['R','T','RW','DPR','FLAT'].concat(Object.keys(PP)).forEach(function(n){U[n]=gl.getUniformLocation(p,n)});
 for(var k in PP)gl.uniform1f(U[k],PP[k]);
 return U}
function frame(gl,U,W,H,cssW,dpr,t){
 gl.viewport(0,0,W,H);gl.uniform2f(U.R,W,H);gl.uniform1f(U.T,t);gl.uniform1f(U.DPR,dpr);
 gl.uniform1f(U.RW,U.__rib||RIB);gl.drawArrays(gl.TRIANGLES,0,3)}

/* 1. the hero: live flag */
var cv=document.getElementById('rflag');
if(cv){var gl=cv.getContext('webgl',{antialias:false,alpha:false});var U=gl&&prog(gl,P);
 if(U){var vis=true,run=false,t0=performance.now();
  var draw=function(now){var dpr=Math.min(window.devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight,W=Math.round(w*dpr),H=Math.round(h*dpr);
   if(!W||!H)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
   frame(gl,U,W,H,w,dpr,RM?STILL_T:STILL_T+(now-t0)/1000)};
  var loop=function(now){if(!vis||document.hidden){run=false;return}draw(now);requestAnimationFrame(loop)};
  var go=function(){if(RM){draw(performance.now());return}if(!run&&vis&&!document.hidden){run=true;requestAnimationFrame(loop)}};
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;go()}).observe(cv);
  document.addEventListener('visibilitychange',go);
  addEventListener('resize',function(){draw(performance.now())});
  draw(performance.now());cv.classList.add('on');go();
  /* surfaces for the comparison page: each is the original hero parameters plus a few changes */
  var BASEP={};for(var bk in P)BASEP[bk]=P[bk];
  var SURF={now:{},
   silk:{SILK:1,FLG:1.9},
   waves:{SOFT:1,MAG:-.45,REL:.5,rib:150},
   breath:{FLAT:1,REL:0,FLG:.75,WID:3,ECHO:.1,STR:.28},
   silkpulse:{SILK:1,FLG:1.9,PULSE:1},
   diag:{SILK:1,FLG:1.9,PULSE:1,DIAG:1},
   /* Olga 04.12: vertical stripes again, but as flat notched steps (no ribs), wider; the light of «Дыхание», the diagonal
      waves and impulses, the grain of the silk */
   combo:{SAW:1,GRAIN:1,DIAG:1,PULSE:1,REL:0,MAG:-.18,WID:3,ECHO:.1,STR:.3,FLG:1.4,rib:64}};
  window.RFX_SET=function(name){var o=SURF[name]||{},k;for(k in BASEP)gl.uniform1f(U[k],k in o?o[k]:BASEP[k]);
   gl.uniform1f(U.FLAT,o.FLAT||0);U.__rib=o.rib||RIB;draw(performance.now())};
  /* a page may start on another surface: window.RFX_DEFAULT='combo' set before this script */
  window.RFX_SET(window.RFX_DEFAULT||'combo');}}

/* 2. the turquoise-blue blocks: a still frame of the same flag, drawn to each block's size */
var SEL='.panel--grad,.panel--deep,.modal__box,.nlead__fig,.art__fig,.ksv__i,.foot--flag';
var FLAT_SEL='.ksv__i,[data-rf-flat]'; /* the services plaque keeps the gradient without ribs */
var els=[].slice.call(document.querySelectorAll(SEL)).filter(function(e){return !e.classList.contains('rf-soft')}); /* .rf-soft keeps its CSS gradient */if(!els.length)return;
var sc=document.createElement('canvas'),sg=sc.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true}),SU=sg&&prog(sg,PS);if(!SU)return;
var q=[],busy=false;
function paint(el){var r=el.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height);if(w<40||h<40)return;
 var key=w+'x'+h;if(el.dataset.rf===key)return;el.dataset.rf=key;
 if(q.indexOf(el)<0)q.push(el);pump()}
function pump(){if(busy||!q.length)return;busy=true;var el=q.shift(),r=el.getBoundingClientRect(),w=r.width,h=r.height;
 var dpr=Math.min(window.devicePixelRatio||1,2),k=Math.min(dpr,2600/Math.max(w,h)),W=Math.round(w*k),H=Math.round(h*k);
 sc.width=W;sc.height=H;sg.uniform1f(SU.FLAT,el.matches(FLAT_SEL)?1:0);frame(sg,SU,W,H,w,k,STILL_T);
 sc.toBlob(function(b){busy=false;if(b){var u=URL.createObjectURL(b);if(el._rfu)URL.revokeObjectURL(el._rfu);el._rfu=u;
   el.style.backgroundImage='url('+u+')';el.style.backgroundSize='100% 100%';el.style.backgroundPosition='center';el.classList.add('rf')}pump()},'image/png')}
var tm=null,ro=new ResizeObserver(function(es){es.forEach(function(e){var el=e.target;clearTimeout(el._rft);el._rft=setTimeout(function(){paint(el)},140)})});
els.forEach(function(el){ro.observe(el);paint(el)});
})();
