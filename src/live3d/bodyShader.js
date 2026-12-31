// How the app's body viewer shades muscle, bone and ligament (FRAGMENT) and bends them into a movement (POSED).
// Both are from assets/body_viewer/app.js.
import * as THREE from 'three'

// Muscles lie over one another, and colouring them is the costly part. So the shape is laid down first, by depth
// alone, and then only what is in front gets coloured. The sheet over the abs is cut away in that first pass.
const SHAPE = 'precision highp float;precision highp int;flat in uvec4 vS;in float vT;out vec4 o;void main(){if((int(vS.a)&15)==4&&vT>.72)discard;o=vec4(0.);}'

export function surface(geometry, vertexShader, uniforms) {
  const pass = (fragmentShader, more) => {
    // both passes must put every corner at exactly the same depth
    const mesh = new THREE.Mesh(geometry, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'invariant gl_Position;\n' + vertexShader, fragmentShader, uniforms, ...more }))
    mesh.frustumCulled = false
    return mesh
  }
  const shape = pass(SHAPE, { colorWrite: false })
  shape.renderOrder = -1
  return [shape, pass(FRAGMENT, { depthFunc: THREE.EqualDepth, depthWrite: false })]
}

export const FRAGMENT = `precision highp float;uniform mat4 viewMatrix;precision highp int;precision highp sampler3D;uniform sampler3D uN;uniform vec4 uSpot[8],uSpotI[8];uniform float uTime,uFocus,uDim,uBones,uDeep,uFast;
in vec3 vW,vV,vN,vF;in vec4 vQ;in float vT,vAO,vAO2;flat in uvec4 vS;flat in float vP;out vec4 o;vec3 tone(vec3 c){c*=.92;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
float lic(vec3 p,vec3 d,float f,float st){float s=0.;for(int k=-3;k<=3;k++)s+=texture(uN,(p+d*float(k)*st)*f).r;return clamp((s/7.-.5)*2.4+.5,0.,1.);}
vec3 L(float a,float b,float c){return pow(vec3(a,b,c)/255.,vec3(2.2));}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(-vV),d=normalize(vF+1e-5);int k=int(vS.a)&15;
if(k==4)k=0;
float h=fract(sin(vP*12.9898)*43758.5453);
 float fw=length(fwidth(vW)),near=1.-smoothstep(.0006,.0026,fw);float ao=k==0?mix(vAO,vAO2,uDeep):mix(vAO,vAO2,max(.75,max(uBones,uFocus)));
 vec3 c;float bump=0.,gloss,aniso=0.,gb=0.;vec3 wn=normalize(cross(dFdx(vW),dFdy(vW))),bw=normalize(cross(wn,d)+1e-6);vec4 Qn=normalize(vQ);
 if(k==0){float co=lic(vW,d,5.2,.009),fi=lic(vW+.3,d,19.,.0021);float t=smoothstep(.28,.72,vT+(co-.5)*.55+(fi-.5)*.2);
  vec3 red=mix(L(92.,30.,27.),L(170.,82.,68.),clamp(co*.62+fi*.38*mix(.6,1.,near)+(h-.5)*.18,0.,1.));red=mix(red,red*vec3(1.05,.86,.8),h);
  vec3 ten=mix(L(196.,178.,150.),L(243.,232.,212.),clamp(co*.5+fi*.5,0.,1.));c=mix(red,ten,t);float ec=.0009,ef=.0003;if(uFast>.5){vec3 ex=dFdx(vW),ey=dFdy(vW);float a=dot(ex,bw),b=dot(ey,bw),q=max(a*a+b*b,1e-10);gb=clamp((dFdx(co)*a+dFdy(co)*b)/q*.0011+(dFdx(fi)*a+dFdy(fi)*b)/q*.00026*near,-1.6,1.6);}else{gb=(lic(vW+bw*ec,d,5.2,.009)-co)*.0011/ec;if(near>.01)gb+=(lic(vW+.3+bw*ef,d,19.,.0021)-fi)*.00026/ef*near;}gb*=mix(1.,.5,t);gloss=mix(.5,.42,t);aniso=mix(.55,.9,t);
 }else if(k==1){float m=texture(uN,vW*3.).r*.6+texture(uN,vW*9.).r*.4,g=texture(uN,vW*24.).r;c=mix(L(203.,184.,150.),L(240.,230.,208.),m*.75+.2);c*=mix(1.,.93+.1*g,near);bump=(g*.00016+m*.0003);gloss=.42;}
 else if(k==2){float fi=lic(vW,d,16.,.0014);c=mix(L(206.,196.,176.),L(246.,241.,228.),fi);bump=fi*.0004;gloss=.36;aniso=.6;}
 else{c=L(170.,196.,204.);gloss=.3;}
 vec3 px=dFdx(vV),py=dFdy(vV);vec3 r1=cross(py,n),r2=cross(n,px);float det=dot(px,r1);vec3 g=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2);n=normalize(abs(det)*n-g*(1.-smoothstep(.0012,.004,fw)*.6));
 n=normalize(n-normalize((viewMatrix*vec4(qr(Qn,bw),0.)).xyz)*gb*.75);float grey=dot(c,vec3(.35,.5,.15));bool on=vS.g>0u;if(!on)c=mix(c,mix(vec3(grey),c,.5)*.93+.02,uDim);
 vec3 occ=mix(k==0?vec3(.16,.045,.035):vec3(.2,.13,.09),vec3(1.),pow(vec3(clamp(ao*1.12,0.,1.)),vec3(1.25,1.45,1.5)));
 
 vec3 K=normalize(vec3(-.55,.72,.62)),Fl=normalize(vec3(.8,.05,.55)),Rm=normalize(vec3(.75,.45,-.75)),R2=normalize(vec3(-.9,.2,-.55));
 vec3 wrap=k==0?vec3(.42,.2,.17):vec3(.34,.29,.24);float kd=dot(n,K);vec3 dk=clamp((kd+wrap)/(1.+wrap),0.,1.);dk*=dk;
 vec3 sky=mix(vec3(.50,.42,.36),vec3(1.0,.98,.96),n.y*.5+.5);sky=mix(sky,mix(vec3(.12,.2,.24),vec3(.62,.78,.84),n.y*.5+.5),uFocus);
 vec3 li=dk*vec3(2.05,1.96,1.84)+max(dot(n,Fl),0.)*vec3(.34,.36,.42)+sky*.62;vec3 col=c*li*occ;
 vec3 H=normalize(K+v),H2=normalize(Rm+v);float a=gloss*gloss,nh=max(dot(n,H),0.),D=a*a/pow(nh*nh*(a*a-1.)+1.,2.)*.08;vec3 T=normalize((viewMatrix*vec4(qr(Qn,d),0.)).xyz);float th=dot(T,H),ks=pow(sqrt(max(1.-th*th,0.)),34.)*max(kd,0.);
 float fr=pow(1.-max(dot(n,v),0.),4.);col+=(D*(1.-aniso*.5)*max(kd,0.)+ks*aniso*.13)*occ.g*1.25;col+=(max(dot(n,Rm),0.)*.5+max(dot(n,R2),0.)*.3)*(fr*2.2+.06)*mix(vec3(1.,.93,.86),vec3(.55,.9,1.),uFocus)*occ.g;
 if(k==0&&vS.b>0u){bool sx=vS.b>=128u;float e=sx?float(vS.b-128u)/127.:float(vS.b)/127.;float lu=dot(col,vec3(.4,.4,.2));vec3 h=sx?vec3(.03,.42,.62):vec3(1.,.27,.015);
 col=mix(col,h*(lu*2.6+.10),e*.8);}if(k==2&&vS.g==3u)col=mix(col,L(232.,70.,18.)*dot(li*occ,vec3(.33)),.8);if(vS.g==2u){col=mix(col,col*vec3(.45,1.0,1.02)+vec3(0.,.10,.11),.62);}else if(vS.g==3u)col=col*1.1+vec3(.09,.045,.02);else if(vS.g==4u)col=mix(col*1.15,L(255.,150.,60.)*clamp(dot(li*occ,vec3(.33)),.2,1.6),.5);
 for(int i=0;i<8;i++){vec4 s=uSpot[i],q=uSpotI[i];if(s.w<=0.)continue;if(q.x>=0.&&abs(q.x-vP)>.5)continue;vec3 e=vW-s.xyz;float al=dot(e,d);if(k==0)e-=d*al*.45;float r=length(e)/s.w;float w=smoothstep(1.,.0,r);if(w<=0.)continue;
  float lum=clamp(dot(li*occ,vec3(.33)),.35,1.5);vec3 A=q.y<.5?L(226.,52.,14.):q.y<1.5?L(238.,140.,20.):L(8.,140.,150.),B=q.y<.5?L(255.,196.,60.):q.y<1.5?L(255.,232.,130.):L(150.,244.,236.);
  float rg=1.-smoothstep(.0,.06,abs(fract(r*3.-uTime*.35)-.5)-.40);float tex=clamp(dot(c,vec3(.4,.4,.2))/(k==0?.13:.62),.55,1.35);vec3 hot=mix(A,B,smoothstep(.55,1.05,w)*.8)*(.42+.62*lum)*mix(1.,tex,.75);col=mix(col,hot,smoothstep(0.,.55,w)*q.z*(k==0||q.x>=0.?.96:k==2?.85:.88));}
 o=vec4(tone(col),1.);}`
