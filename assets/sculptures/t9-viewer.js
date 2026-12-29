// One indexed draw for the T9. The print sheet includes the 4:3 playback image.
window.initT9Viewer = function ({mountMesh, studio, mat4Mul: mul, mat4RotX: rx,
    mat4RotY: ry, mat4RotZ: rz, reducedMotion, enter}) {
  const canvas = document.getElementById("t9Canvas");
  const orbit = canvas.parentElement;
  const slot = orbit.parentElement;
  const viewer = document.getElementById("t9Viewer");
  const flip = viewer.querySelector("[data-flip]");
  const zoom = document.querySelector(".t9-zoom");
  const fragment = studio + `
    float grit(vec3 p){
      p=fract(p*vec3(.1137,.0973,.1267));
      p+=dot(p,p.yzx+33.33);
      return fract((p.x+p.y)*p.z)-.5;
    }
    // Broad softboxes, a black flag, and narrow warm strip reflected in the disc.
    vec3 reflections(vec3 v){
      float u=v.y+.48*v.x, w=v.x-.36*v.y;
      vec3 c=mix(vec3(.06,.08,.12),vec3(.68,.73,.81),smoothstep(-.35,.47,u));
      c+=vec3(.68,.69,.7)*(smoothstep(-.18,-.12,u)-smoothstep(.12,.17,u));
      c+=vec3(.69,.56,.43)*smoothstep(.38,.44,w);
      c-=vec3(.31,.3,.29)*(smoothstep(.22,.24,w)-smoothstep(.32,.35,w));
      c+=vec3(.85,.88,.98)*exp(-sq((w+.33)*18.));
      c+=vec3(.56,.53,.5)*exp(-sq((u+.48)*7.));
      return clamp(c,0.,1.1);
    }
    void main(){
      vec3 n=normalize(N), v=normalize(eye-R), r=reflect(-v,n);
      float m=floor(T.z+.5);
      float f=pow(1.-abs(dot(n,v)),3.);
      float key=dot(n,normalize(vec3(-.55,.74,.44)));
      float grain=grit(floor(P*41.));
      float brush=grit(floor(P*vec3(.21,53.,.88)));
      float stripe=.5+.5*sin(5.*r.x+1.9*r.y);
      vec3 gleam=light(r);
      vec3 c=vec3(.69,.731,.78)*(.86+.24*key+.12*stripe)+gleam*.24+f*.12;
      c+=vec3(.04,.025,.012)*smoothstep(.04,.9,-r.y);
      if(m==0.){
        c+=.038*smoothstep(-36.,44.,P.x);
        if(P.z>6.)c-=.19*exp(-abs(P.y+5.)*1.05);
      }
      if(m==1.) c=vec3(.074,.087,.112)+.055*key+.06*gleam;
      if(m==2.||m==15.){
        c=reflections(r)*.76+.1+gleam*.32;
        if(m==15.)c=c*.55+vec3(.38,.397,.42);
      }
      if(m==3.) {
        c+=.07*stripe-.09+brush*.045;
        c-=.24*exp(-max(0.,length(P.xy-vec2(27.6,11.28))-15.75)*1.7);
      }
      if(m==4.){
        vec2 uv=(P.xy-vec2(27.6,11.28))/15.5;
        vec3 env=normalize(r+vec3(uv*.89,0.));
        c=reflections(env)*.84+vec3(.035,.044,.048)+gleam*.07;
        c+=.08*exp(-sq((length(uv)-.985)*110.));
      }
      if(m==6.)c=vec3(.032,.041,.068)+.07*gleam+.035*stripe;
      if(m==8.)c=c*.6+.24*reflections(r);
      if(m==9.||m==10.){
        c=vec3(.61,.596,.566)*(.82+.35*key)+gleam*.06;
        if(m==9.)c+=.066*sin(T.y*100.+sin(T.x*2350.))+.034*sin(T.x*1730.-T.y*66.)+.08*grain;
      }
      if(m==14.)c=vec3(.27,.61,.49);
      c+=grain*.038;
      if(m==0.||m==3.||m==5.||m==6.||m==7.||m==8.||m==11.||m==12.||m==13.){
        vec4 ink=texture2D(sheet,T.xy);
        if(m==7.){
          float rows=sin(T.y*4280.)*.014;
          c=ink.rgb*vec3(.963,1.,1.045)+vec3(.018,.036,.067)+rows;
          c=mix(c,vec3(.43,.62,.89),f*.72)+.07*gleam+.04*stripe;
        }else{
          c=mix(c,ink.rgb*(.91+.095*key)+gleam*.11,ink.a);
        }
      }
      gl_FragColor=vec4(c,1.);
    }
  `;
  let mesh, visible=false, frame=0, drag=null, moved=false;
  let yaw=.32, pitch=.16, roll=-.066, target=yaw, tilt=pitch, bank=roll;
  const pi=Math.PI;
  const rear=()=>Math.cos(target)<0;
  function paint(){
    const w=canvas.width,h=canvas.height;
    if(!w||!h)return;
    if(mesh){
      const rot=mul(rz(roll),mul(rx(pitch),ry(yaw)));
      // Keep the case centred while allowing room for the attached wrist loop.
      const span=Math.max(87,119*h/w);
      mesh.draw(rot,[-4*Math.cos(yaw),-6,276],2*Math.atan(span/552),1,[0,0,0,0]);
    }else{
      const index=(Math.round(yaw*18/pi)%36+36)%36;
      orbit.style.backgroundPosition=(index%6)*20+"% "+Math.floor(index/6)*20+"%";
    }
    flip.textContent=rear()?"翻到正面":"翻到背面";
  }
  function tick(){
    frame=0;
    if(!visible&&!viewer.open)return;
    const k=drag||reducedMotion.matches?1:.22;
    yaw+=(target-yaw)*k;pitch+=(tilt-pitch)*k;roll+=(bank-roll)*k;
    paint();
    if(Math.abs(yaw-target)+Math.abs(pitch-tilt)+Math.abs(roll-bank)>.0004) schedule();
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(tick)}
  function resize(){
    if(!canvas.clientWidth||!canvas.clientHeight)return;
    const dpr=Math.min(2.5,Math.max(1.6,window.devicePixelRatio));
    canvas.width=Math.round(canvas.clientWidth*dpr);
    canvas.height=Math.round(canvas.clientHeight*dpr);
    schedule();
  }
  function fallback(){
    mesh=null;
    orbit.classList.remove("has-mesh");
    orbit.style.backgroundImage='url("assets/sculptures/t9-orbit.webp")';
    orbit.style.backgroundSize="600% 600%";
    paint();
  }
  function init(){
    if(!window.urumqiT9)return;
    const image=new Image();
    image.onload=()=>{
      mesh=mountMesh(canvas,window.urumqiT9.mesh,fragment);
      if(!mesh)return fallback();
      mesh.texture(image);
      orbit.style.backgroundImage="";
      orbit.classList.add("has-mesh");
      resize();
    };
    image.onerror=fallback;
    image.src=window.urumqiT9.texture;
  }
  let loading=false;
  function load(){
    if(window.urumqiT9){init();return;}
    const file=document.createElement("script");
    file.src="assets/sculptures/dsc-t9.js";
    file.onload=init;
    file.onerror=()=>{loading=false;fallback()};
    document.head.appendChild(file);
  }
  function activate(){
    visible=document.getElementById("flowerView").classList.contains("is-open") &&
      !document.getElementById("atlasMapStage").hidden;
    if(visible){
      if(!loading){loading=true;load()}
      resize();
    }
  }
  const observer=new MutationObserver(activate);
  observer.observe(document.getElementById("flowerView"),{attributes:true,attributeFilter:["class"]});
  observer.observe(document.getElementById("atlasMapStage"),{attributes:true,attributeFilter:["hidden"]});
  new ResizeObserver(resize).observe(orbit);
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();fallback()});
  canvas.addEventListener("webglcontextrestored",init);
  activate();

  orbit.addEventListener("pointerdown",e=>{
    if(drag||e.button!==0)return;
    orbit.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,w:orbit.clientWidth};
    moved=false;
  });
  orbit.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!moved&&Math.hypot(dx,dy)<5)return;
    moved=true;
    target=drag.yaw+dx/drag.w*pi*1.68;
    tilt=Math.max(-1.49,Math.min(1.49,drag.pitch+dy/drag.w*3.6));
    bank=0;
    schedule();
  });
  function release(e){
    if(!drag||drag.id!==e.pointerId)return;
    drag=null;
    if(moved&&Math.abs(Math.sin(target))<.27&&Math.abs(tilt)<.34){
      target=Math.round(target/pi)*pi;tilt=0;
    }
    schedule();
  }
  orbit.addEventListener("lostpointercapture",release);
  orbit.addEventListener("pointerup",release);
  orbit.addEventListener("pointercancel",release);
  function turn(){
    target=(Math.round(target/pi)+1)*pi;tilt=0;bank=0;schedule();
  }
  orbit.addEventListener("click",e=>{
    if(e.detail&&moved)return;
    if(viewer.open)turn();else enter();
  });
  orbit.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
    e.preventDefault();
    if(e.key==="ArrowLeft"||e.key==="ArrowRight")target+=(e.key==="ArrowRight"?1:-1)*pi/6;
    else tilt=Math.max(-1.49,Math.min(1.49,tilt+(e.key==="ArrowDown" ? .2 : -.2)));
    bank=0;schedule();
  });
  zoom.onclick=()=>{
    viewer.querySelector(".t9-stage").append(orbit);
    orbit.setAttribute("aria-label","拖动旋转相机，点击翻面");
    viewer.showModal();resize();
  };
  viewer.onclose=()=>{
    slot.append(orbit);
    orbit.setAttribute("aria-label","索尼 DSC-T9，拖动或按方向键旋转，点击进入乌鲁木齐相册");
    resize();
  };
  viewer.querySelector("[data-close]").onclick=()=>viewer.close();
  viewer.querySelector("[data-enter]").onclick=()=>{viewer.close();enter()};
  flip.onclick=turn;
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
};
