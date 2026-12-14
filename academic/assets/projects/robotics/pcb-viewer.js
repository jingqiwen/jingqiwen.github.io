'use strict';
const el = id => document.getElementById(id);
const stage=el('board'), flat=el('flat');
function selectView(side) {
  for(const id of ['front','back','angle']) el(id).setAttribute('aria-pressed',id===side);
}
function flatMode() {
  flat.hidden=false;
  stage.querySelector('canvas')?.remove();
  el('angle').disabled=true;
  el('manipulate').hidden=true;
  el('help').textContent='当前使用高清平面图。可切换正反面，点击高清图查看细节。';
  for (const side of ['front','back']) el(side).onclick=()=>{
    flat.src='pcb-'+side+'.png';
    flat.alt=side==='front'?'控制板正面':'控制板背面';
    selectView(side);
  };
  el('front').click();
}
flatMode();
async function startViewer(T) {
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const canvas=renderer.domElement;
  const scene=new T.Scene(), board=new T.Group();
  const camera=new T.OrthographicCamera(-60,60,60,-60,1,600);
  camera.position.z=300;
  scene.add(board);
  const loader=new T.TextureLoader();
  const maps=await Promise.all(['front','back'].map(side=>loader.loadAsync('pcb-'+side+'.png')));
  maps.forEach((tex,i)=>{
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    const face=new T.Mesh(new T.PlaneGeometry(70,90),new T.MeshBasicMaterial({map:tex,alphaTest:.5}));
    face.rotation.y=i*Math.PI;
    face.position.z=i?-.812:.812;
    board.add(face);
  });
  const material=color=>new T.MeshStandardMaterial({color,metalness:.28,roughness:.52});
  const gold=material(0xe0c07c), black=material(0x242d3d), silver=material(0xd1dce5);
  const plate=new T.Shape();
  plate.moveTo(-32,45);
  plate.lineTo(32,45); plate.absarc(32,42,3,Math.PI/2,0,true);
  plate.lineTo(35,-42); plate.absarc(32,-42,3,0,-Math.PI/2,true);
  plate.lineTo(-32,-45); plate.absarc(-32,-42,3,-Math.PI/2,-Math.PI,true);
  plate.lineTo(-35,42); plate.absarc(-32,42,3,Math.PI,Math.PI/2,true);
  for (const [left,top,w,h] of pcbData.holes) {
    const hole=new T.Path(), x=left-35, y=45-top, r=Math.min(w,h)/2;
    if (w===h) hole.absarc(x,y,r,0,Math.PI*2);
    else if(w>h){
      hole.absarc(x+w/2-r,y,r,-Math.PI/2,Math.PI/2);
      hole.absarc(x-w/2+r,y,r,Math.PI/2,1.5*Math.PI);
    } else {
      hole.absarc(x,y+h/2-r,r,0,Math.PI);
      hole.absarc(x,y-h/2+r,r,Math.PI,2*Math.PI);
    }
    plate.holes.push(hole);
  }
  const substrate=new T.ExtrudeGeometry(plate,{depth:1.6,bevelEnabled:false,curveSegments:12});
  substrate.translate(0,0,-.8);
  board.add(new T.Mesh(substrate,[material(0x0d3260),gold]));
  function add(geometry,mat,x,y,z) {
    const part=new T.Mesh(geometry,mat);
    part.position.set(x-35,45-y,z);
    board.add(part);
    return part;
  }
  const box=(x,y,z,w,h,d,mat)=>add(new T.BoxGeometry(w,h,d),mat,x,y,z);
  for(const [name,pins] of Object.entries(pcbData.pins)) {
    for(const [x,y] of pins) {
      if(name.startsWith('H')) {
        box(x,y,2,.59,.59,11,silver);
        box(x,y,2,2.26,2.26,2.34,black);
      } else if (name==='DC1') {
        const slot=y>65;
        box(x,y,-.95,slot?2.9:.4,slot?.4:2.9,4.8,silver);
      } else if(name==='U2') {
        box(x,y,-.9,.48,1.16,4.9,silver);
      } else {
        box(x,y,-.66,.55,.55,4.25,silver);
        box(x,y,5,2.52,2.54,8.4,black);
        box(x,y,9.24,.92,.92,.1,gold);
        box(x,y,9.3,.61,.61,.08,black);
      }
    }
  }
  // DC barrel connector and slide switch. Positions follow their footprint pads.
  box(7.9,62,3.1,14.35,8.9,4.6,black);
  box(2.6,62,6,3.8,8.9,10.3,black);
  const barrel=(x,z,r,length,mat)=>add(new T.CylinderGeometry(r,r,length,48),mat,x,62,z).rotation.z=Math.PI/2;
  barrel(8.2,6.6,4.25,13.4,black);
  barrel(.53,6.6,3.56,.42,silver);
  barrel(.29,6.6,3.12,.12,black);
  barrel(.18,6.6,1,.15,silver);
  box(10.3,38.58,3.4,6.3,12.65,5.2,silver);
  box(6.9,38.58,3.4,.65,10,3.2,black);
  box(4.9,36,3.4,6,3.8,2.75,black);
  scene.add(new T.HemisphereLight(0xf6faff,0xc3dcff,1.9));
  for(const [x,y,z] of [[45,90,140],[-65,-40,-110]]) {
    const light=new T.DirectionalLight(0xfff5dc,2);
    light.position.set(x,y,z);
    scene.add(light);
  }
  let tilt=.23,turn=-.35,moving=false,scale=1,px=0,py=0,unit;
  let frame=0;
  function draw() {
    if(frame) return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      board.rotation.set(tilt,turn,0,'XYZ');
      board.position.set(px*unit,-py*unit,0);
      camera.zoom=scale;
      camera.updateProjectionMatrix();
      renderer.render(scene,camera);
      el('zoom').textContent=Math.round(scale*100)+'%';
    });
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=stage;
    renderer.setSize(w,h,false);
    unit=Math.max(88/w,108/h);
    camera.left=-w*unit/2;camera.right=-camera.left;
    camera.top=h*unit/2;camera.bottom=-camera.top;
    draw();
  }
  function zoomBy(f){
    scale=Math.min(5,Math.max(.6,scale*f));
    draw();
  }
  function pan(on){
    moving=on;el('move').setAttribute('aria-pressed',String(on));
  }
  function preset(side) {
    tilt=side==='angle' ? .23 : 0;
    turn=side==='angle' ? -.35 : side==='back' ? Math.PI : 0;
    px=py=0;scale=1;pan(false);
    selectView(side);
    draw();
  }
  for (const id of ['front','back','angle']) el(id).onclick=()=>preset(id);
  el('reset').onclick=()=>preset('angle');
  el('move').onclick=()=>pan(!moving);
  el('in').onclick=()=>zoomBy(1.25);
  el('out').onclick=()=>zoomBy(.8);
  const pointers=new Map();
  function distance(){
    const [a,b]=pointers.values();
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,e);
  };
  canvas.onpointermove=e=>{
    const old=pointers.get(e.pointerId);
    if(!old)return;
    const pinch=pointers.size===2?distance():0;
    pointers.set(e.pointerId,e);
    const dx=e.clientX-old.clientX,dy=e.clientY-old.clientY;
    if(pinch)zoomBy(distance()/pinch);
    else if(moving||e.shiftKey){px+=dx/scale;py+=dy/scale}
    else{turn+=dx*Math.PI/Math.min(stage.clientWidth*.7,420);tilt+=dy*.009;selectView('angle')}
    draw();
  };
  canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>pointers.delete(e.pointerId);
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-e.deltaY*.0015))},{passive:false});
  canvas.tabIndex=0;
  canvas.setAttribute('aria-label','控制板 3D 模型，使用方向键旋转');
  canvas.onkeydown=e=>{
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();
    turn+=(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'))*.18;
    tilt+=(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'))*.18;
    selectView('angle');draw();
  };
  canvas.addEventListener('webglcontextlost',flatMode);
  stage.append(canvas);
  resize();
  new ResizeObserver(resize).observe(stage);
  flat.hidden=true;
  el('angle').disabled=false;
  el('manipulate').hidden=false;
  el('help').textContent='拖动旋转，滚轮或双指缩放。放大后可切换到平移模式查看局部。';
  preset('angle');
}
if (window.THREE) startViewer(window.THREE).catch(flatMode);
