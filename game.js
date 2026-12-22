import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js';

const host = document.querySelector('#game-view');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080b0a);
scene.fog = new THREE.FogExp2(0x111511, 0.027);
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.08, 90);
camera.position.set(0, 1.64, 9.2);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.32;
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);

const mat = (color, roughness = .86, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
const wood = mat(0x302920), woodDark = mat(0x191816), aged = mat(0x483a2b), plaster = mat(0x48453a), floorMat = mat(0x292823), paper = mat(0x777365, .93), metal = mat(0x332c20, .62, { metalness: .4 });
const world = new THREE.Group(); scene.add(world);
const boxGeo = new THREE.BoxGeometry(1,1,1);
function box(parent, x,y,z, sx,sy,sz, material, cast = true) { const o = new THREE.Mesh(boxGeo, material); o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o; }
function cylinder(parent, x,y,z, r1,r2,h, material, sides=8) { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,sides),material); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; parent.add(o); return o; }
function makeNoiseTexture(base, stain, seed = 1) {
  const c = document.createElement('canvas'); c.width=256;c.height=256; const ctx=c.getContext('2d'); ctx.fillStyle=base;ctx.fillRect(0,0,256,256);
  let n=seed; const rand=()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296};
  for(let i=0;i<1500;i++){const x=rand()*256,y=rand()*256,a=.025+rand()*.11;ctx.fillStyle=stain.replace('ALPHA',a.toFixed(3));ctx.fillRect(x,y,rand()*3+1,rand()*3+1)}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t;
}
const woodTexture=makeNoiseTexture('#30291f','rgba(5,3,2,ALPHA)',22); woodTexture.repeat.set(2,1);
const floorTexture=makeNoiseTexture('#292823','rgba(180,161,126,ALPHA)',48);floorTexture.repeat.set(4,12);
const plasterTexture=makeNoiseTexture('#454238','rgba(5,4,3,ALPHA)',77);plasterTexture.repeat.set(3,4);
wood.map=woodTexture; floorMat.map=floorTexture; plaster.map=plasterTexture;

// Long, old timber corridor, framed by dark beams and patched shoji screens.
box(world,0,-.17,-12,9,.3,54,floorMat);
box(world,0,4.12,-12,9,.34,54,woodDark);
box(world,-4.38,1.9,-12,.28,4.1,54,woodDark); box(world,4.38,1.9,-12,.28,4.1,54,woodDark);
box(world,-4.18,1.6,-12,.15,3.15,53,plaster);box(world,4.18,1.6,-12,.15,3.15,53,plaster);
// Floorboard seams and scuffed thresholds.
for(let z=14;z>-40;z-=2.2){box(world,0,.003,z,8.1,.018,.025,woodDark,false);}
for(let x=-3.6;x<=3.61;x+=1.2) box(world,x,-.005,-12,.018,.012,54,aged,false);
// Heavy repeating rafters and vertical timber framing.
for(let z=13;z>-40;z-=4){box(world,0,3.77,z,8.5,.25,.22,wood);box(world,-4.02,1.85,z,.3,3.85,.27,wood);box(world,4.02,1.85,z,.3,3.85,.27,wood);}
for(const side of [-1,1]){
  for(let z=11;z>-38;z-=6){
    const x=side*4.06;
    // Shoji panels framed in dark wood, paper clouded with age.
    box(world,x,1.75,z,.09,2.55,4.7,paper,false);
    box(world,x+side*.07,3.07,z,.2,.12,4.95,wood);
    box(world,x+side*.07,.47,z,.2,.13,4.95,wood);
    for(let zz=-2;zz<=2;zz++) box(world,x+side*.08,1.75,z+zz,.18,2.55,.11,wood);
    for(let yy=0;yy<4;yy++) box(world,x+side*.08,.75+yy*.64,z,.18,.075,4.8,wood);
  }
}
// Far gate and small, roofed altar.
box(world,0,2,-39.4,8.7,4,.35,woodDark);
for(let x=-2.5;x<=2.51;x+=2.5) box(world,x,1.7,-38.5,.24,3.4,.32,aged);
box(world,0,3.48,-38.5,6.4,.22,.45,wood);box(world,0,3.7,-38.5,7.1,.17,.5,woodDark);
box(world,0,.45,-37.8,2.5,.9,1.2,wood);box(world,0,1.02,-37.8,2.9,.16,1.45,aged);
// A red offering cloth on the altar.
box(world,0,1.12,-37.8,1.1,.025,.9,mat(0x602b24,.95));
// Stone lanterns, wet moss and scattered roots.
const stone=mat(0x343832), moss=mat(0x343c2b);
function stoneLantern(x,z){
  box(world,x,.15,z,.72,.28,.72,stone);box(world,x,.62,z,.4,.8,.4,stone);box(world,x,1.13,z,.72,.18,.72,stone);box(world,x,1.48,z,.52,.52,.52,stone);
  const glow=new THREE.PointLight(0xb66b42,1.1,5,2);glow.position.set(x,1.43,z);scene.add(glow);
  const pane=mat(0xb07443,.4,{emissive:0x6c3519,emissiveIntensity:.8});box(world,x,1.47,z+.27,.24,.23,.025,pane,false);
}
stoneLantern(-2.65,-14);stoneLantern(2.65,-27);stoneLantern(-2.65,-36);
// Root-like floor debris, damp stones and fallen leaves.
for(let i=0;i<40;i++){
 const x=(Math.random()-.5)*7.5,z=11-Math.random()*49;
 const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.08+Math.random()*.18,0),Math.random()<.5?stone:moss);rock.position.set(x,.02,z);rock.scale.set(1,.38,.7);rock.rotation.y=Math.random()*6;rock.castShadow=true;world.add(rock);
}
// Hanging rope and paper streamers around the altar.
for(let x of [-1.7,1.7]){cylinder(world,x,2.5,-35.9,.035,.045,2.1,aged,6);for(let k=0;k<3;k++){let f=box(world,x+(k-1)*.16,1.5,-35.9,.12,.5,.025,mat(0xc3bba1),false);f.rotation.z=(k-1)*.1;}}

