// Foot movement, sprint stamina, and courier motion state.
export function createPlayer(x=620,y=860){return{x,y,vx:0,vy:0,angle:0,vehicle:null,speed:0,stamina:1,bob:0}}
export function stepFoot(p,i,dt){const m=Math.hypot(i.x,i.y)||1,sprint=i.sprint&&p.stamina>0,s=sprint?205:118;p.stamina=Math.max(0,Math.min(1,p.stamina+(sprint?-.27:.15)*dt));p.vx+=(i.x/m*s-p.vx)*Math.min(1,dt*7);p.vy+=(i.y/m*s-p.vy)*Math.min(1,dt*7);p.x+=p.vx*dt;p.y+=p.vy*dt;if(Math.abs(p.vx)+Math.abs(p.vy)>5)p.angle=Math.atan2(p.vy,p.vx);p.bob+=dt*(sprint?13:8)*Math.min(1,Math.hypot(p.vx,p.vy)/50)}
