// Island coast geometry, route geometry, collisions, and deterministic world placement.
import {WORLD,ISLANDS,LANDMARKS} from "./config.js";
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function islandAt(x,y){for(let i=0;i<ISLANDS.length;i++){const q=ISLANDS[i],dx=(x-q.x)/q.rx,dy=(y-q.y)/q.ry,wave=1+.045*Math.sin(Math.atan2(dy,dx)*5+i)*Math.cos(Math.atan2(dy,dx)*3);if(dx*dx+dy*dy<wave*wave)return i}return -1}
export function onBridge(x,y){return x>570&&x<1330&&Math.abs(y-(880-(x-570)*.38))<34}
export function landAt(x,y){return islandAt(x,y)>=0||onBridge(x,y)}
export function clampWorld(p){p.x=Math.max(25,Math.min(WORLD.w-25,p.x));p.y=Math.max(25,Math.min(WORLD.h-25,p.y));return p}
export function routePoints(from,to){return[from,{x:650,y:900},{x:1010,y:750},{x:1330,y:600},to]}
export function routeDistance(from,to){const p=[from,to];return Math.round(dist(p[0],p[1])*.32)}
export function createWorld(random){const decor=[];for(let i=0;i<1050;i++){const q=ISLANDS[random()*ISLANDS.length|0],a=random()*Math.PI*2,r=Math.sqrt(random())*.89,coast=1+.045*Math.sin(a*5+ISLANDS.indexOf(q))*Math.cos(a*3);decor.push({x:q.x+Math.cos(a)*q.rx*r*coast,y:q.y+Math.sin(a)*q.ry*r*coast,type:random()})}const shells=[{x:105,y:880},{x:350,y:1020},{x:1090,y:940},{x:1200,y:340},{x:1460,y:850},{x:1800,y:1070},{x:2420,y:1390},{x:1710,y:1660}].map(p=>({...p,found:false})),viewpoints=[{x:1490,y:280},{x:2250,y:1280},{x:240,y:550}].map(p=>({...p,found:false}));const boats=LANDMARKS.flatMap(l=>[{x:l.x+100,y:l.y+70,kind:"bike"},{x:l.x+50,y:l.y+150,kind:"boat"}]);return{decor,shells,viewpoints,boats}}