// The three charms pulse faintly when near; each one hangs over a small offering stand.
const charms=[];
function addCharm(x,z,index){
 const g=new THREE.Group();g.position.set(x,1.55,z);world.add(g);
 const glowMat=new THREE.MeshStandardMaterial({color:0xbcae87,roughness:.78,emissive:0x8f3f26,emissiveIntensity:.26,side:THREE.DoubleSide});
 const tag=new THREE.Mesh(new THREE.PlaneGeometry(.37,.67),glowMat);tag.rotation.y=(x>0?-.28:.28);g.add(tag);
 const top=new THREE.Mesh(new THREE.PlaneGeometry(.24,.12),mat(0x762c25));top.position.y=.18;g.add(top);
 for(let j=-1;j<=1;j++){const line=box(g,j*.11,-.02,.015,.014,.43,.01,mat(0x554736),false);}
 const thread=cylinder(g,0,.52,0,.009,.009,.5,aged,5);thread.position.y=.47;
 const glow=new THREE.PointLight(0xc75a35,.42,3);glow.position.set(0,.1,.18);g.add(glow);
 const standX=x>0?3.38:-3.38;box(world,standX,.48,z,.66,.95,.58,wood);box(world,standX,.98,z,.9,.1,.8,aged);
 charms.push({group:g,light:glow,position:new THREE.Vector3(x,1.55,z),collected:false,index});
}
addCharm(-3.18,-5.5,0);addCharm(3.18,-18.5,1);addCharm(-3.18,-30.5,2);

