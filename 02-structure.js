// Structural section. The front and right excavations expose successive station boxes.
const streetY=6,hallY=1.8,platY=-2.7,deepY=-7.65;
slab(0,-8.55,0,40,.8,18,'#b2a591',soil);slab(0,-9.02,0,40,.19,18,'#393e43');
slab(-12.85,-6.20,0,14.3,3.9,18,'#b1a68e',soil);slab(14.9,-6.20,0,10.2,3.9,18,'#b7a48e',soil);
slab(2.1,-7.89,0,15.5,.52,18,'#79838a');slab(2.1,-4.28,0,15.45,.55,18,'#8f9594');
for(let i=0;i<8;i++){let z=-8.65+i*2.49;for(let x of [-5.25,9.48]){B(x,-6.17,z,.28,3.27,.18,'#434e54');B(x,-4.72,z,.63,.17,.55,'#434b51')}B(2.1,-4.64,z,15.4,.18,.28,'#4c585e')}
for(let x of [-5.55,9.75]){B(x,-6.12,0,.19,3.45,18,'#a7aba3',world,tiles)}
for(let iz=0;iz<37;iz++){let z=-8.85+iz*.49;B(2.1,deepY+.075,z,3.8,.14,.22,'#59534b')}
for(let x of [1.22,2.98]){B(x,deepY+.26,0,.105,.24,18,'#9b9da0',world,met);B(x,deepY+.12,0,.25,.08,18,'#626463',world,met)}
for(let z=-8;z<9;z+=3){B(7.8,-4.7,z,1.5,.1,.2,'#a4ccec',world,lit);glow(7.2,deepY+.018,z,4,3.3,'#559adc')}
for(let [x,w] of [[-12.85,14.3],[14.9,10.2]]){for(let k=0;k<w*6;k++){let xx=x+(rand()-.5)*w,yy=-8+rand()*3.25;E(xx,yy,9.012,rand()*.28+.045,rand()*.13+.035,.046,pick(['#6e6858','#7c705d','#444945','#4c4942']))}}
// Main platform with an island edge at z=.85; train stops immediately behind.
slab(0,-3.78,0,40,.46,18,'#9ca09e');slab(0,platY-.44,4.87,40,.88,8.24,'#abafb0');
slab(0,-1.05,-8.65,40,5.25,.7,'#b1c1c4',tiles);B(0,-.63,-8.25,39.9,.40,.05,'#257e81');
for(let x=-19.5;x<20;x+=.65){B(x,-3.46,-.65,.29,.18,3.65,'#5c5146')}
for(let z of [-1.55,.19]){B(0,-3.30,z,40,.20,.10,'#b4b9bd',world,met);B(0,-3.43,z,40,.07,.25,'#676d70')}
B(0,platY+.012,1.07,40,.028,.44,'#eca955');for(let i=0;i<200;i++){B(-19.94+i*.2,platY+.04,1.11,.07,.027,.24,'#bf853c')}
for(let x=-18;x<=18;x+=4.5){B(x,platY-.04,4.96,.027,.08,7.77,'#6a7170')}
for(let x of [-17,-8,2,12,18]){B(x,-.62,5.92,.30,4.16,.34,'#526a73',world,met);B(x,-.69,5.92,.51,.23,.51,'#86959a');B(x,-2.56,5.92,.53,.27,.62,'#617076');B(x,1.26,5.92,.85,.18,.72,'#556b72');B(x,-.47,5.92,.367,.28,.396,'#d4b267')}
for(let x=-17;x<=18;x+=7){B(x,1.27,2.4,4.8,.13,.34,'#323e48');B(x,1.186,2.4,4.58,.05,.205,'#c5f4ff',world,lit);glow(x,platY+.023,2.35,6.3,3.1,'#b1ecff')}
function bench(x,y,z,p=world){for(let i=0;i<4;i++)B(x,y+.42,z-.20+i*.13,2.2,.080,.10,'#94704e',p);B(x,y+.79,z-.32,2.2,.35,.09,'#9a7758',p);for(let j of [-.70,.70]){B(x+j,y+.21,z,.10,.42,.45,'#475259',p,met);B(x+j,y+.63,z-.29,.07,.6,.08,'#475259',p,met)}}
for(let x of [-16,-9,5,14])bench(x,platY,4.63);
function ad(x,y,z,col,n){let tx=tex(192,248,(a,w,h)=>{a.fillStyle=col;a.fillRect(0,0,w,h);a.fillStyle='#e8d9b2';a.beginPath();a.arc(96,92,62,0,TAU);a.fill();a.fillStyle='#273d49';for(let j=0;j<5;j++){a.fillRect(15+j*31,112-j*10,18,75+j*10)}a.fillStyle='#eee0c6';a.font='bold 19px Georgia';a.fillText(n,13,219,170);a.fillRect(14,229,122,2)});B(x,y,z,1.81,2.30,.13,'#363e45',world,met);face(x,y,z+.075,1.66,2.13,new T.MeshBasicMaterial({map:tx}))}
for(let i=0;i<4;i++)ad(-14+i*9,-.9,-8.20,pick(['#994d39','#966838','#477574','#854d5f']),['LATE HOURS','OCEAN AIR','SLOW DAYS','NIGHT FILM'][i]);
for(let x of [-13,2,15]){B(x,.72,2.5,3.5,.61,.175,'#26333b');sign(x,.72,2.595,3.4,.48,'N   Vesper Exchange','#203b42','#d4ede4','NORTHBOUND   •   PLATFORM 01');for(let xx of [-1.3,1.3])Y(x+xx,1.09,2.5,.045,.43,.045,'#35444a')}
for(let d=0;d<3;d++){let z=8.56-d*.21;rod([-19.9,1.19-d*.09,z],[19.9,1.19-d*.09,z],.055+d*.012,['#a2674b','#657179','#49505a'][d]);for(let x=-18;x<20;x+=3)Y(x,1.19-d*.09,z,.17,.09,.17,'#343f42',world,met,0,0,PI/2)}
// Hall slab with real opening for stairs at x -16..-7 on the front side.
function splitFloor(y,gapLo,gapHi,zcut){const thick=.44;slab(0,y-thick/2,(-9+zcut)/2,40,thick,zcut+9,'#b2b5b4');slab((-20+gapLo)/2,y-thick/2,(zcut+9)/2,gapLo+20,thick,9-zcut,'#b2b5b4');slab((20+gapHi)/2,y-thick/2,(zcut+9)/2,20-gapHi,thick,9-zcut,'#b2b5b4')}
splitFloor(hallY,-16,-7,5.92);splitFloor(streetY,7.6,16.8,5.4);slab(0,3.86,-8.58,40,4.05,.82,'#becccd',tiles);
for(let x of [-17,-7.2,2.5,12.3,18.9]){B(x,3.74,3.94,.58,3.87,.62,'#a7adb0',world,tiles);B(x,2.02,3.94,.68,.4,.70,'#506c73');B(x,5.44,3.94,.92,.29,.89,'#747c80');B(x,3.45,3.94,.61,.24,.65,'#27898b')}
for(let x=-17;x<20;x+=7.6){B(x,5.45,1.4,4.5,.14,.38,'#435357');B(x,5.36,1.4,4.3,.05,.21,'#d4f7ff',world,lit);glow(x,hallY+.02,1.4,5.6,3.15,'#91c7d7')}
const gates=[];
for(let i=0;i<5;i++){let x=-1.6+i*.91;B(x,2.30,2.42,.34,.96,1.38,'#788b91',world,met);B(x,2.82,2.42,.38,.11,1.4,'#3d5963');B(x,2.89,2.89,.18,.045,.20,i===4?'#e78a70':'#85ecb1',world,lit);let gg=group(x+.15,2.43,2.15,world,true);gates.push(gg);for(let a of [0,2.09,4.18])rod([0,0,0],[.34,.245*Math.sin(a),.245*Math.cos(a)],.032,'#b6bec0',gg)}
for(let i=0;i<3;i++){let x=9.7+i*1.1;B(x,2.70,-5.7,.86,1.8,.62,'#3d7179');B(x,2.97,-5.36,.53,.52,.06,'#9fe2dc',world,lit);B(x,2.46,-5.34,.50,.11,.08,'#b9c5bb')}
sign(0,4.18,-8.10,8.5,1.02,'VESPER  EXCHANGE','#204a53','#e2f4e9','CONCOURSE   /   NORTH & RIVER LINES');for(let x of [-12,14])ad(x,3.42,-8.07,'#975646','VESPER LATE');
function stairs(x0,x1,lo,hi,z,w,moving){let len=x1-x0,rise=hi-lo,n=Math.ceil(Math.abs(len)/.36);const movingSteps=[];for(let i=0;i<n;i++){let f=(i+.5)/n,c=moving?group(0,0,0,world,true):world;let xx=mix(x0,x1,f),yy=mix(lo,hi,f);if(moving){c.position.set(xx,yy,z);movingSteps.push(c);B(0,-.10,0,Math.abs(len/n)+.012,.19,w,'#677a81',c,met);B(-len/n*.44,.006,0,.055,.016,w,'#d8bb76',c)}else{B(xx,yy-.09,z,Math.abs(len/n)+.012,.18,w,'#abb1ad');B(xx-len/n*.46,yy+.004,z,.055,.011,w,'#d9cfad')}}for(let side of [-1,1]){let zz=z+side*(w*.5+.07);rod([x0,lo-.16,zz],[x1,hi-.16,zz],.14,'#555e61');rod([x0,lo+.78,zz],[x1,hi+.78,zz],moving?.085:.055,moving?'#303a3d':'#7e8e91');for(let i=0;i<=8;i++){let f=i/8;Y(mix(x0,x1,f),mix(lo,hi,f)+.35,zz,.07,.82,.07,'#87969a')}}if(moving)fn.push(t=>{for(let i=0;i<n;i++){let f=mod(i+.5+-t*n*7/64,n)/n;movingSteps[i].position.set(mix(x0,x1,f),mix(lo,hi,f),z)}})}
stairs(7.65,16.76,hallY,streetY,7.04,1.42,true);stairs(7.65,16.76,hallY,streetY,8.52,.79,false);
stairs(-15.98,-7.02,platY,hallY,7.31,2.28,false);
for(let [a,b,z] of [[7.7,16.75,5.55],[-16,-7,5.99]]){let y=a>0?streetY:hallY;for(let x=a;x<b;x+=1.12)Y(x,y+.48,z,.055,.96,.055,'#5c6e73');rod([a,y+.96,z],[b,y+.96,z],.048,'#739095')}
for(let y of [-8.65,-3.94,1.51,5.67]){B(0,y,9.001,39.99,.065,.07,'#938779',world,met);for(let x=-19.5;x<20;x+=.9)Y(x,y,9.04,.055,.047,.055,'#a09888',world,met,PI/2)}

