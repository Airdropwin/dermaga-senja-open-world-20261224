import {createRandom} from "../game/src/random.js";
import {createWorld} from "../game/src/world.js";
import {createTasks} from "../game/src/tasks.js";
import {createNpcs} from "../game/src/npcs.js";
import {createRenderer,SCREEN_TITLE,SCREEN_PLAY} from "../game/src/render.js";
import {stageShot} from "../game/src/shots.js";
const noop=()=>{};
const ctx=new Proxy({roundRect:noop,measureText:()=>({width:10}),setLineDash:noop,createLinearGradient:()=>({addColorStop:noop})},{get(o,k){return k in o?o[k]:noop},set(o,k,v){o[k]=v;return true}});
const canvas={width:1280,height:800,getContext:()=>ctx,addEventListener:noop,getBoundingClientRect:()=>({left:0,top:0,width:1280,height:800})};
globalThis.window=globalThis;globalThis.devicePixelRatio=1;globalThis.innerWidth=1280;globalThis.innerHeight=800;globalThis.addEventListener=noop;globalThis.performance={now:()=>1234};
const renderer=createRenderer(canvas),seeded=createRandom(1),world=createWorld(seeded),tasks=createTasks(world);
const state={camera:null,world,tasks,npcs:createNpcs(createRandom(2)),wind:{x:.4,y:.1},time:2};
const cover=stageShot("cover");renderer.draw({...state,player:cover.player,camera:cover.camera},SCREEN_TITLE,0);
for(const name of ["cover","ride","sail","map"]){const shot=stageShot(name);tasks.delivered=shot.delivered;tasks.score=shot.delivered*500;tasks.time=315;tasks.toast="Shot route staged";tasks.toastTime=4;renderer.draw({...state,player:shot.player,camera:shot.camera},shot.screen,0);console.log(`${name}: rendered ${shot.screen}`)}
console.log("title: rendered");