// Presence: a half-seen shrine spirit with a cracked white mask.
const enemy=new THREE.Group(); scene.add(enemy); enemy.position.set(.5,0,-34);
const bodyMat=mat(0x101110,1), robeMat=mat(0x171714,1), maskMat=mat(0xb1a995,.7), inkMat=mat(0x180f0d,.6,{emissive:0x240500,emissiveIntensity:.8});
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.52,1.28,5,8),bodyMat);body.position.y=1.12;body.scale.set(.9,1.15,.8);body.castShadow=true;enemy.add(body);
const robe=new THREE.Mesh(new THREE.ConeGeometry(.82,1.5,8,1,true),robeMat);robe.position.y=.58;robe.castShadow=true;enemy.add(robe);
const head=new THREE.Mesh(new THREE.SphereGeometry(.35,14,12),bodyMat);head.position.y=2.23;head.scale.set(.78,1.15,.72);head.castShadow=true;enemy.add(head);
const face=new THREE.Mesh(new THREE.SphereGeometry(.245,16,12),maskMat);face.position.set(0,2.22,.26);face.scale.set(.8,1.1,.45);enemy.add(face);
// Mask crack and hollow eye sockets, always turned toward the player.
for(const x of [-.105,.105]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.062,8,8),inkMat);eye.position.set(x,2.27,.365);enemy.add(eye);}
const mouth=new THREE.Mesh(new THREE.BoxGeometry(.12,.025,.02),inkMat);mouth.position.set(0,2.08,.36);enemy.add(mouth);
const crack=new THREE.Mesh(new THREE.BoxGeometry(.012,.38,.012),mat(0x4a342d));crack.position.set(.04,2.3,.37);crack.rotation.z=.16;enemy.add(crack);
for(const side of [-1,1]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.8,3,5),bodyMat);arm.position.set(side*.58,1.25,.02);arm.rotation.z=side*.18;arm.castShadow=true;enemy.add(arm);}
enemy.visible=true;
const redEye=new THREE.PointLight(0x58140d,.45,4);redEye.position.set(0,2.2,.3);enemy.add(redEye);

// Lighting: cold moon through the paper walls, and just enough warm lantern light.
scene.add(new THREE.HemisphereLight(0x718595,0x201a13,.82));
const moon=new THREE.DirectionalLight(0x91a0a0,1.05);moon.position.set(-5,9,4);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);moon.shadow.camera.left=-12;moon.shadow.camera.right=12;moon.shadow.camera.top=12;moon.shadow.camera.bottom=-44;moon.shadow.bias=-.001;scene.add(moon);
const altarGlow=new THREE.PointLight(0x852d20,1.15,9,2);altarGlow.position.set(0,2.1,-37.5);scene.add(altarGlow);
const flashlight=new THREE.SpotLight(0xd9dfd2,115,29,Math.PI/7,.42,1.15);flashlight.position.set(0,0,0);flashlight.target.position.set(0,0,-1);camera.add(flashlight);camera.add(flashlight.target);scene.add(camera);

const title=document.querySelector('#title-screen'), pauseScreen=document.querySelector('#pause-screen'), endScreen=document.querySelector('#end-screen'), hud=document.querySelector('#hud');
const touchControls=document.querySelector('#touch-controls'), supportsTouch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
const prompt=document.querySelector('#prompt'), promptText=document.querySelector('#prompt-text'), countEl=document.querySelector('#relic-count'), objective=document.querySelector('#objective-text');
let state='title', collected=0, battery=100, lightOn=true, yaw=0,pitch=0, audio=null, elapsed=0, stepClock=0, whisperClock=13, enemyDazed=0, enemyTime=0, lastTime=performance.now(), wasPointerLocked=false;
const keys={};let joystick={x:0,y:0}, touchRunning=false;
function updateCameraRotation(){camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;}
updateCameraRotation();

