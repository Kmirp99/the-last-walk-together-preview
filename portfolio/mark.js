import{$ as S,C as z,D as g,Da as E,F as B,Fa as H,I as F,Ia as j,M,O as k,Ta as O,na as L,oa as U,pa as A,ra as C}from"./lib/chunk-CXPJQBQU.js";var I=`
precision highp float;
varying vec2 v;
uniform sampler2D capture;
uniform vec2 viewport;
uniform vec2 positionK;
uniform float time,side,flash,cover,phone;
float sq(float x){return x*x;}
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
}
float fb(vec2 p){
 mat2 r=mat2(1.74,1.05,-1.05,1.74);
 float value=.52*noise(p);
 p=r*p+9.;value+=.248*noise(p);
 p=r*p+9.;value+=.129*noise(p);
 p=r*p+9.;value+=.069*noise(p);
 p=r*p+9.;value+=.034*noise(p);
 return value;
}
float stars(vec2 p, float intensity){
 vec2 id=floor(p),frac=fract(p);
 float n=hash(id);
 vec2 d=frac-vec2(hash(id+5.),hash(id-14.))*.76-.12;
 return smoothstep(.91,1.,n)*exp(-dot(d,d)*intensity)*(.64+.36*sin(time*1.17+n*200.));
}
vec3 sky(vec2 uv,vec2 p){
 float horiz=p.y+.431;
 float fade=exp(-abs(horiz)*6.);
 float f=fb(p*vec2(3.2,5.6)+vec2(-time*.018,.5));
 float cloud=fb(p*vec2(2.15,3.8)+f*1.5+vec2(.02*time,8.));
 vec3 base=vec3(.015,.024,.059);
 vec3 cyan=vec3(.045,.5,.92);
 vec3 violet=vec3(.42,.14,.96);
 vec3 lit=mix(cyan,violet,smoothstep(-.4,.42,p.x+f*.23-.13));
 float aura=exp(-2.2*length(p*vec2(1.1,.84)));
 base+=lit*(.24+.46*cloud)*aura;
 base+=lit*(.42+.5*f)*exp(-abs(p.x)*1.5)*fade;
 base+=mix(lit,vec3(.72,.85,1.),.43)*smoothstep(.31,.77,cloud)*.36*exp(-abs(p.x)*1.76)*(.5+fade);
 float rays=smoothstep(.35,.8,fb(vec2(9.*p.x+3.*p.y+time*.05,p.y*1.8)))*.086;
 base+=vec3(.3,.54,1.)*rays*aura;
 base+=vec3(.25,.55,1.)*(stars(p*56.,330.)*.63+stars(p*22.,92.)*.67)*smoothstep(.05,.4,horiz);
 base+=vec3(.47,.67,1.)*flash*exp(-abs(horiz-.146)*228.-abs(p.x)*1.8);
 base+=lit*(.18+flash*.33)*exp(-length(p)*4.);
 float x=p.x,dist=abs(x);
 float ridge=.025+(.015+.23*smoothstep(.16,1.02,dist))*(.8*fb(vec2(x*6.6,32.1))+.45*fb(vec2(x*23.,32.6)));
 base=mix(base,vec3(.084,.102,.189)+lit*(.35+.3*cloud)*exp(-dist*2.7),1.-smoothstep(ridge-.002,ridge,horiz));
 float ridge2=.003+(.05+.19*smoothstep(.19,.62,dist))*(.89*fb(vec2(x*8.6,3.9))+.25*fb(vec2(x*36.,7.5)));
 base=mix(base,vec3(.024,.037,.082)+lit*(.23+.36*cloud)*exp(-dist*4.),1.-smoothstep(ridge2-.002,ridge2,horiz));
 base+=lit*.28*exp(-abs(horiz)*48.-dist*2.8);
 return base;
}
vec3 sea(vec2 p){
 float y=abs(p.y+.431);
 float d=1./(y+.051);
 vec2 c=vec2(p.x*d,1.92*d);
 float a=fb(c*vec2(1.25,2.4)+vec2(.04,-.25)*time);
 float b=noise(c*vec2(5.,11.)+vec2(time*.31,time*.95)+a*1.2);
 float r=length(vec2(p.x*.62,y-.072));
 float pulse=sin(r*108.-time*2.16)*exp(-r*3.);
 float wave=(a-.5)*.81+(b-.5)*.28+.17*pulse;
 vec3 tint=mix(vec3(.019,.37,.87),vec3(.51,.13,.91),smoothstep(-.52,.46,p.x+wave*.4));
 vec2 mirror=vec2(p.x,-.4+y)+wave*vec2(.125,.33);
 vec4 refl=texture2D(capture,mirror+.5);
 float light=exp(-abs(p.x)*2.9-y*4.);
 vec3 col=vec3(.015,.025,.054)+tint*light*(.48+.38*wave);
 col+=refl.rgb*(.62+wave)*exp(-y*2.75);
 col+=vec3(.26,.55,.98)*smoothstep(.145,.36,wave)*(.1+light*.83);
 col+=vec3(.42,.58,.97)*pulse*light*.1;
 col+=tint*exp(-y*21.-abs(p.x)*2.)*.23;
 return col*(1.-smoothstep(.6,.95,b)*.5);
}
void main(){
 vec2 uv=v;
 vec2 p=(uv-positionK)*viewport/side;
 vec3 col;
 if(p.y<-.431)col=sea(p);else col=sky(uv,p);
 vec2 lookup=p+.5;
 if(max(abs(p.x),abs(p.y))<.5){
  vec4 art=texture2D(capture,lookup);
  col=art.rgb+(1.-art.a)*col;
 }
 float dust=stars((p+vec2(sin(time*.65)*.012,-time*.028))*12.,48.)*.34;
 col+=vec3(.36,.7,1.)*dust*smoothstep(.08,.4,length(p));
 col*=1.-.45*smoothstep(.5,1.5,length(p));
 col=mix(col,vec3(.025,.034,.064),cover*(1.-smoothstep(.16,.66,uv.x))*(1.-phone)*.95);
 if(phone>.5)col=mix(col,vec3(.028,.036,.068),1.-smoothstep(.0,.17,uv.y));
 col+=(hash(gl_FragCoord.xy)-.5)*.019;
 gl_FragColor=vec4(col,1.);
}`;var ae=[[[79,117],[197,36],[197,238],[79,355]],[[79,379],[147,312],[197,365],[197,398],[79,515]],[[231,373],[305,302],[485,517],[355,517]],[[160,301],[321,137],[470,137],[231,375]]],se=`
varying vec3 nrm,pos;
varying vec3 v;
uniform sampler2D face;
uniform float time,sweep,part,flash;
void main(){
 vec3 n=normalize(nrm),eye=normalize(-pos),r=reflect(-eye,n);
 float front=step(.994,abs(v.z));
 vec3 ink=texture2D(face,v.xy).rgb;
 float sweepPos=v.x-v.y*.55;
 float gloss=exp(-pow(abs((sweepPos-sweep)*8.),2.));
 float shine=pow(max(0.,dot(n,normalize(vec3(-.25,.25,1.)))),12.);
 float falloff=pow(1.-abs(dot(n,eye)),2.);
 vec3 sky=mix(vec3(.32,.08,.92),vec3(.07,.62,1.),smoothstep(.2,.82,v.y));
 vec3 ambient=sky*(.18+.62*max(0.,n.y)+.3*abs(r.x));
 ambient+=vec3(.89,.97,1.)*pow(max(0.,dot(r,normalize(vec3(-.77,.5,.05)))),12.);
 ambient+=vec3(.16,.76,1.)*pow(max(0.,dot(r,normalize(vec3(.6,-.46,.6)))),10.);
 vec3 edge=ambient+sky*(.21+gloss*.56);
 edge+=vec3(.3,.51,.86)*(.2+.42*falloff+.26*sin(r.y*10.+2.))*smoothstep(.008,.22,abs(nrm.z));
 vec3 lit=ink*(.95+.10*shine)+sky*.16*falloff;
 lit+=vec3(.5,.75,1.)*(gloss*.37+flash*.09);
 vec3 col=mix(edge,lit,front);
 gl_FragColor=vec4(col,1.);
}`,ie=`
 varying vec3 nrm,pos,v;
 void main(){
  vec4 q=modelViewMatrix*vec4(position,1.);
  nrm=normalize(normalMatrix*normal);
  pos=q.xyz;
  v=vec3((position.x*242.+283.)/529.,1.-(277.-position.y*242.)/573.,normal.z);
  gl_Position=projectionMatrix*q;
 }`;async function le(h,J){let i=new O({canvas:h,alpha:!1,antialias:!1,powerPreference:"high-performance"}),P=new k,x=new M;P.add(x);let G=new H(36,1,.05,30),b=new F(1024,1024,{samples:4}),V=await new E().loadAsync(J);V.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy());let l={time:{value:0},sweep:{value:0},flash:{value:0},face:{value:V}},q=[];for(let a=0;a<4;a++){let t=ae[a],e=new L(t.map(([n,T])=>new g((n-283)/242,(277-T)/242))),d=new U(e,{depth:.168,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:3,steps:1}),y=new S(d,new C({vertexShader:ie,fragmentShader:se,uniforms:{...l,part:{value:a}}}));d.computeBoundingBox();let c=d.boundingBox.getCenter(new B);y.position.copy(c).negate();let v=new M;v.add(y),x.add(v),q.push({pivot:v,anchor:c})}let D=new k,N=new j(-1,1,1,-1,0,2),p={capture:{value:b.texture},time:l.time,flash:l.flash,positionK:{value:new g},viewport:{value:new g},side:{value:1},phone:{value:0},cover:{value:1}},Q=new C({depthWrite:!1,depthTest:!1,uniforms:p,vertexShader:"varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:I}),K=new S(new A(2,2),Q);K.frustumCulled=!1,D.add(K),i.setClearColor(0,0);let m=z.lerp,r=(a,t,e)=>z.smoothstep(a,t,e),s,o,w=1;function R(){s=h.clientWidth,o=h.clientHeight;let a=Math.min(devicePixelRatio,1.6,Math.sqrt(176e4/(s*o)))*w;i.setSize(s*a,o*a,!1);let t=Math.min(1536,Math.max(512,Math.round(o*a*1.25/32)*32));t!==b.width&&b.setSize(t,t),p.viewport.value.set(s,o)}R();let X=[[-.54,.22,-.72,-1.25,.25],[-.65,-.32,-.25,1.19,-.43],[.37,-.31,-.85,-1.22,.44],[.36,.4,-.42,1.18,-.34]];return function(t,e,d,y,c,v=1){if((s!==h.clientWidth||o!==h.clientHeight||w!==v)&&(w=v,R()),!s||!o)return;let n=r(e,1.26,2.52),T=Math.exp(-Math.pow((e-1.11)*8,2));p.cover.value=n,p.phone.value=+c;let Y=c?Math.min(.94,s/o*.98):Math.min(.756,s/o*.568);p.side.value=o*m(Math.min(.97,s/o*1.05),Y,n),p.positionK.value.set(c?.5:m(.5,.727,n),m(.551,c?.57:.563,n)),G.position.set(0,0,m(5.38,4.52,r(e,0,1.25))),l.time.value=t,l.flash.value=T,l.sweep.value=e<2.8?m(-.6,1.3,r(e,.66,2.28)):-1+(e-2.8)%8*.48,x.rotation.set(.22*(1-r(e,.2,1.21))+y+.025*Math.cos(t*.58),-.38*(1-r(e,0,1.29))+n*(.17+.115*Math.sin(t*.49))+d,.155*(1-r(e,0,1.19))),x.position.y=.024*Math.sin(t*1.05);for(let[u,{pivot:W,anchor:_}]of q.entries()){let[Z,$,ee,te,oe]=X[u],f=1-r(e,.022+u*.044,.93+u*.064);W.position.set(_.x+Z*f,_.y+$*f,(u===3?.036:u===2?-.022:0)+ee*f),W.rotation.set(.25*f,te*f,oe*f)}i.setRenderTarget(b),i.render(P,G),i.setRenderTarget(null),i.render(D,N)}}export{le as makeK};
