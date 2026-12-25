// Boot, fixed timestep, screens, and integration of the open world systems.
import {STEP,BEST_KEY,LANDMARKS} from "./config.js";
import {createRandom} from "./random.js";
import {createWorld,landAt,clampWorld} from "./world.js";
import {createTasks} from "./tasks.js";
import {createPlayer,stepFoot} from "./player.js";
import {stepVehicle,ride} from "./vehicles.js";
import {createInput} from "./input.js";
import {createNpcs,stepNpcs} from "./npcs.js";
import {createAudio} from "./audio.js";
import {createRenderer,SCREEN_TITLE,SCREEN_PLAY,SCREEN_PAUSED,SCREEN_OVER} from "./render.js";
import {stageShot} from "./shots.js";
const canvas=document.querySelector("#game"),status=document.querySelector("#status"),query=new URLSearchParams(location.search),seed=Number(query.get("seed"))||1;
const world=createWorld(createRandom(seed)),tasks=createTasks(world),state={camera:null,world,tasks,player:createPlayer(),npcs:createNpcs(createRandom(seed+91)),wind:{x:.3,y:.1},time:0},renderer=createRenderer(canvas),input=createInput(canvas),audio=createAudio();let screen=SCREEN_TITLE,best=0,acc=0,last=performance.now();
try{best=Number(localStorage.getItem(BEST_KEY))||0}catch{}
function reset(){world.shells.forEach(x=>x.found=false);world.viewpoints.forEach(x=>x.found=false);tasks.delivered=0;tasks.score=0;tasks.time=360;state.npcs=createNpcs(createRandom(seed+91));tasks.won=false;tasks.lost=false;tasks.toast="Choose a route to Dermaga Pasar.";tasks.toastTime=5;state.player=createPlayer(590,850);screen=SCREEN_PLAY;audio.start()}
function controls(){return{x:(input.down("ArrowRight","KeyD")?1:0)-(input.down("ArrowLeft","KeyA")?1:0),y:(input.down("ArrowDown","KeyS")?1:0)-(input.down("ArrowUp","KeyW")?1:0),sprint:input.down("ShiftLeft","ShiftRight")}}
function actions(){if(input.take("Enter")||input.take("Space")){audio.start();if(screen===SCREEN_TITLE||screen===SCREEN_OVER)reset();else if(screen===SCREEN_PAUSED)screen=SCREEN_PLAY}if(input.take("KeyR"))reset();if(input.take("KeyP")||input.take("Escape"))screen=screen===SCREEN_PLAY?SCREEN_PAUSED:screen===SCREEN_PAUSED?SCREEN_PLAY:screen;if(input.take("KeyH")){tasks.toast="WASD move · E ride · M map · Shift sprint";tasks.toastTime=5}if(input.take("KeyM")||input.take("Tab"))screen=screen==="map"?SCREEN_PLAY:screen==="play"?"map":screen;if(input.take("KeyE")&&screen===SCREEN_PLAY){const p=state.player;if(p.vehicle)ride(p,null);else{const b=world.boats.find(v=>Math.hypot(v.x-p.x,v.y-p.y)<110);if(b)ride(p,b.kind);else{tasks.toast="Move closer to an ojek or perahu.";tasks.toastTime=2.5}}}}
function step(){const p=state.player,i=controls(),old={x:p.x,y:p.y};if(screen===SCREEN_TITLE){state.time+=STEP;return}if(screen!==SCREEN_PLAY)return;state.time+=STEP;state.wind.x=.35+Math.sin(state.time*.19)*.42;state.wind.y=.15+Math.cos(state.time*.13)*.25;if(p.vehicle)stepVehicle(p,i,STEP,state.wind);else stepFoot(p,i,STEP);clampWorld(p);if(!p.vehicle&&!landAt(p.x,p.y)){p.x=old.x;p.y=old.y;if(Math.hypot(p.vx,p.vy)>30){tasks.toast="Deep water · find a dock or boat.";tasks.toastTime=1.3;p.vx*=-.15;p.vy*=-.15}}if(p.vehicle==="bike"&&!landAt(p.x,p.y)){p.x=old.x;p.y=old.y;p.speed=0}if(p.vehicle==="boat"&&landAt(p.x,p.y)){p.x=old.x;p.y=old.y;p.speed*=.6}stepNpcs(state.npcs,STEP);tasks.step(STEP,p);if(tasks.won||tasks.lost){screen=SCREEN_OVER;if(tasks.score>best){best=tasks.score;try{localStorage.setItem(BEST_KEY,String(best))}catch{}}}}
function frame(now){requestAnimationFrame(frame);acc+=Math.min(.25,(now-last)/1000);last=now;actions();if(screen===SCREEN_PLAY||screen===SCREEN_TITLE){while(acc>=STEP){step();acc-=STEP}}else acc=0;renderer.draw(state,screen,best)}
function runShot(name){const sh=stageShot(name);state.player=sh.player;state.camera=sh.camera;tasks.delivered=sh.delivered;tasks.score=sh.delivered*500;tasks.time=315;tasks.toast=sh.screen==="map"?"Bridge route · 2/5 lanterns":"Deliver a lantern to "+tasks.target().name;tasks.toastTime=8;screen=sh.screen;requestAnimationFrame(()=>{renderer.draw(state,screen,best);window.__shotReady=true})}
if(query.has("shot"))runShot(query.get("shot"));else{status.textContent="Dermaga Senja. Press Enter to begin.";requestAnimationFrame(frame)}