// A small synthesized soundscape: low wind, distant timber creaks, soft wet steps.
function initAudio(){
 if(audio){if(audio.ctx.state==='suspended')audio.ctx.resume();return;}
 const ctx=new (window.AudioContext||window.webkitAudioContext)();const master=ctx.createGain();master.gain.value=.27;master.connect(ctx.destination);
 const drone=ctx.createOscillator(), droneGain=ctx.createGain(), filter=ctx.createBiquadFilter();drone.type='sine';drone.frequency.value=48;filter.type='lowpass';filter.frequency.value=180;droneGain.gain.value=.19;drone.connect(filter);filter.connect(droneGain);droneGain.connect(master);drone.start();
 const hum=ctx.createOscillator(), hg=ctx.createGain();hum.type='triangle';hum.frequency.value=72;hg.gain.value=.026;hum.connect(hg);hg.connect(master);hum.start();
 const buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.32;
 const wind=ctx.createBufferSource(),wg=ctx.createGain(),wf=ctx.createBiquadFilter();wind.buffer=buffer;wind.loop=true;wf.type='lowpass';wf.frequency.value=390;wg.gain.value=.17;wind.connect(wf);wf.connect(wg);wg.connect(master);wind.start();
 audio={ctx,master,drone,droneGain,hum,hg,wind,wg};
}
function soundTone(freq=80,dur=.13,vol=.1,type='sine',sweep=0){if(!audio)return;const c=audio.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(freq,c.currentTime);if(sweep)o.frequency.exponentialRampToValueAtTime(Math.max(20,freq+sweep),c.currentTime+dur);g.gain.setValueAtTime(vol,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);o.connect(g);g.connect(audio.master);o.start();o.stop(c.currentTime+dur+.02);}
function noiseBurst(duration=.16,volume=.12,cutoff=700){if(!audio)return;const c=audio.ctx,b=c.createBuffer(1,Math.floor(c.sampleRate*duration),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=cutoff;g.gain.setValueAtTime(volume,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);s.connect(f);f.connect(g);g.connect(audio.master);s.start();}
function stepSound(running){noiseBurst(.13,running?.2:.12,running?1000:620);soundTone(running?68:52,.16,running?.055:.04,'triangle',-24);}

function syncTouchControls(){touchControls.classList.toggle('hidden',!supportsTouch||state!=='playing');}
function startGame(){initAudio();state='playing';title.classList.remove('active');pauseScreen.classList.remove('active');endScreen.classList.remove('active');hud.classList.remove('hidden');syncTouchControls();document.querySelector('#audio-toast').classList.add('hidden');
 if(!supportsTouch&&innerWidth>700&&renderer.domElement.requestPointerLock)renderer.domElement.requestPointerLock();camera.position.set(0,1.64,9.2);yaw=0;pitch=0;updateCameraRotation();collected=0;battery=100;lightOn=true;flashlight.intensity=115;enemy.position.set(.5,0,-34);enemyDazed=0;enemyTime=0;elapsed=0;countEl.textContent='0';objective.textContent='Find the three warding charms';for(const c of charms){c.collected=false;c.group.visible=true;} }
function pauseGame(){if(state!=='playing')return;state='paused';pauseScreen.classList.add('active');syncTouchControls();if(document.pointerLockElement)document.exitPointerLock();}
function resumeGame(){if(state!=='paused')return;state='playing';pauseScreen.classList.remove('active');syncTouchControls();if(!supportsTouch&&innerWidth>700)renderer.domElement.requestPointerLock();initAudio();}
function finish(won){state='ended';if(document.pointerLockElement)document.exitPointerLock();hud.classList.add('hidden');syncTouchControls();endScreen.classList.add('active');document.querySelector('#end-eyebrow').textContent=won?'THE MOUNTAIN RELEASES YOU':'FIELD RECORDING ENDED';document.querySelector('#end-title').textContent=won?'DAWN FINDS YOU':'THE SHRINE REMEMBERS';document.querySelector('#end-copy').textContent=won?'You carry the last charm beyond the torii. Behind you, the mountain goes quiet.':'A pale hand closes around the light. The recording ends in static.';}
document.querySelector('#start-button').addEventListener('click',startGame);document.querySelector('#resume-button').addEventListener('click',resumeGame);document.querySelector('#restart-button').addEventListener('click',startGame);
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&state==='playing'&&innerWidth>700&&wasPointerLocked){wasPointerLocked=false;pauseGame();}else if(document.pointerLockElement){wasPointerLocked=true;}});
document.addEventListener('mousemove',e=>{if(state!=='playing'||!document.pointerLockElement)return;yaw-=e.movementX*.0022;pitch=Math.max(-1.35,Math.min(1.35,pitch-e.movementY*.0022));updateCameraRotation();});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.code==='Escape'&&state==='playing')pauseGame();if(e.code==='KeyF'&&state==='playing')toggleLight();if((e.code==='KeyE'||e.code==='Enter')&&state==='playing')interact();});document.addEventListener('keyup',e=>keys[e.code]=false);
window.addEventListener('blur',()=>{for(const code in keys)keys[code]=false;joystick={x:0,y:0};touchRunning=false;resetStick();});
function toggleLight(){if(battery<1)return;lightOn=!lightOn;flashlight.intensity=lightOn?115:0;soundTone(lightOn?620:310,.08,.035,'sine',lightOn?140:-120);}
function interact(){let nearest=null,dist=2.25;for(const c of charms){if(c.collected)continue;const d=camera.position.distanceTo(c.position);if(d<dist){nearest=c;dist=d;}}if(!nearest)return;nearest.collected=true;nearest.group.visible=false;nearest.light.intensity=0;collected++;countEl.textContent=String(collected);soundTone(510,.25,.11,'sine',360);soundTone(760,.38,.055,'sine',-220);noiseBurst(.2,.05,1800);
 if(collected<3){const messages=['It remembers your name.','Do not look behind you.','The gate is hungry.'];showWhisper(messages[collected-1]);objective.textContent=`Find the remaining ${3-collected} warding charm${collected===2?'':'s'}`;}else{objective.textContent='Return to the entrance';showWhisper('Now run.');soundTone(88,.8,.12,'sawtooth',-40);}}