export const POSED = `precision highp float;precision highp usampler2D;precision highp int;uniform mat4 modelViewMatrix,projectionMatrix,viewMatrix;uniform mat3 normalMatrix;in vec4 aPos,aNor,aFib;in float aPart;in vec4 aBi,aBw;uniform highp usampler2D uSt;uniform highp sampler2D uRig,uMus;uniform int uPosed;uniform vec3 uLo;uniform float uSc;uniform int uPass;uniform float uPull;
out vec3 vW,vV,vN,vF;out vec4 vQ;out float vT,vAO,vAO2;flat out uvec4 vS;uniform float uTi;
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}flat out float vP;
void main(){int i=int(aPart+.5);vS=texelFetch(uSt,ivec2(i&1023,i>>10),0);if(int(vS.r)!=uPass){gl_Position=vec4(2.,2.,2.,0.);return;}vP=float(i);vW=aPos.xyz*uSc+uLo;vec3 P=vW,nn=aNor.xyz;float ef=vS.b<128u?float(vS.b)/127.:0.;if(uPosed>0){if(ef>0.)P+=nn*ef*.0035*(1.-max(aNor.w,0.));vec4 a=vec4(0.);if(aBi.x>255.5){vec3 S=vec3(0.),NN=vec3(0.);vec4 r0;for(int j=0;j<4;j++){float w=aBw[j];if(w<=0.)continue;int k=int(aBi[j]+.5)-256;ivec2 c=ivec2(k&2047,(k>>11)*4);vec4 A=texelFetch(uMus,c,0),B=texelFetch(uMus,c+ivec2(0,1),0),D=texelFetch(uMus,c+ivec2(0,2),0),q=texelFetch(uMus,c+ivec2(0,3),0);if(j==0)r0=q;S+=w*vec3(dot(A.xyz,P)+A.w,dot(B.xyz,P)+B.w,dot(D.xyz,P)+D.w);a+=q*(dot(q,r0)<0.?-w:w);}a=normalize(a);P=S;}else{vec4 b=vec4(0.),r0=texelFetch(uRig,ivec2(int(aBi.x+.5),0),0);for(int j=0;j<4;j++){float w=aBw[j];if(w<=0.)continue;int k=int(aBi[j]+.5);vec4 q=texelFetch(uRig,ivec2(k,0),0),e=texelFetch(uRig,ivec2(k,1),0);if(dot(q,r0)<0.)w=-w;a+=q*w;b+=e*w;}float l=1./length(a);a*=l;b*=l;P=qr(a,P)+2.*(a.w*b.xyz-b.w*a.xyz+cross(a.xyz,b.xyz));}nn=qr(a,nn);vQ=a;}else vQ=vec4(0.,0.,0.,1.);vN=normalMatrix*nn;vF=aFib.xyz;vT=max(aNor.w,0.);vAO=aFib.w;vAO2=aPos.w;
vec4 mv=modelViewMatrix*vec4(P,1.);vV=mv.xyz;gl_Position=projectionMatrix*mv;float pl=uPull+((vS.a&128u)>0u?.016:(vS.a&64u)>0u?.008:0.);if(uPosed>0&&pl>0.){vec4 q=projectionMatrix*vec4(mv.xy,mv.z+pl,1.);gl_Position.z=q.z/q.w*gl_Position.w;}}`
