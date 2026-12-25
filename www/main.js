import './style.css';
import * as THREE from 'three';

document.querySelector('#app').innerHTML = `
<header><b>J.A.R.V.I.S <span>/ ULTIMATE</span></b><i>● CORE ONLINE</i></header>
<main><section class="hero"><canvas id="core"></canvas><div class="label"><h1>J A R V I S</h1><small>MULTIMODAL INTELLIGENCE</small><p id="state">CORE STANDBY</p></div></section>
<nav><button id="voice">🎙 VOICE</button><button id="reactor">◉ CORE</button><button id="clear">⌫ CLEAR</button></nav>
<div class="modules"><button data-target="chat">◈ <b>AI CHAT</b><small>Ask your assistant</small></button><button data-target="vision">▧ <b>IMAGE / VISION</b><small>Preview and analyze</small></button><button data-target="video">▷ <b>VIDEO</b><small>Media workspace</small></button><button data-target="graphs">⌁ <b>LIVE GRAPHS</b><small>Visualization</small></button></div>
<section id="chat" class="panel"><h2>CHAT CHANNEL <span>BACKEND READY TO CONNECT</span></h2><div id="log"><p class="jarvis">JARVIS: Welcome. Configure the backend to enable model responses.</p></div><form id="form"><input id="prompt" placeholder="Ask JARVIS or give a task…" autocomplete="off"><button>SEND ↗</button></form></section>
<section id="vision" class="panel"><h2>VISION MODULE</h2><p>Pick an image for local preview. Model-based analysis needs a vision provider.</p><input type="file" accept="image/*" id="image" /><div id="imageout"></div></section>
<section id="video" class="panel"><h2>VIDEO INTELLIGENCE</h2><p>Choose a video to preview. AI video analysis is a future integration.</p><input type="file" accept="video/*" id="videoFile" /><div id="videoout"></div></section>
<section id="graphs" class="panel"><h2>NEURAL SIGNAL <span>ANIMATED DEMO</span></h2><canvas id="graph"></canvas></section>
<footer>JARVIS AI ULTIMATE • STARTER BUILD • HUMAN APPROVAL FOR SENSITIVE ACTIONS</footer></main>`;
const canvas=document.querySelector('#core'), scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(45,1,.1,100);camera.position.z=5;
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),new THREE.MeshBasicMaterial({color:0x55d8ff,wireframe:true,transparent:true,opacity:.72}));scene.add(shell);
const inner=new THREE.Mesh(new THREE.IcosahedronGeometry(.62,3),new THREE.MeshBasicMaterial({color:0x1e82ff,wireframe:true,opacity:.4}));scene.add(inner);
const ring=new THREE.Mesh(new THREE.TorusGeometry(1.35,.018,8,120),new THREE.MeshBasicMaterial({color:0x8beaff}));ring.rotation.x=1.1;scene.add(ring);
const pts=[];for(let i=0;i<420;i++){const r=2+Math.random()*1.4,a=Math.random()*6.28,b=Math.random()*6.28;pts.push(r*Math.sin(a)*Math.cos(b),r*Math.sin(a)*Math.sin(b),r*Math.cos(a));}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));const stars=new THREE.Points(pg,new THREE.PointsMaterial({color:0x43baff,size:.018}));scene.add(stars);
function resize(){let w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}addEventListener('resize',resize);resize();
function animate(t){requestAnimationFrame(animate);shell.rotation.y=t*.0003;shell.rotation.x=t*.0002;inner.rotation.y=-t*.0004;ring.rotation.z=t*.00015;stars.rotation.y=t*.00003;renderer.render(scene,camera)}animate(0);
const log=document.querySelector('#log'), prompt=document.querySelector('#prompt');
function add(role,text){let p=document.createElement('p');p.className=role.toLowerCase();p.textContent=role+': '+text;log.append(p);log.scrollTop=log.scrollHeight}
document.querySelector('#form').onsubmit=async e=>{e.preventDefault();let text=prompt.value.trim();if(!text)return;add('YOU',text);prompt.value='';document.querySelector('#state').textContent='PROCESSING';try{let r=await fetch((localStorage.getItem('jarvisBackend')||'https://jarvis-ai-ultimate.onrender.com')+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:text})});if(!r.ok)throw Error('Backend returned '+r.status);let d=await r.json();add('JARVIS',d.reply||'No reply received');}catch(err){add('JARVIS','Backend unavailable. Start backend at localhost:8000 or configure a hosted endpoint.');}document.querySelector('#state').textContent='CORE STANDBY'};
document.querySelector('#clear').onclick=()=>log.innerHTML='';
document.querySelector('#reactor').onclick=()=>{shell.scale.setScalar(shell.scale.x===1?1.15:1);add('JARVIS','Core visual mode toggled')};
document.querySelectorAll('[data-target]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.target).scrollIntoView({behavior:'smooth'}));
document.querySelector('#voice').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){add('JARVIS','Speech recognition is not supported here.');return}const rec=new SR();rec.lang='en-IN';rec.onresult=e=>{prompt.value=e.results[0][0].transcript;document.querySelector('#form').requestSubmit()};rec.start()};
document.querySelector('#image').onchange=e=>{let f=e.target.files[0];if(f){let im=document.createElement('img');im.src=URL.createObjectURL(f);im.className='preview';document.querySelector('#imageout').replaceChildren(im)}};
document.querySelector('#videoFile').onchange=e=>{let f=e.target.files[0];if(f){let v=document.createElement('video');v.src=URL.createObjectURL(f);v.controls=true;v.playsInline=true;v.className='preview';document.querySelector('#videoout').replaceChildren(v)}};
const gc=document.querySelector('#graph'),ctx=gc.getContext('2d');function graph(){let w=gc.clientWidth,h=150;gc.width=w*devicePixelRatio;gc.height=h*devicePixelRatio;ctx.scale(devicePixelRatio,devicePixelRatio);ctx.strokeStyle='#14344c';for(let y=20;y<h;y+=25){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}ctx.strokeStyle='#55d8ff';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<w;x++){let y=h/2+Math.sin(x*.04+Date.now()*.001)*26+Math.sin(x*.1)*8;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();requestAnimationFrame(graph)}graph();