function showWhisper(text){const el=document.querySelector('#whisper');el.textContent=text;el.classList.add('visible');setTimeout(()=>el.classList.remove('visible'),2900);}

const tempForward=new THREE.Vector3(),tempRight=new THREE.Vector3(),tempDir=new THREE.Vector3();
function updateGame(dt){elapsed+=dt;const forward=Number(keys.KeyW||keys.ArrowUp)-Number(keys.KeyS||keys.ArrowDown)-joystick.y;const side=Number(keys.KeyD||keys.ArrowRight)-Number(keys.KeyA||keys.ArrowLeft)+joystick.x;const mag=Math.hypot(forward,side);const moving=mag>.1;const running=!!(keys.ShiftLeft||keys.ShiftRight||touchRunning)&&moving;
 if(moving){const speed=running?4.25:2.35;tempForward.set(-Math.sin(yaw),0,-Math.cos(yaw));tempRight.set(Math.cos(yaw),0,-Math.sin(yaw));camera.position.addScaledVector(tempForward,(forward/mag)*speed*dt);camera.position.addScaledVector(tempRight,(side/mag)*speed*dt);camera.position.x=THREE.MathUtils.clamp(camera.position.x,-3.35,3.35);camera.position.z=THREE.MathUtils.clamp(camera.position.z,-37.3,10.8);camera.position.y=1.64+Math.sin(elapsed*(running?15:9))*(running?.045:.02);stepClock+=dt*(running?1.55:1);if(stepClock>(running?.31:.48)){stepClock=0;stepSound(running);}}
 if(lightOn){battery=Math.max(0,battery-dt*(camera.position.z<-14?.78:.47));if(battery===0){lightOn=false;flashlight.intensity=0;showWhisper('The light has gone out.');soundTone(110,.8,.09,'sawtooth',-70);}}else battery=Math.min(100,battery+dt*.19);
 flashlight.intensity=lightOn?THREE.MathUtils.lerp(flashlight.intensity,115,dt*5):0;
 document.querySelector('#battery-level').style.width=`${battery}%`;document.querySelector('#battery-level').style.background=battery<25?'#a54739':'#c5ab7b';document.querySelector('#battery-percent').textContent=`${Math.ceil(battery)}%`;
 let nearest=null,nearDist=2.25;for(const c of charms){if(c.collected)continue;c.group.rotation.y=Math.sin(elapsed*1.3+c.index)*.12;c.group.position.y=1.55+Math.sin(elapsed*2+c.index)*.055;const d=camera.position.distanceTo(c.position);if(d<nearDist){nearDist=d;nearest=c;}}
 prompt.classList.toggle('visible',!!nearest);if(nearest)promptText.textContent='Collect warding charm';
 // The spirit advances only when it isn't held in the beam; running and light attract it.
 const enemyDist=enemy.position.distanceTo(camera.position);tempDir.copy(camera.position).sub(enemy.position);tempDir.y=0;tempDir.normalize();
 const toward=enemy.position.clone().sub(camera.position).normalize();const look=new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion);const inBeam=lightOn&&toward.dot(look)>.91&&enemyDist<14;
 if(inBeam&&enemyDist<13){enemyDazed=Math.min(2.3,enemyDazed+dt);enemy.position.x+=(-toward.x)*dt*.18;enemy.position.z+=(-toward.z)*dt*.18;}
 else{enemyDazed=Math.max(0,enemyDazed-dt);let speed=.43+(collected*.22)+(running?.6:0);if(enemyDazed>0)speed*=.12;enemy.position.x+=tempDir.x*speed*dt;enemy.position.z+=tempDir.z*speed*dt;}
 enemy.position.x=THREE.MathUtils.clamp(enemy.position.x,-3.4,3.4);enemy.position.z=THREE.MathUtils.clamp(enemy.position.z,-36.5,10.5);enemy.lookAt(camera.position.x,1.4,camera.position.z);enemy.rotation.y+=Math.sin(elapsed*2)*.035;enemyTime+=dt;
 const danger=enemyDist<10;document.querySelector('.danger-vignette').classList.toggle('danger',danger);
 if(danger&&Math.random()<dt*.24)soundTone(42+Math.random()*30,.3,.06,'sine',-20);
 if(enemyDist<1.3){finish(false);return;}
 if(collected===3&&camera.position.z>8.3){finish(true);return;}
 whisperClock-=dt;if(whisperClock<0&&camera.position.z<-9){whisperClock=24+Math.random()*17;const lines=['Behind the paper.','Your mother is calling.','Do not answer.','The bell rang by itself.'];showWhisper(lines[Math.floor(Math.random()*lines.length)]);if(audio){audio.drone.frequency.setTargetAtTime(42+Math.random()*18,audio.ctx.currentTime,2);noiseBurst(.9,.07,260);}}
 if(audio){audio.master.gain.setTargetAtTime(danger?.35:.27,audio.ctx.currentTime,.6);audio.droneGain.gain.setTargetAtTime(danger?.28:.19,audio.ctx.currentTime,1);}
}

