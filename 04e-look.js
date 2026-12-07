// Original procedural light field for the metal BRDF. Off-axis strips read in perpendicular tunnel and train faces.
const envTx=tex(1024,512,(a,w,h)=>{
 let g=a.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0f1821');g.addColorStop(.24,'#293844');g.addColorStop(.44,'#20232a');g.addColorStop(.59,'#333637');g.addColorStop(.73,'#151b23');g.addColorStop(1,'#11151a');a.fillStyle=g;a.fillRect(0,0,w,h);
 a.lineCap='round';
 for(let i=0;i<13;i++){let x=rand()*w,y=125+rand()*183,ww=16+rand()*100;a.shadowBlur=18;a.shadowColor=i%4===0?'#d7ac79':'#abc1cc';a.strokeStyle=i%4===0?'#edcb95':'#d3e6e8';a.lineWidth=1+rand()*2.5;a.beginPath();a.moveTo(x,y);a.lineTo(x+ww,y-3);a.stroke();}
 a.shadowBlur=7;for(let i=0;i<21;i++){let x=rand()*w,y=250+rand()*71;a.fillStyle=pick(['#5e5961','#937659','#55626a','#c4a786']);a.fillRect(x,y,3+rand()*12,2+rand()*16);}
});
envTx.mapping=T.EquirectangularReflectionMapping;
const pm=new T.PMREMGenerator(R);
const envTarget=pm.fromEquirectangular(envTx), env=envTarget.texture;S.environment=env;
std.envMapIntensity=.24;met.envMapIntensity=.79;glass.envMapIntensity=.77;road.envMapIntensity=.72;cement.envMapIntensity=.21;brick.envMapIntensity=.13;
const haloTex=tex(96,96,(c,w,h)=>{let g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.16,'rgba(255,255,255,.45)');g.addColorStop(.43,'rgba(255,255,255,.16)');g.addColorStop(.96,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
const hs=[];
function glare(x,y,z,col,w,h,op,p=null){
 const m=new T.SpriteMaterial({map:haloTex,color:col,transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
 const o=new T.Sprite(m);o.position.set(x,y,z);o.scale.set(w,h,1);S.add(o);if(p){const f=o.position.clone();hs.push([o,p,f,op]);}return o;
}
for(let [x,z,s] of [[-17.8,-3.79,1],[-8.1,3.95,-1],[3.8,-3.79,1],[13.3,3.95,-1],[19,3.95,-1]])glare(x,9.94,z+s*.95,'#f5be79',1.45,.79,.26);
for(let j=0;j<13;j++)glare(-.36+j*.44,8.31,-3.34,'#ffc373',.95,.46,.22);
glare(3.95,11.28,-3.63,'#e68e61',1.36,4.94,.19);
glare(16.50,10.45,-3.72,'#5abcae',1.04,3.37,.21);
for(let y of [5.55,1.27])for(let x of [-17.75,-13.32,-8.89,-4.46,-.03,4.4,8.83,13.26,17.69])glare(x,y-.04,5.48,'#70cafc',2.12,.38,.135);
for(let z of [-.80,.80]){glare(12.918,1.18,z,'#ffde9b',1.04,.60,.28,train);glare(8.59,1.18,z,'#eadcb8',.91,.58,.19,lower);}
const rp=new T.Vector3();
fn.push(()=>{world.updateMatrixWorld(true);for(let [o,p,f,op] of hs){o.position.copy(rp.copy(f).applyMatrix4(p.matrixWorld));o.material.opacity=op*(1-ease(Math.abs(o.position.x),19.89,20.4))*(1-ease(Math.abs(o.position.z),8.99,9.3));}});
const sheen=tex(192,96,(a,w,h)=>{a.clearRect(0,0,w,h);for(let j=0;j<51;j++){let v=rand(),x=rand()*w,y=(.12+.75*v)*h,c=Math.max(0,1-Math.abs(x-w/2)/(w*.49))*Math.pow(Math.sin(v*PI),.70);let g=a.createLinearGradient(0,y,0,y+.6+rand()*13);g.addColorStop(0,'rgba(247,206,158,0)');g.addColorStop(.22,'rgba(243,186,124,'+(c*.16)+')');g.addColorStop(1,'rgba(255,220,176,0)');a.fillStyle=g;a.fillRect(x,y,1+rand()*15,8+rand()*7);}});
const sheenMat=new T.MeshBasicMaterial({map:sheen,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.57,polygonOffset:true,polygonOffsetFactor:-2});
for(let x=-18.7;x<20;x+=1.43){for(let z of [-2.58,-3.19])face(x,6.121+rand()*.001,z,.96+rand()*.58,.74+rand()*.67,sheenMat,world,0,-PI/2);}

