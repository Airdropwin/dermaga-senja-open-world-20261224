import assert from "node:assert/strict";
import {islandAt,routeDistance} from "../game/src/world.js";
import {taskOrder} from "../game/src/route.js";
assert.equal(islandAt(250,720),0);
assert.equal(islandAt(1500,480),1);
assert.equal(islandAt(1300,1800),-1);
assert.ok(routeDistance({x:650,y:900},{x:1330,y:600})>200);
assert.deepEqual(taskOrder().map(x=>x.name),["Dermaga Pasar","Gerbang Candi","Puncak Kawah","Mercusuar Senja","Kincir Garam"]);
console.log("world geometry, route distance, and task order ok");
