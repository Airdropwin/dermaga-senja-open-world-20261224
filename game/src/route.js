// Route points, direct local travel, bridge legs, and scaled metre estimates.
import {LANDMARKS} from "./config.js";
import {dist,onBridge} from "./world.js";
export function targetFor(i){return LANDMARKS[Math.min(i,4)]}
export function routeFor(p,t){if(!t)return[p];const close=dist(p,t);if(close<220)return[p,t];if(onBridge(p.x,p.y)||onBridge(t.x,t.y))return[p,t];const a={x:650,y:900},b={x:1330,y:600};const candidates=[[p,t],[p,a,b,t],[p,b,t]];let best=candidates[0],cost=Infinity;for(const r of candidates){let d=0;for(let i=1;i<r.length;i++)d+=dist(r[i-1],r[i]);if(d<cost){cost=d;best=r}}return best}
export function routeLength(p,t){const r=routeFor(p,t);let d=0;for(let i=1;i<r.length;i++)d+=dist(r[i-1],r[i]);return Math.round(d*.32)}
export function taskOrder(){return LANDMARKS.map((x,i)=>({index:i,name:x.name}))}