// Touch support: virtual thumbstick and two-finger look.
let touchLook=null;renderer.domElement.addEventListener('touchstart',e=>{if(e.target.closest('.touch-controls'))return;if(state!=='playing')return;const t=e.changedTouches[0];touchLook={x:t.clientX,y:t.clientY};},{passive:true});renderer.domElement.addEventListener('touchmove',e=>{if(!touchLook||state!=='playing')return;const t=e.changedTouches[0];yaw-=(t.clientX-touchLook.x)*.004;pitch=Math.max(-1.35,Math.min(1.35,pitch-(t.clientY-touchLook.y)*.004));touchLook={x:t.clientX,y:t.clientY};updateCameraRotation();},{passive:true});renderer.domElement.addEventListener('touchend',()=>touchLook=null,{passive:true});
const pad=document.querySelector('.pad-ring'),stick=document.querySelector('#stick');let padId=null;
pad.addEventListener('pointerdown',e=>{padId=e.pointerId;pad.setPointerCapture(padId);moveStick(e);});pad.addEventListener('pointermove',e=>{if(e.pointerId===padId)moveStick(e);});pad.addEventListener('pointerup',resetStick);pad.addEventListener('pointercancel',resetStick);
function moveStick(e){const r=pad.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy),m=Math.min(34,d),x=d?dx/d*m:0,y=d?dy/d*m:0;stick.style.transform=`translate(${x}px,${y}px)`;joystick={x:x/34,y:y/34};if(state==='title')startGame();if(!audio)initAudio();}
function resetStick(){padId=null;stick.style.transform='';joystick={x:0,y:0};}
document.querySelector('#touch-light').addEventListener('pointerdown',e=>{e.preventDefault();if(state==='playing')toggleLight();});document.querySelector('#touch-run').addEventListener('pointerdown',e=>{e.preventDefault();touchRunning=true;});for(const ev of ['pointerup','pointercancel','pointerleave'])document.querySelector('#touch-run').addEventListener(ev,()=>touchRunning=false);document.querySelector('#touch-use').addEventListener('pointerdown',e=>{e.preventDefault();if(state==='playing')interact();});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));syncTouchControls();});
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-lastTime)/1000,.05);lastTime=now;if(state==='playing')updateGame(dt);else if(state==='title'){elapsed+=dt;camera.position.x=Math.sin(elapsed*.12)*.18;camera.position.y=1.64+Math.sin(elapsed*.26)*.04;yaw=Math.sin(elapsed*.09)*.015;updateCameraRotation();}for(const c of charms)if(!c.collected){c.light.intensity=.36+Math.sin(now*.002+c.index)*.12;c.group.rotation.z=Math.sin(now*.001+c.index)*.025;}renderer.render(scene,camera);}
requestAnimationFrame(animate);
