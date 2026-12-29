import{t as J}from"./room.BNx4i2mH.js";import{B,C as e,F as sn,H as i,L as a,R as o,T as s,V as c,a as l,c as t,f,g,h,i as m,j as ee,k,l as te,p as ne,s as S,v,w as re,x as ie,y}from"./models.BM07Q2CJ.js";import{a as ae,o as oe,s as _,t as b}from"./types.A1hyWFMu.js";import{a as x,c as se,d,h as ce,i as le,l as ue,n as C,o as w,p as de,s as T,t as et}from"./stage.Ca8X9UTb.js";var E=class{value;beats;calm;goal;speed=0;constructor(e=0,t=2,n=1){this.value=e,this.beats=t,this.calm=n,this.goal=e}jump(e){this.value=e,this.goal=e,this.speed=0}tick(e,t=5e-4){if(this.value===this.goal&&this.speed===0)return!1;let n=this.beats*2*Math.PI;for(let t=e/1e3;t>0;t-=.008){let e=Math.min(t,.008);this.speed+=(n*n*(this.goal-this.value)-2*this.calm*n*this.speed)*e,this.value+=this.speed*e}return Math.abs(this.goal-this.value)<t&&Math.abs(this.speed)<t*8&&this.jump(this.goal),!0}},D=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),O=(e,t,n)=>e+(t-e)*n,p=(e,t,n)=>{let r=D((n-e)/(t-e));return r*r*(3-2*r)},A={y:0,lean:0,bow:0,turn:0,squash:0,tip:0,nod:0,spin:0,lift:0},j=(e,t,n)=>n<=e||n>=t?0:Math.sin(Math.PI*(n-e)/(t-e)),M=(e,t,n,r,i)=>p(e,t,i)*(1-p(n,r,i)),N=(e,t,n)=>{let r=D((n-e)/(1-e));return r===0?0:Math.sin(r*t*2*Math.PI)*(1-r)**2},tt={bo:{ms:760,at:e=>({y:.02*j(.16,.56,e),squash:.055*j(0,.18,e)-.045*j(.16,.5,e)+.07*j(.55,.78,e),lift:.007*j(.36,.7,e),nod:.1*N(.56,1.5,e)})},gus:{ms:1500,at:e=>({turn:.62*M(0,.2,.74,1,e)-.2*j(.42,.66,e),nod:-.1*M(.04,.22,.74,.96,e),lean:-.035*j(0,.3,e)})},rusty:{ms:1250,at:e=>({nod:.24*p(0,.46,e)*(1-p(.48,.58,e))-.12*N(.52,1.5,e),bow:.05*p(0,.46,e)*(1-p(.48,.6,e))-.03*j(.5,.8,e),y:.004*j(.5,.66,e),squash:.03*j(.62,.84,e)})},miles:{ms:900,at:e=>({y:.007*j(.08,.36,e)+.0085*j(.42,.72,e),lean:.1*M(0,.25,.6,.95,e),squash:.04*j(0,.1,e)+.045*j(.34,.46,e)+.055*j(.7,.9,e),tip:-.09*M(.05,.3,.55,.9,e)})},theo:{ms:1700,at:e=>({tip:.2*M(0,.2,.4,.58,e)-.17*M(.44,.64,.78,1,e),nod:.06*M(.05,.25,.8,1,e),lean:-.02*M(0,.25,.4,.6,e)+.02*M(.45,.65,.8,1,e)})},"sir-watts":{ms:1400,at:e=>({lift:.012*M(.06,.3,.56,.86,e),squash:.08*M(.06,.3,.56,.86,e),nod:.2*M(.1,.34,.52,.84,e),tip:.14*M(.1,.34,.52,.84,e),bow:.05*M(.1,.38,.55,.92,e)})}},nt={ms:900,at:e=>({nod:-.12*j(0,.7,e),tip:.05*N(.2,1,e)})},rt={ms:520,at:e=>({nod:-.11*j(0,.42,e)+.05*j(.4,.9,e),squash:-.03*j(0,.36,e)+.025*j(.34,.8,e),lift:.003*j(0,.4,e)})},it={ms:420,at:e=>({squash:.085*j(0,.42,e)-.03*j(.4,.76,e)+.012*j(.74,1,e),nod:.05*j(.1,.6,e)})},P=(e,t,n)=>{if(!e.includes(t))throw Error(`Lamp shader changed, not found: ${t}`);return e.replace(t,n)},F={z:.44,rest:.012,slide:.05},I=`
  /** Where each lamp stands. */
  uniform vec4 uAt[6];
  /** Sine and cosine of the way it faces, its light, its height off the ground. */
  uniform vec4 uState[6];
  /** The outside of a lit shade, as it arrives on plaster. */
  const vec3 GLOW = vec3(1.72, 0.80, 0.31);

  /** Light from a glowing shade at \`s\`, seen from a surface that faces \`n\`. */
  float glowOn(vec3 s, vec3 n) {
    float l2 = dot(s, s);
    // The last factor keeps the far corners dark. Real light would fill them, a photographer would not let it.
    return 0.0041 * max(dot(n, s) / sqrt(l2) * 0.85 + 0.15, 0.0) / (l2 + 0.0012) / (1.0 + 2.6 * l2);
  }
`,at={gus:`1.7`};function L(e,t,n){let r=(e,t,n)=>{if(!e.includes(t))throw Error(`Lamp shader changed, not found: ${t}`);return e.replace(t,n)};Object.assign(e.uniforms,{uAt:n.uAt,uState:n.uState,uMe:{value:t}});let i=r(e.vertexShader,`void main() {`,`
  ${I}
  uniform int uMe;
  varying vec3 vWarm;
  void main() {`);i=r(i,`gl_Position = projectionMatrix`,`
    vWarm = vec3(0.0);
    vec3 facing = normalize(mat3(modelMatrix) * normal);
    // From the shades of the others, and the little that comes back from the walls.
    for (int i = 0; i < 6; i++)
      if (i != uMe) vWarm += (glowOn(uAt[i].xyz + vec3(0.0, 0.15, 0.0) - world.xyz, facing) * GLOW + vec3(0.0105, 0.0066, 0.0042)) * uState[i].z;
    gl_Position = projectionMatrix`),e.vertexShader=i;let a=b[t]===`gus`?at.gus:`1.0`,o=r(e.fragmentShader,`const vec3 DUSK = vec3(0.105, 0.086, 0.074);`,`varying vec3 vWarm;
  const vec3 DUSK = vec3(0.0135, 0.0108, 0.0096);`);return o.includes(`vec3 evening = glow`)?(o=r(o,`vec3 evening = glow`,`vec3 warm = uColor * cavity * vWarm * (0.3 + 0.7 * sky);
    vec3 evening = glow`),o=r(o,`vec3 col = mix(dayFilm(room + glow * uLight * 0.4), eveningFilm(evening * uLight), night);`,`evening *= ${a};
    warm *= ${a};
    vec3 dark = eveningFilm(uColor * cavity * DUSK * (1.4 + 0.8 * sky) * ${a} + warm);
    vec3 col = mix(dayFilm(room + glow * uLight * 0.4), mix(dark, eveningFilm(evening + warm), uLight), 1.0 - uDay);`)):o.includes(`off_ *= mix(1.0, 0.94 + 0.06 * fold, uPleat);`)&&(o=r(o,`vec3 col = mix(film(off_), lit * mix(1.0, 1.08, uDay), on);`,`float hot = exp(-pow((y - 0.153) / 0.022, 2.0)) * smoothstep(0.35, 1.0, facing) * (1.0 - uRing);
    vec3 burn = vec3(1.012, 1.025, 1.04) + vec3(0.036, 0.058, 0.075) * hot;
    vec3 col = mix(film(off_), lit * mix(burn, vec3(1.08), uDay), on);`),o=r(o,`off_ *= mix(1.0, 0.94 + 0.06 * fold, uPleat);`,`off_ += albedo * vWarm * 0.85 * (1.0 - uDay);
    off_ *= mix(1.0, 0.94 + 0.06 * fold, uPleat);`)),e.fragmentShader=o,e}var ot=new e(.0295,.0295,.006,40).translate(0,.1295,0),st={bell:[183,148,114],cone:[198,165,132],pleated:[200,164,131]},R=.127,ct=.075,lt=.2,ut=new Set([`lean`,`turn`,`tip`,`spin`]),z=new c,u=(e,t,n,r)=>e<t?Math.min(t,e+n/r):Math.max(t,e-n/r),dt=class e{id;floor;root=new s;uniforms=f();color;tip=new E(0,1.7,.62);nod=new E(0,1.7,.62);turn=new E(0,1.5,.72);nap=new E(0,1,.6);pose={...A};on=!1;figure=new s;head=new s;body;below;puck;playing=[];lit=0;flash=0;dayNow=0;dayGoal=0;constructor(e,t,n,r,i,a){this.id=e,this.floor=t;let o=b.indexOf(e),s=_(e).shade;this.color=new ie(oe[ae[e].color].hex),this.puck=new k(ot,L(ne(this.uniforms),o,a));let c=[!1,!0].map(e=>new k(e?i:r,L(h(this.uniforms,this.color,e),o,a)));for(let{material:e}of c){let t=e.uniforms;t.uPleat.value=+(s===`pleated`),t.uSpoke.value=s===`pleated`?-Math.PI/12:Math.PI/6,t.uSkirt.value.set(...st[s])}this.head.add(...c),this.figure.rotation.order=`YXZ`,this.body=new k(n,L(te(this.uniforms,this.color),o,a)),this.below=function(e){let t=e.material,n=t.clone();n.uniforms=t.uniforms,n.vertexShader=P(P(t.vertexShader,`void main() {`,`varying vec3 vWorld;
void main() {`),`gl_Position = projectionMatrix * viewMatrix * world;`,`
    vWorld = world.xyz;
    world.y = -world.y;
    gl_Position = projectionMatrix * viewMatrix * world;`),n.fragmentShader=P(P(t.fragmentShader,`void main() {`,`varying vec3 vWorld;
void main() {`),`gl_FragColor = vec4(toSrgb(col) + grain(gl_FragCoord.xy) / 255.0, 1.0);`,`
    // Where the line of sight meets the floor: only there, between the first stair and the edge, is something to mirror in.
    float t = cameraPosition.y / max(cameraPosition.y + vWorld.y, 0.0001);
    float at = mix(cameraPosition.z, vWorld.z, t);
    float a = mix(0.42, 0.17, uDay) * exp(-vWorld.y * mix(26.0, 34.0, uDay)) * smoothstep(${w.edge.toFixed(3)}, ${(w.edge-.075).toFixed(3)}, at) * step(0.0, at) * step(0.004, cameraPosition.y);
    gl_FragColor = vec4(toSrgb(col) * a, a * 0.8);`),Object.assign(n,{side:1,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:514});let r=new k(e.geometry,n);return r.renderOrder=2,r.frustumCulled=!1,r}(this.body),this.figure.add(this.body,this.below,this.puck,this.head),this.root.add(this.figure),this.apply()}static async create(t,n){let[{body:r,floor:i},{shade:a,ring:o}]=await Promise.all([l(t),m(_(t).shade)]);return new e(t,i,r,a,o,n)}get glow(){return p(0,1,this.lit)+this.flash*.35}get lift(){return D(this.pose.y/.02)}get heading(){return this.body.rotation.y+this.figure.rotation.y}onShade(e,t){return this.head.localToWorld(t.set(0,e,.055))}stand(e,t,n,r){this.root.position.set(e,t,n),this.body.rotation.y=r,this.below.rotation.y=r,this.below.visible=t===0}sleep(e,t=!1){this.nap.goal=+!!e,this.nap.beats=e?.95:1.9,t&&this.nap.jump(this.nap.goal)}get asleep(){return this.nap.goal===1}play(e,t=1){this.playing.some(t=>t.gesture===e)||this.playing.push({gesture:e,at:0,mirror:t})}light(e,t=!1){e&&!this.on&&!t&&(this.flash=1),this.on=e,t&&(this.lit=+!!e),this.apply()}day(e,t=!1){this.dayGoal=+!!e,t&&(this.dayNow=this.dayGoal),this.apply()}tick(e){let t=+!!this.on;this.lit=u(this.lit,t,e,this.on?190:150),this.flash=Math.max(0,this.flash-e/420),this.dayNow=u(this.dayNow,this.dayGoal,e,500);for(let t of this.playing)t.at+=e/t.gesture.ms;for(let e=this.playing.length-1;e>=0;e--)this.playing[e].at>=1&&this.playing.splice(e,1);let n=[this.tip.tick(e),this.nod.tick(e),this.turn.tick(e),this.nap.tick(e)].some(Boolean);return this.apply(),n||this.playing.length>0||this.lit!==t||this.flash>0||this.dayNow!==this.dayGoal}apply(){let e=Object.assign(this.pose,A);e.tip=this.tip.value,e.nod=O(this.nod.value,lt,this.nap.value),e.turn=this.turn.value,e.squash=.016*this.nap.value;for(let{gesture:t,at:n,mirror:r}of this.playing){let i=t.at(n);for(let t in i)e[t]+=(i[t]??0)*(ut.has(t)?r:1)}this.head.rotation.set(e.nod,e.spin,e.tip),z.set(0,R,0).applyEuler(this.head.rotation),this.head.position.set(-z.x,R-z.y+e.lift+.035*Math.hypot(e.nod,e.tip),-z.z),this.figure.position.y=e.y,this.figure.rotation.set(e.bow,e.turn,e.lean),this.figure.scale.set(1+e.squash*.5,1-e.squash,1+e.squash*.5),this.puck.visible=e.lift>.002,this.uniforms.uLight.value=p(0,1,this.lit),this.uniforms.uDay.value=p(0,1,this.dayNow),this.uniforms.uOpen.value=D(e.lift/ct)}dispose(){this.root.traverse(e=>e.isMesh&&e.material.dispose())}},V=.03,H=7,en=new c,U=(e,t,n)=>[O(e[0],t[0],n),O(e[1],t[1],n),O(e[2],t[2],n)],W=(e,t,n)=>({eye:U(e.eye,t.eye,n),at:U(e.at,t.at,n),metre:e.metre*(t.metre/e.metre)**n,x:O(e.x,t.x,n),y:O(e.y,t.y,n)}),tn=e=>1-(1-D(e)**1.7)**3.4,nn=class{opened=0;openMs=0;out=new E(0,3.2,1);panX=new E(0,.85,.95);panY=new E(0,.85,.95);push=new E(0,.55,1);subject=[0,0,0];mirror=1;frame={width:1,height:1};views;spread=1;middle=0;set(e,t,n,r){this.frame=t,this.mirror=r;let i=e=>({eye:[this.apart(e.eye[0])*r,e.eye[1],e.eye[2]],at:[this.apart(e.at[0])*r,e.at[1],e.at[2]],metre:Math.min(t.height/e.tall,t.width/e.wide),x:t.width*(r>0?e.place[0]:1-e.place[0]),y:t.height*e.place[1]});this.middle=e.close.at[0];let a=se(e.group,n,r);this.spread=a.spread,this.views={close:i(e.close),group:a,exit:e.exit.map(i)}}apart(e){return this.middle+(e-this.middle)*this.spread}open(e){this.openMs=e,e===0&&(this.opened=1)}get isOpen(){return this.opened===1}leave(e,t=!1){t?this.out.jump(e):this.out.goal=e}tick(e){let t=this.openMs>0&&this.opened<1;return t&&(this.opened=Math.min(1,this.opened+e/this.openMs)),[t,this.out.tick(e),this.panX.tick(e),this.panY.tick(e),this.push.tick(e)].some(Boolean)}get free(){return D(this.opened*1.5-.5)*(1-.6*this.gone)}get gone(){return D(this.out.value)}get lean(){return this.panX.value*this.free}view(){let{close:e,group:t,exit:n}=this.views,r=W(e,t,tn(this.opened)),i=this.out.value*n.length;if(i>0){let e=Math.min(Math.floor(i),n.length-1);r=W(e===0?r:n[e-1],n[e],i-e)}if(this.push.value!==0){let e=this.subject,t={eye:[O(e[0],r.eye[0],.3),e[1]-.03,e[2]+.62],at:e,metre:r.metre,x:O(r.x,this.frame.width/2,.3),y:r.y};r=W(r,t,this.push.value)}return r.eye=[r.eye[0]+this.lean,r.eye[1]+this.panY.value*this.free,r.eye[2]],r}edges({z:e,rest:t,slide:n}){let{eye:r,metre:i,x:a}=this.views.group,o=r[0]+this.lean,s=this.ahead(this.lean),c=n*Math.tanh(this.lean*12),l=t=>o+(r[2]-e)*Math.tan(s+Math.atan((this.frame.width*t-a)/i));return[l(t+c),l(1-t+c)]}across(e,t){let{eye:n,metre:r,x:i}=this.views.group;return i+r*Math.tan(Math.atan2(e-n[0],n[2]-t)-this.ahead(0))}ahead(e){let{eye:t,at:n}=this.views.group;return Math.atan2(n[0]-t[0]-e,t[2]-n[2])}look(e,t){let{eye:n,at:r,metre:i,x:a,y:o}=this.view();e.position.set(...n),e.lookAt(en.set(...r)),e.near=V,e.far=H;let s=V/i;e.projectionMatrix.makePerspective(-a*s,(t.width-a)*s,o*s,(o-t.height)*s,V,H),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}},rn=3.2,an=5,on=-2.4;function G(e,t){let{lip:n,board:r}=w,i=r/2,a=t+n-i;return[[e-r,t,-1,0],...Array.from({length:9},(t,n)=>{let r=-Math.PI/2+n/8*Math.PI;return[e-i+i*Math.sin(r),a+i*Math.cos(r),Math.sin(r),Math.cos(r)]})]}function K(e,t,n,r=1){let i=[];for(let a=0;a<Math.abs(t-e)-1e-6;n*=r)i.push(a=Math.min(a+n,Math.abs(t-e)));return i.map(n=>e+Math.sign(t-e)*n)}function q(e){let{going:t,stairs:n,wall:r,edge:i,board:a}=w,o=[[on,i,0,1],[-.3,i,0,1],[-.12,i,0,1],[-.05,i,0,1],[-a,i,0,1],...G(0,i)];for(let e of K(i-a/2+w.lip,0,.022))o.push([0,e,1,0]);for(let i=0;i<n;i++){let s=-i*t,c=i*e;o.push([c,s,0,1],...K(c,c+e-a,.014).map(e=>[e,s,0,1]),...G(c+e,s));let l=i===n-1?r:-(i+1)*t;for(let t of K(s,l,.022))o.push([c+e,t,1,0])}let s=n*e;o.push([s,r,0,1],...K(s,an,.02,1.07).map(e=>[e,r,0,1]));let c=K(0,rn,.022,1.018),l=[...c.map(e=>-e).reverse(),0,...c],B=new Float32Array(o.length*l.length*3),f=new Float32Array(B.length),g=[],h=l.length;o.forEach(([e,t,n,r],i)=>{l.forEach((a,s)=>{B.set([a,e,t],(i*h+s)*3),f.set([0,n,r],(i*h+s)*3);let c=o[i-1];if(!s||!c||c[0]===e&&c[1]===t)return;let l=i*h+s;g.push(l-h-1,l-h,l-1,l-h,l,l-1)})});let m=new y;return m.setAttribute(`position`,new v(B,3)),m.setAttribute(`normal`,new v(f,3)),m.setIndex(g),m}var n=e=>Array.from({length:6},(t,n)=>e(n)).join(`
`),r=e=>e.toFixed(4),Y=`
  uniform float uRise;
  const float GOING = ${r(w.going)}, STAIRS = ${r(w.stairs)}, WALL = ${r(w.wall)};
  const float EDGE = ${r(w.edge)}, BOARD = ${r(w.board)}, LIP = ${r(w.lip)};
`,cn=`
  ${Y}
  ${I}
  ${t}
  varying vec3 vP, vN, vFar, vAir;
  /** What the room light leaves on a wall behind the lamps. */
  varying float vCast;

  float blot(vec2 at, vec2 size) {
    at /= size;
    return exp(-dot(at, at));
  }

  void main() {
    vec3 p = position, n = normal;
    vP = p;
    vN = n;
    vFar = vec3(0.0);
    vAir = vec3(0.0);
    vCast = 1.0;
    vec3 look = p - cameraPosition;
    float far = length(look);
    look /= far;
    for (int i = 0; i < 6; i++) {
      float light = uState[i].z;
      vec3 d = p - uAt[i].xyz;
      if (n.y < 0.5 && d.z < 0.0) {
        // The room light comes from the front, high on the left: shade and body fall to the right and down, softer with distance.
        vec2 at = d.xy - vec2(0.42, -0.5) * -d.z;
        vec2 soft = vec2(0.17 * -d.z);
        vCast *= 1.0 - 0.34 / (1.0 - 5.0 * d.z) * max(blot(at - vec2(0.0, 0.157), vec2(0.078, 0.050) + soft), blot(at - vec2(0.0, 0.055), vec2(0.046, 0.075) + soft));
      }
      if (light == 0.0) continue;
      vec3 s = vec3(0.0, 0.17, 0.0) - d;
      float l2 = dot(s, s);
      // Out of the opening under the shade.
      float t = clamp((0.115 - d.y) / max(0.17 - d.y, 0.001), 0.0, 1.0);
      float open = (1.0 - smoothstep(0.02, 0.105, length(d.xz) * (1.0 - t))) * (1.0 - smoothstep(0.095, 0.118, d.y));
      vec3 e = 0.00179 * max(dot(n, s), 0.0) / (l2 * sqrt(l2)) * open * FLOOR_IN + glowOn(vec3(0.0, 0.152, 0.0) - d, n) * GLOW;
      // Light from a stair further up has to get over the edge of that stair.
      float level = floor(uAt[i].y / uRise + 0.5);
      float edge = level < 0.5 ? EDGE : (1.0 - level) * GOING;
      if (d.y < -0.01) {
        float over = d.y + (0.165 - d.y) * clamp((p.z - edge) / max(p.z - uAt[i].z, 0.001), 0.0, 1.0);
        e *= smoothstep(-0.012, 0.03, over);
      }
      // The ground he stands on has its own picture of this.
      if (n.y > 0.7 && abs(d.y) < 0.006) e *= smoothstep(0.34, 0.44, length(d.xz));
      vFar += e * light;
      // The air between the camera and here: the closer the line of sight comes to a shade, the more it glows.
      vec3 c = uAt[i].xyz + vec3(0.0, 0.15, 0.0) - cameraPosition;
      float along = dot(c, look);
      float h = length(c - look * along);
      vAir += (vec3(0.030, 0.0110, 0.0028) * exp(-h * 12.0) + vec3(0.090, 0.0375, 0.0125) * exp(-h * h * 140.0)) * light * smoothstep(-0.05, 0.12, far - along);
    }
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`,ln=`
  ${S}
  ${t}
  ${Y}
  uniform vec4 uAt[6], uState[6];
  uniform vec3 uTint[6];
  ${n(e=>`uniform sampler2D uMap${e};`)}
  uniform vec3 uNight, uPlaster;
  /** From here to there, in pixels of the canvas, the stairs dissolve into the wall. How much is the last number. */
  uniform vec3 uVeil;
  varying vec3 vP, vN, vFar, vAir;
  varying float vCast;

  vec2 square(vec2 at) {
    vec2 q = clamp(at / 0.45, -1.0, 1.0);
    return (sign(q) * pow(abs(q), vec2(1.0 / 1.6)) + 1.0) * 0.5;
  }

  ${n(e=>`
  void lamp${e}(inout vec3 own[6], inout float open[6], inout float dark, inout vec3 bounce) {
    vec3 d = vP - uAt[${e}].xyz;
    vec4 state = uState[${e}];
    own[${e}] = vec3(0.0);
    open[${e}] = 1.0;
    float r = length(d.xz);
    if (abs(d.y) > 0.006 || r > 0.44) return;
    vec2 q = vec2(state.y * d.x - state.x * d.z, state.x * d.x + state.y * d.z);
    vec3 m = textureLod(uMap${e}, square(q), 0.0).rgb;
    m *= m;
    float edge = smoothstep(0.34, 0.44, r);
    float sky = min(m.b / 0.96, 1.0);
    float contact = (1.0 - smoothstep(0.10, 0.48, m.b)) * (1.0 - state.w);
    own[${e}] = (m.r * FLOOR_IN + m.g * FLOOR_OUT + uTint[${e}] * m.r * 0.25) * (1.0 - contact) * state.z * (1.0 - edge);
    open[${e}] = mix(sky, 1.0, edge);
    float dim = max(pow(1.0 - sky, mix(1.0, 1.35, uDay)), contact * state.z * (1.0 - uDay)) * (1.0 - edge) * mix(mix(0.35, 0.96, state.z), 0.78, uDay);
    dark *= 1.0 - dim;
    bounce += toSrgb(uTint[${e}]) * dim * 0.20 * uDay;
  }`)}

  void main() {
    vec3 n = normalize(vN), p = vP;
    float dark = 1.0, all = 1.0;
    vec3 bounce = vec3(0.0), sum = vec3(0.0);
    if (n.y > 0.7) {
      vec3 own[6];
      float open[6];
      ${n(e=>`lamp${e}(own, open, dark, bounce);`)}
      for (int i = 0; i < 6; i++) all *= max(open[i], 0.02);
      for (int i = 0; i < 6; i++) sum += own[i] * all / max(open[i], 0.02);
    }
    sum += vFar * all;

    // How much of the room a point cannot see: the riser behind it, the board above it, the stair in front of it.
    float level = clamp(floor(p.y / uRise + 0.5), 0.0, STAIRS);
    bool top = level > STAIRS - 0.5;
    float q = max(p.z - (top ? WALL : -level * GOING), 0.0), tall = top ? 1.2 : uRise;
    float tread = 0.5 * (1.0 - q / sqrt(q * q + tall * tall));
    // Below the landing there is no stair in front, only the shadow of its own board.
    // The small extra is for pixels that hang over the corner: they belong to the stair above it.
    float up = p.y - floor(p.y / uRise + 0.01) * uRise, over = uRise - BOARD - up;
    if (p.y > STAIRS * uRise + 0.001) { up = p.y - STAIRS * uRise; over = 1.0; }
    if (p.y < -0.002) { up = 1.0; over = -BOARD - p.y; }
    float lip = max(over, 0.0);
    float face = 0.5 * (1.0 - up / sqrt(up * up + GOING * GOING)) + 0.5 * (1.0 - lip / sqrt(lip * lip + LIP * LIP * 2.5));
    float flat_ = smoothstep(0.2, 0.9, n.y);
    float corner = min(mix(face, tread, flat_) + 0.5 * max(-n.y, 0.0), 1.0);
    // No light gets up under the edge of a board.
    sum *= mix(1.0 - 0.92 * smoothstep(0.014, 0.0, lip), 1.0, flat_) * smoothstep(-0.75, 0.1, n.y);

    vec3 lamplight = max(eveningFilm(sum), 0.0);
    vec3 night = toSrgb(lamplight + uNight * (1.0 - corner) * all + vAir);

    float below = step(p.y, -BOARD - 0.0005);
    // Warmer and lighter than the page, or the shades have nothing to stand out from. The front of the landing is the page.
    vec3 base = uPlaster * mix(mix(vec3(0.99, 0.955, 0.905), vec3(1.0), below), vec3(1.16, 1.125, 1.07), flat_);
    vec3 day = base * (1.0 - 0.34 * corner * (1.0 - below)) * dark * mix(1.0, vCast, 1.0 - flat_) + bounce;
    // By day their edges would run through the words beside them.
    day = mix(day, uPlaster * vec3(1.02, 0.985, 0.935), 0.88 * uVeil.z * smoothstep(0.0, 1.0, (gl_FragCoord.x - uVeil.x) / (uVeil.y - uVeil.x)));
    // A lamp that is on by day warms what is right beside it.
    day += toSrgb(lamplight) * vec3(0.16, 0.10, 0.03) * dark;

    gl_FragColor = vec4(mix(night, day, uDay) + grain(gl_FragCoord.xy) / 255.0, 1.0);
  }
`,un=e=>e*Math.PI/180,X=.158,dn=.148,er={off:620,on:960},Z=new c,Q=x.lights[0].id,tr=x.lights.at(-1).id,nr=class{canvas;events;renderer;scene=new a;camera=new ee;set=function(e,t){let n=new o({uniforms:{uLight:{value:0},uDay:{value:0},uFuzz:{value:0},uOpen:{value:0},uPixel:{value:0},...Object.fromEntries(e.map((e,t)=>[`uMap${t}`,{value:e}])),uAt:{value:e.map(()=>new i)},uState:{value:e.map(()=>new i(0,1,0,0))},uTint:{value:e.map(()=>new c)},uRise:{value:t},uNight:{value:new c(.007,.0044,.0037)},uPlaster:{value:new c(203/255,193/255,183/255)},uVeil:{value:new c(0,1,0)}},vertexShader:cn,fragmentShader:ln,stencilWrite:!0,stencilRef:1,stencilZPass:sn}),r=new k(q(t),n);return r.frustumCulled=!1,r.renderOrder=1,r}(b.map(()=>function(){let e=new re(new Uint8Array([0,0,250,255]),1,1);return e.needsUpdate=!0,e}()),T.wide.rise);company=this.set.material.uniforms;door=function(){let e=new y;e.setAttribute(`position`,new v(new Float32Array([-1,1].flatMap(e=>[e,0,-1,e,1,-1,e,0,1,e,1,1])),3)),e.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);let t=new k(e,new o({uniforms:{uLight:{value:0},uDay:{value:0},uFuzz:{value:0},uOpen:{value:0},uPixel:{value:0},uEdge:{value:new B}},vertexShader:`
      uniform vec2 uEdge;
      varying float vOut;
      void main() {
        vOut = position.y * 1.5;
        float x = position.x < 0.0 ? uEdge.x - vOut : uEdge.y + vOut;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(x, position.z * 2.5, ${F.z.toFixed(3)}, 1.0);
      }`,fragmentShader:`
      ${S}
      varying float vOut;
      void main() {
        float a = smoothstep(0.0, ${.013.toFixed(4)}, vOut) * mix(0.94, 0.0, uDay);
        vec3 c = mix(vec3(0.040, 0.026, 0.021), vec3(0.560, 0.522, 0.486), uDay);
        gl_FragColor = vec4((c + grain(gl_FragCoord.xy) / 255.0) * a, a);
      }`,side:2,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1}));return t.renderOrder=3,t.frustumCulled=!1,t}();rig=new nn;lamps=new Map;marks=[];staging=T.wide;mirror=1;veiled=!1;canvasSize={width:1,height:1};request=0;last=0;clock=0;due=[];evening=!0;still=!1;pointer=null;leaving=!1;played=!1;lastOff=null;lastRebel=null;seen=!0;started=!1;gone=!1;constructor(e,t){this.canvas=e,this.events=t,this.renderer=new g({canvas:e,antialias:!0,alpha:!1,stencil:!0,powerPreference:`high-performance`}),this.renderer.debug.checkShaderErrors=!1,this.renderer.setClearColor(1314316,1),this.scene.add(this.set,this.door)}async load(e=!1){let t=this.renderer.compileAsync(this.scene,this.camera),n=e?this.others():null;await this.add(await this.fetch(Q));for(let e of await n??[])await this.add(e);await t}async fetch(e){let t=await dt.create(e,this.company);return this.events.onArrive(e),t}async others(){return(await Promise.all(x.lights.slice(1).map(({id:e})=>this.fetch(e).catch(e=>(console.warn(e),null))))).filter(e=>e!==null)}async add(e){if(this.gone)return e.dispose();this.renderer.initTexture(e.floor),e.root.visible=!1,this.scene.add(e.root),await this.renderer.compileAsync(e.root,this.camera,this.scene),e.root.visible=!0,e.day(!this.evening,!0),this.lamps.set(e.id,e),this.marks.push({id:e.id,x:0,y:0,metre:1,glow:0,headX:0,headY:0,tilt:0}),this.set.material.uniforms[`uMap${b.indexOf(e.id)}`].value=e.floor,this.arrange()}resize(e,t,n,r,i,a,o){this.canvasSize=e,this.veiled=o!==null,o!==null&&this.set.material.uniforms.uVeil.value.set((o-130*a)*r,(o+50*a)*r,1),this.staging=i,this.mirror=a,this.rig.set(this.staging,t,n,a),this.arrange(),this.renderer.setPixelRatio(r),this.renderer.setSize(e.width,e.height,!1),this.draw(),this.wake()}async drawn(){let e=this.renderer.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(t){for(e.flush();!this.gone&&!e.isContextLost()&&e.getSyncParameter(t,e.SYNC_STATUS)!==e.SIGNALED;)await new Promise(e=>setTimeout(e,16));e.deleteSync(t)}}async start(e,t,n,r){this.evening=e,this.still=t,this.started=!0;let i=this.lamps.size>1?Promise.resolve([]):this.others();for(let t of this.lamps.values())t.day(!e,!0);if(t||n){this.rig.open(0);for(let e of await i)await this.add(e);for(let e of b)this.toggle(e,this.evening,!1,!0);return r(),this.events.onOpen(),t||this.later(1200,()=>this.fidget()),this.wake()}for(let e of this.lamps.values())this.doze(e);e&&this.later(x.lights[0].at,()=>this.toggle(Q,this.evening,!0),!0),r();let a=new Promise(e=>this.later(x.hold,e));this.later(x.alone,()=>this.lamps.size<b.length&&this.notice(Q)),this.wake();for(let e of await i)await this.add(e),this.doze(e),this.wake();if(await a,!this.gone){this.rig.open(x.ms);for(let{id:e,at:t}of x.lights.slice(1))this.later(t,()=>this.toggle(e,this.evening,this.evening),!0);this.later(x.wait,()=>this.lookAround(this.marks.find(e=>e.id===tr))),this.later(x.notice,()=>this.lookAround()),this.later(x.bored,()=>this.fidget()),this.later(x.ms,()=>this.events.onOpen()),this.wake()}}fidget(){let e=this.marks.find(e=>e.id===`miles`);!this.played&&e&&(this.notice(`miles`),this.evening&&e.glow>0&&(this.later(er.off,()=>this.played||this.toggle(`miles`,!1,!1),!0),this.later(er.on,()=>this.toggle(`miles`,!0,!0),!0)),this.later(240,()=>this.played||this.lookAround(e)),this.later(1500,()=>this.lookAround()))}doze(e){let{turn:t,tip:n}=et[e.id];e.turn.jump(t*this.mirror),e.tip.jump(n*this.mirror),e.sleep(this.evening,!0)}room(e){if(e===this.evening)return;this.evening=e,this.due=this.due.filter(e=>!e.light),this.rig.push.goal=0;let t=this.still||!this.seen;x.lights.forEach(({id:n},r)=>{this.lamps.get(n)?.day(!e,t),t?this.toggle(n,e,!1,!0):this.later(r*75,()=>this.toggle(n,e,e),!0)}),this.wake()}notice(e){let t=this.lamps.get(e);!this.still&&t&&(t.play(t.asleep?nt:tt[e],this.mirror),this.wake())}press(e){let t=this.lamps.get(e);if(!t)return;let n=!t.on;this.played=!0,this.rig.push.goal=0,this.still?this.toggle(e,n,!1):(t.play(it,this.mirror),this.later(80,()=>this.toggle(e,n,!1),!0),n&&this.later(280,()=>this.notice(e),!0)),n||(this.lastOff=e),this.later(980,()=>this.rebel(),!0),this.wake()}rebel(){if(!this.evening||[...this.lamps.values()].some(e=>e.on))return;let e=b.filter(e=>e!==this.lastOff&&e!==this.lastRebel),t=e[Math.floor(Math.random()*e.length)];if(this.lastRebel=t,this.toggle(t,!0,!this.still),!this.still){let{x:e,y:n,z:r}=this.lamps.get(t).root.position;this.rig.subject=[e,n+X,r],this.rig.push.goal=.42,this.later(480,()=>this.notice(t)),this.later(2200,()=>this.rig.push.goal=0)}this.events.onRebel(t)}toggle(e,t,n,r=!1){let i=this.lamps.get(e);i&&(i.sleep(!t&&this.evening&&!this.still,r),i.on!==t&&(i.light(t,r),n&&i.play(rt,this.mirror),this.events.onLight(e,t)),this.rig.isOpen&&this.lookAround(),this.wake())}point(e,t){this.still||(this.pointer=e,this.played=!0,this.rig.panX.goal=t.x,this.rig.panY.goal=t.y,this.rig.isOpen&&this.lookAround(),this.wake())}get leansIn(){return this.rig.push.goal>0}scroll(e,t=!1){if(this.still)return;this.rig.leave(e,t);let n=e>.22;this.played||=n,(n||this.leaving)&&(this.leaving=n,this.rig.isOpen&&this.lookAround()),this.wake()}visible(e){this.seen=e,e&&this.wake()}lookAround(e){let{width:t,height:n}=this.canvasSize,r=e?{x:e.headX,y:e.headY}:this.leaving?{x:t/2,y:n*1.15}:this.pointer;for(let t of this.marks){if(t===e)continue;let n=this.lamps.get(t.id),{lean:i,turn:a,up:o}=le[t.id];if(n.asleep){n.tip.goal=n.turn.goal=0;continue}let s=t.metre*.2,c=r?(r.x-t.x)/s:0,l=r?(r.y-(t.y-X*t.metre))/s:0,B=Math.sqrt(1.2+c*c+l*l);n.tip.goal=-.2*c*i/B,n.nod.goal=.17*l*Math.abs(i)/B-o,n.turn.goal=.42*c*a/B}}get gap(){let e=(e,t)=>{let{x:n,z:r}=this.staging.spots.find(t=>t.id===e);return this.rig.across((this.rig.apart(n)+t*C[e])*this.mirror,r)};return Math.abs(e(`miles`,-1)-e(`rusty`,1))}arrange(){let e=this.set.material.uniforms,{rise:t}=this.staging;e.uRise.value!==t&&(e.uRise.value=t,this.set.geometry.dispose(),this.set.geometry=q(t));for(let{id:n,step:r,x:i,z:a,turn:o,walks:s}of this.staging.spots){let c=this.lamps.get(n);if(!c)continue;let l=b.indexOf(n);c.stand(this.rig.apart(i)*this.mirror,r*t,a,un(this.mirror>0?o:s?180-o:-o)),e.uAt.value[l].set(c.root.position.x,c.root.position.y,a,0),e.uTint.value[l].set(c.color.r,c.color.g,c.color.b)}}later(e,t,n=!1){this.due.push({at:this.clock+e,run:t,light:n})}wake(){!this.request&&this.seen&&this.started&&!this.gone&&(this.last=performance.now(),this.request=requestAnimationFrame(this.run))}run=e=>{this.request=0;let t=D(e-this.last,0,80);this.last=e;let n=this.tick(t);this.draw(),n&&this.seen&&!this.gone&&(this.request||=requestAnimationFrame(this.run))};tick(e){this.clock+=e;let t=this.due.filter(e=>e.at<=this.clock);this.due=this.due.filter(e=>e.at>this.clock);for(let e of t)e.run();let n=this.rig.tick(e)||this.due.length>0;for(let t of this.lamps.values())n=t.tick(e)||n;return n}draw(){let e=this.set.material.uniforms;for(let[t,n]of this.lamps)e.uState.value[b.indexOf(t)].set(Math.sin(n.heading),Math.cos(n.heading),n.glow,n.lift),t===Q&&(e.uDay.value=this.door.material.uniforms.uDay.value=n.uniforms.uDay.value);e.uVeil.value.z=this.veiled?1-D(this.rig.gone*3):0,this.door.material.uniforms.uEdge.value.set(...this.rig.edges(F)),this.door.scale.x=1+3*this.rig.push.value+6*this.rig.gone,this.rig.look(this.camera,this.canvasSize),this.renderer.render(this.scene,this.camera),this.mark(),this.events.onFrame(this.marks)}mark(){let{width:e,height:t}=this.canvasSize,n=this.camera.matrixWorldInverse.elements,r=this.camera.projectionMatrix.elements[5]*t/2,i=n=>(n.project(this.camera),[(n.x+1)/2*e,(1-n.y)/2*t]);for(let e of this.marks){let t=this.lamps.get(e.id),a=Z.copy(t.root.position);e.metre=r/-(n[2]*a.x+n[6]*a.y+n[10]*a.z+n[14]),[e.x,e.y]=i(a),[e.headX,e.headY]=i(t.onShade(dn,Z));let[o,s]=i(t.onShade(.188,Z));e.tilt=Math.atan2(o-e.headX,e.headY-s),e.glow=t.glow}}dispose(){this.gone=!0,cancelAnimationFrame(this.request);for(let e of this.lamps.values())e.dispose();for(let e of[this.set,this.door])e.geometry.dispose(),e.material.dispose();this.renderer.dispose()}},rr=14,ir=.3,$=[158,137,119],ar=[255,241,224],or=class{heading;lines=[];up=[];rest;painted=``;constructor(e,t){this.heading=e,this.rest=t.map(e=>({el:e,box:{left:0,top:0,width:0,height:0},now:-1}))}measure(e){let t=t=>({left:t.left-e.left,top:t.top-e.top,width:t.width,height:t.height}),n=t(this.heading.getBoundingClientRect()),r=document.createRange();r.selectNodeContents(this.heading);let i=Math.max(1,new Set([...r.getClientRects()].map(e=>Math.round(e.top))).size),a=n.height/i;this.lines=Array.from({length:i},(e,t)=>({...n,top:n.top+t*a,height:a})),this.heading.style.backgroundSize=`100% ${Math.ceil(a)}px`;let o=this.lines.map((e,t)=>`0 ${Math.round(t*a)}px`);this.heading.style.backgroundPosition=[...o,...o].join(`,`),this.up=this.lines.map(()=>`linear-gradient(to top, rgb(${$.join(` `)} / 0) 35%, rgb(${$.join(` `)} / ${ir}) 90%)`),this.heading.style.backgroundRepeat=`no-repeat`;for(let e of this.rest)e.box=t(e.el.getBoundingClientRect());this.painted=``}light(e){let t=(t,n)=>{let r=0;for(let i of e){if(i.glow===0)continue;let e=i.metre*.2,a=(t-i.x)/e,o=(n-(i.y-.158*i.metre))/e;r+=i.glow/(1+1.2*a*a+.7*o*o)}return Math.round((1-Math.exp(-2.9*r))*64)/64},n=[...this.up,...this.lines.map(e=>`linear-gradient(to right, ${Array.from({length:rr},(n,r)=>{let i=r/13,a=t(e.left+i*e.width,e.top+e.height/2);return`rgb(${$.map((e,t)=>Math.round(e+(ar[t]-e)*a)).join(` `)}) ${(i*100).toFixed(1)}%`}).join(`,`)})`)].join(`,`);n!==this.painted&&(this.painted=n,this.heading.style.backgroundImage=n);for(let e of this.rest){let n=Math.round(D(t(e.box.left+e.box.width/2,e.box.top+e.box.height/2)*1.25)*50)/50;n!==e.now&&e.el.style.setProperty(`--lit`,String(e.now=n))}}},sr={x:.1,y:.03},cr=.05,lr=.17,ur=1400,dr=.55,ei=36e5,ti=2e3,ni=class{on;locale;still;report;film;words;hero;undo=[];touch={id:-1,x:0,y:0};placed=new Map;mouse={x:NaN,y:NaN};looking=0;poster=!1;width=0;waiting=0;size=``;gone=!1;dragged=!1;constructor(e,t,n,r){this.on=e,this.locale=t,this.still=n,this.report=r,this.hero=e.stage.closest(`.hero`);let i=this.hero.querySelector(`h1`);this.words=i&&new or(i,[...this.hero.querySelectorAll(`[data-lit-by-lamps]`)]),this.film=new nr(e.canvas,{onArrive:r.onArrive,onFrame:this.follow,onLight:(e,t)=>{t&&(this.hero.dataset.lit=``),r.onLight(e,t)},onRebel:r.onRebel,onOpen:()=>{this.hero.dataset.lit=``,r.onOpen()}})}async run(){if(await Promise.all([this.film.load(d()),document.fonts.ready]),this.gone||(this.listen(),this.fit(),this.scroll(!0),d()&&(await this.film.drawn(),this.on.stage.style.setProperty(`--shown`,`1`),await ce(),await de()),this.gone))return;let{stage:e}=this.on,t=!d()&&performance.now()>4300;this.hero.dataset[t?`lit`:`live`]=``,this.waiting=window.setTimeout(()=>this.hero.dataset.lit=``,ti),await this.film.start(J.get()===`evening`,this.still,t||scrollY>innerHeight*.3,()=>{e.style.setProperty(`--shown`,`1`),this.report.onReady()})}listen(){let{stage:e,canvas:t}=this.on,n=new ResizeObserver(()=>this.fit());n.observe(e);let r=new IntersectionObserver(([e])=>this.film.visible(!!e?.isIntersecting),{rootMargin:`40px 0px`});r.observe(e);let i=(e,t,n,r={passive:!0})=>{e.addEventListener(t,n,r),this.undo.push(()=>e.removeEventListener(t,n,r))};i(window,`scroll`,()=>this.scroll()),i(window,`pointermove`,this.move),i(document.documentElement,`pointerleave`,e=>e.pointerType===`mouse`&&this.film.point(null,{x:0,y:0})),i(e,`pointerdown`,this.down);for(let e of[`pointerup`,`pointercancel`])i(window,e,this.up);i(t,`webglcontextlost`,e=>(e.preventDefault(),this.report.onLost(!0)),{passive:!1}),i(t,`webglcontextrestored`,()=>(this.film.visible(!0),this.report.onLost(!1))),this.undo.push(()=>n.disconnect(),()=>r.disconnect(),J.listen(e=>this.film.room(e===`evening`)))}fit(){let{stage:e}=this.on,{width:t,height:n,top:r,seen:i,area:a,format:o,mirror:s,beside:c}=ue(e,this.locale===`he`?1:-1),l=D(Math.sqrt(ei/(t*n)),1,Math.min(2,devicePixelRatio)),B=[t,n,i,l,o,...Object.values(a).map(Math.round)].join();B!==this.size&&(this.size=B,this.poster=o===`wide`,this.width=t,this.words?.measure(new DOMRect(e.getBoundingClientRect().left,r,t,n)),this.film.resize({width:t,height:n},{width:t,height:i},a,l,T[o],s,c),this.on.line.style.maxWidth=this.poster?`${Math.max(200,this.film.gap-40).toFixed()}px`:``)}scroll(e=!1){let t=this.hero.offsetTop,n=this.hero.offsetHeight-this.on.stage.offsetHeight,r=D((scrollY-t)/(n+innerHeight*dr));this.film.scroll(r,e),this.on.stage.toggleAttribute(`data-leaving`,r>.1),document.documentElement.toggleAttribute(`data-hero-top`,scrollY<t+12)}move=e=>{let{width:t,height:n,left:r,top:i}=this.on.stage.getBoundingClientRect();if(e.pointerType===`mouse`){if(Object.assign(this.mouse,{x:e.clientX,y:e.clientY}),i+n<0)return;this.film.point({x:e.clientX-r,y:e.clientY-i},{x:sr.x*D(2*(e.clientX-r)/t-1,-1,1),y:-sr.y*D(2*e.clientY/innerHeight-1,-1,1)})}else if(e.pointerId===this.touch.id){Math.abs(e.clientX-this.touch.x)>12&&(this.dragged=!0);let n=D(-.34*(e.clientX-this.touch.x)/t,-.17,lr);this.film.point({x:e.clientX-r,y:e.clientY-i},{x:n,y:0})}};down=e=>{this.dragged=!1,e.pointerType!==`mouse`&&e.isPrimary&&(clearTimeout(this.looking),Object.assign(this.touch,{id:e.pointerId,x:e.clientX,y:e.clientY}),this.move(e))};up=e=>{e.pointerId===this.touch.id&&(this.touch.id=-1,this.looking=window.setTimeout(()=>this.film.point(null,{x:0,y:0}),ur))};follow=e=>{for(let{id:t,x:n,y:r,metre:i,headX:a,headY:o,tilt:s}of e){let e=this.on.tags.get(t),c=i/1e3,l=`translate(${n.toFixed(1)}px, ${r.toFixed(1)}px) scale(${c.toFixed(3)})`,B=`translate(${((a-n)/c).toFixed(1)}px, ${((o-r)/c).toFixed(1)}px) rotate(${s.toFixed(3)}rad)`;e&&this.placed.get(t)!==l+B&&(this.placed.set(t,l+B),e.style.transform=l,e.style.visibility=`visible`,e.lastElementChild.style.transform=B)}this.words?.light(e),this.speak(e)};speak(e){let t=e.find(e=>e.id===`rusty`),n=e.find(e=>e.id===`miles`);if(!t||!n)return;let r=this.locale===`he`?1:-1,i=(t.x+n.x+r*(C.rusty*t.metre-C.miles*n.metre))/2;this.on.line.style.transform=this.poster?`translateX(${D(i,this.width*.3,this.width*.7).toFixed(1)}px) translateX(-50%)`:``}points(e){return!this.film.leansIn&&(e.clientX!==this.mouse.x||e.clientY!==this.mouse.y)}get busy(){return this.film.leansIn}notice(e){this.film.notice(e)}press(e,t){if(this.film.press(e),!t)return;let{width:n,left:r,top:i}=this.on.stage.getBoundingClientRect(),a=this.touch.x-r;this.film.point({x:a,y:this.touch.y-i},{x:cr*D(2*a/n-1,-1,1),y:0})}dispose(){this.gone=!0,clearTimeout(this.looking),clearTimeout(this.waiting);for(let e of this.undo)e();document.documentElement.removeAttribute(`data-hero-top`),this.film.dispose()}};export{ni as Director};