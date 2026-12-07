// Bedrock abutments, bored portals and cast-iron utility cores retain the exposed pits.
for(let s of [-1,1]){
let x=s*19.22;slab(x,-.91,-5.86,1.54,5.27,5.92,'#a5a18d',soil);
slab(x,3.78,-5.86,1.54,3.64,5.92,'#b2a88d',soil);
for(let z of [-2.78,1.38])B(x,-2.06,z,1.62,2.95,.30,'#53616a',world,cement);
for(let i=0;i<14;i++){
let a=PI*i/14,b=PI*(i+1)/14,yy=.62*Math.sin((a+b)/2)-.58,zz=-.7+2.08*Math.cos((a+b)/2);let prev=[x,-.58+.62*Math.sin(a),-.70+2.08*Math.cos(a)],next=[x,-.58+.62*Math.sin(b),-.70+2.08*Math.cos(b)];for(let dx of [-.68,.68])rod([x+dx,prev[1],prev[2]],[x+dx,next[1],next[2]],.12,'#637076');B(x,yy,zz,1.4,.13,.25,'#596670',world,met)}
for(let [z,y,r,col] of [[-4.75,4.13,.27,'#996547'],[-6.08,3.93,.19,'#7b7065'],[-4.45,-1.20,.24,'#5b6860']]){
Y(s*19.82,y,z,r*2,.36,r*2,col,world,met,0,0,PI/2);Y(s*20.008,y,z,r*2.24,.026,r*2.24,'#9c8b70',world,met,0,0,PI/2);Y(s*20.026,y,z,r*1.61,.021,r*1.61,'#273239',world,std,0,0,PI/2)}
}
let headLamp=new T.PointLight(0xffdda4,12,8,1.8);S.add(headLamp);let crossLamp=new T.PointLight(0xecdfbb,7,5,1.8);S.add(crossLamp);fn.push(t=>{headLamp.position.set(Math.min(21,train.position.x+13.35),-1.98,-.70);headLamp.intensity=12*(1-ease(Math.abs(train.position.x+13.35),20,26));crossLamp.position.set(2.1,-6.10,Math.min(9.8,lower.position.z+8.78));crossLamp.intensity=7*(1-ease(Math.abs(lower.position.z+8.78),9,15))});

