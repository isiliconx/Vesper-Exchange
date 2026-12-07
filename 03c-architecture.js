// Concourse fit-out, service fittings, illuminated station thresholds and a layered excavation.
const fixture=new T.MeshStandardMaterial({roughness:.38,metalness:.26});
const iron='#3b515c',warmWhite='#ffe1a1',ice='#c8f2ff';
function flatSign(x,y,z,w,h,n,bg='#222e31',fg='#ddded4',p=world,ry=0){B(x,y,z,w+.11,h+.10,.082,'#353e40',p,met,0,ry);sign(x+.050*Math.sin(ry),y,z+.051*Math.cos(ry),w,h,n,bg,fg,'',p,ry)}
function verticalSign(x,y,z,w,h,name,tint){
 const tx=tex(124,512,(a,W,H)=>{a.fillStyle='#453733';a.fillRect(0,0,W,H);a.strokeStyle='#8c4e32';a.lineWidth=7;a.strokeRect(7,7,W-14,H-14);a.shadowColor=tint;a.shadowBlur=13;a.strokeStyle=tint;a.lineWidth=3.4;a.strokeRect(13,13,W-26,H-26);a.fillStyle=tint;a.font='bold 69px Georgia';a.textAlign='center';a.textBaseline='middle';const line=(H-44)/name.length;for(let i=0;i<name.length;i++)a.fillText(name[i],W/2,22+(i+.5)*line);});
 const m=new T.MeshBasicMaterial({map:tx,toneMapped:false});B(x,y,z,w+.08,h+.12,.15,'#664437',world,met);face(x,y,z+.081,w,h,m);face(x,y,z-.081,w,h,m,world,PI);for(let yy of [y-.35*h,y+.39*h])rod([x,yy,z-.04],[x,yy,-4.65],.047,'#645a50');
}
verticalSign(3.95,11.28,-3.69,.88,4.57,'ASTER','#ffc37d');verticalSign(16.50,10.45,-3.76,.72,3.23,'VINYL','#7fe4d1');
{
let z=-3.94,x=2.52;B(x,8.49,z,5.68,.32,1.46,'#765648',world,met);B(x,8.67,z-.10,5.78,.059,1.34,'#a48158');
flatSign(x,8.51,z+.74,5.59,.22,'LATE TEA  •  ROOMS  •  1974','#4b3631','#e4c48c');for(let i=0;i<22;i++){let xx=x-2.73+i*.26;E(xx,8.31,z+.67,.064,.064,.064,'#ffdb9a',world,lit);}glow(x,6.28,z+.22,5.9,4.1,'#eab06e');light(x,8.04,z+.38,'#ffad65',5,4);
}
// Local storefront furniture, curb drain channels, bollards and the subway entrance canopy.
for(let [x,z] of [[-13.95,-3.98],[-12.7,-4.02],[10.95,-4.06]]){
 Y(x,6.49,z,.058,.50,.058,'#5b5344');Y(x,6.73,z,.45,.055,.45,'#9a7d59',world,woodWarm);
 for(let dx of [-.36,.36]){Y(x+dx,6.39,z,.29,.046,.29,'#68594b',world,woodWarm);for(let d of [-1,1])Y(x+dx+d*.1,6.30,z,.036,.19,.036,'#534d44');}
}
for(let z of [-3.47,3.43])for(let i=0;i<8;i++){let x=-19+i*5.4;B(x,6.137,z,.60,.023,.26,'#33393a',world,met);for(let j=0;j<7;j++)B(x-.251+j*.078,6.152,z,.025,.015,.20,'#717b77',world,met)}
for(let i=0;i<6;i++){let xx=-4.0+i*.44,YH=6.49;for(let zz of [-3.83,3.89]){Y(xx,YH,zz,.11,.54,.11,'#4d5e60',world,met);Y(xx,YH+.24,zz,.125,.055,.125,'#b5a17a',world,met)}}
let enX=16.78;
for(let zz of [5.89,8.74])for(let xx of [16.74,18.46]){Y(xx,7.55,zz,.105,2.55,.105,'#45645e',world,met);Y(xx,6.38,zz,.18,.32,.18,'#626f66',world,met)}
for(let zz of [5.91,6.87,7.79,8.70])rod([16.58,8.83,zz],[18.62,8.83,zz],.047,'#607469');
for(let j=0;j<3;j++)B(17.57,8.89,6.38+j*.92,2.03,.055,.83,'#748e86',world,windowGlass);
flatSign(17.56,8.48,8.78,2.04,.41,'N    Subway','#213c34','#e9e8c4');
for(let x of [16.91,18.23]){B(x,8.74,7.18,.14,.056,1.69,'#c7eaca',world,lit);glow(x,6.245,7.17,2.35,2.6,'#9bdca9');}
for(let [y,z] of [[5.67,9.010],[1.48,9.010],[-2.76,9.010],[-4.05,9.010]]){for(let x=-19.7;x<20;x+=.44){if((y===5.67&&x>7.5&&x<17.0)||(y===1.48&&x>-16.0&&x<-7.0))continue;B(x,y,z,.365,.084,.040,pick(['#7e7063','#62594d','#817a71','#514d48']),world,cement);}}
for(let y of [5.51,1.26,-4.12])for(let x=-19.40;x<19.8;x+=3.7){B(x,y,8.98,.38,.153,.056,'#47575b',world,met);for(let dx of [-.13,.13])Y(x+dx,y,9.02,.063,.028,.063,'#7c8080',world,met,PI/2);}
for(let signZ of [8.61,-8.61])for(let i=0;i<3;i++){let y=-5.45-i*.42;for(let [a,b] of [[-19.85,-5.75],[10.02,19.86]]){rod([a,y,signZ],[b,y,signZ],.052+ i*.015,['#6d7a69','#936b4e','#6c746f'][i]);for(let x=a+.62;x<b;x+=2.3){Y(x,y,signZ,.18+i*.035,.10,.18+i*.035,'#4d5856',world,met,0,0,PI/2);B(x,y-.06,signZ+.051,.087,.24,.062,'#626963',world,met);}}}
// Glazing and stainless structural panels in the two connecting escalators.
const railGlass=new T.MeshStandardMaterial({transparent:true,opacity:.13,roughness:.21,metalness:.13,depthWrite:false});
for(let [x0,x1,y0,y1,z,w] of [[7.65,16.76,hallY,streetY,7.04,1.42],[-15.98,-7.02,platY,hallY,7.31,2.28]]){let ar=Math.atan2(y1-y0,x1-x0),l=Math.hypot(y1-y0,x1-x0),xx=(x0+x1)/2,yy=(y0+y1)/2;
 for(let s of [-1,1]){let zz=z+s*(w/2+.038);B(xx,yy-.25,zz,l,.27,.13,'#637477',world,met,0,0,ar);B(xx,yy-.67,zz,l,.38,.109,'#596974',world,met,0,0,ar);
 B(xx,yy+.401,zz,l,.605,.035,'#7899a5',world,railGlass,0,0,ar);
 for(let i=0;i<9;i++){let u=(i+.5)/9;Y(mix(x0,x1,u),mix(y0,y1,u)+.36,zz,.047,.72,.047,'#6c7f86',world,met);}
 rod([x0,y0+.745,zz],[x1,y1+.745,zz],.033,'#aec4c5');}
 for(let [x,y] of [[x0,y0],[x1,y1]]){for(let s of [-1,1])E(x,y+.212,z+s*(w*.50+.063),.28,.64,.16,'#677e85',world,met);}
}
// Ceiling beams, edge light coves and practical pools: follow the rail, not the camera.
for(let [y,front,yFloor] of [[5.65,5.25,hallY],[1.37,5.48,platY]]){
 for(let i=0;i<9;i++){let x=-17.75+i*4.43;B(x,y,1.0,4.12,.15,.17,iron,world,met);B(x,y-.088,1.0,3.88,.04,.107,ice,world,lit);
 B(x,y,front,4.12,.14,.16,iron,world,met);B(x,y-.09,front,3.87,.039,.103,'#b2dce6',world,lit);glow(x,yFloor+.015,front,4.55,2.5,'#61899e');}
 for(let x of [-18.88,-9.3,.9,10.88,18.78]){B(x,y+.04,.9,.21,.26,15.4,'#47606b',world,met);B(x,y+.052,8.22,.33,.34,.41,'#6b868e',world,met);}
}
for(let [x,z,w] of [[11.70,3.52,3.53],[-10.64,-.12,3.45]]){
 let y=hallY,g=group(x,y,z);let color=x>0?'#927057':'#587072';B(0,1.27,-.52,w,2.54,.155,color,g);B(0,.52,.46,w,1.04,.26,color,g);B(0,1.03,.43,w+.065,.10,.34,'#af9577',g,met);
 for(let j=0;j<28;j++)B(-w*.47+j*w*.034,.48,.618,.041,.8,.027,x>0?'#a07455':'#547279',g);
 B(0,2.27,.45,w+.18,.44,.21,color,g);flatSign(0,2.28,.56,w-.10,.26,x>0?'NIGHT COUNTER   ·   Coffee':'Ticket office   ·   Rail fares','#333439','#e9cdaa',g);
 for(let d of [-1,1]){B(d*w*.473,1.54,.43,.105,1.06,.13,'#6c6f64',g,met);B(d*(w/2-.05),1.42,-.02,.12,2.35,1.16,color,g);}
 B(0,2.01,.23,w*.93,.05,.24,'#ead4a7',g,lit);glow(x,y+.021,z+.71,w*1.6,2.39,'#ceac72');
 for(let yy of [1.26,1.53,1.80]){B(0,yy,-.30,w*.89,.060,.39,'#9c8b6d',g,woodWarm);for(let j=0;j<14;j++){let h=.10+rand()*.16;B(-w*.41+j*w*.064,yy+.027+h/2,-.19,.108+rand()*.04,h,.091,pick(['#a2875f','#8b6355','#ceb37f','#7c8874']),g,roomLight);}}
 B(.74,1.15,.29,.25,.20,.17,'#3c4542',g,fixture);B(.74,1.22,.385,.17,.09,.034,'#c5d8b0',g,lit);
}
for(let x of [-14.6,.2,10.42]) flatSign(x,4.32,4.95,2.60,.31,'EXIT  /  Street  ↑','#203337','#dfe9d6');
for(let x of [-12.9,3.6,13.3])flatSign(x,-.06,5.28,2.35,.27,'N   North Line  →','#1c282b','#dce7df');
for(let x of [-16.45,8.57])flatSign(x,-.97,4.39,.81,.32,'HELP','#3e574e','#cae3cf');
for(let i=0;i<28;i++){let x=-18.5+i*1.35;B(x,platY+.021,8.18,.27,.028,.034,'#5b7378',world,met);}
for(let j=0;j<15;j++)B(-16.73+(j%5)*.19,hallY+.014,7.03+Math.floor(j/5)*.18,.18,.025,.017,'#beab73');

