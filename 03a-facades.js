// Architecture pass: window voids are open geometry. Storefronts contain visible shop interiors.
const facades=[
 [-15.0,8.9,8.6,'#ba8e78','LATE EDITION','#d7bc8f','BOOKS  &  PERIODICALS',3,'tenement'],
 [-6.15,8.0,5.45,'#acaca2','FLORA  Nº 8','#bdd7ac','FLOWERS  /  NIGHT MARKET',2,'flatiron'],
 [2.60,8.7,9.0,'#a8987d','ASTER HOUSE','#e5c48b','TEA ROOM  •  SINCE 1974',3,'hotel'],
 [12.7,10.1,6.64,'#ae8b76','NOCTURNE','#a3d3cf','RECORDS  &  TAPES',2,'records']
];
const darkRoom=new T.MeshStandardMaterial({roughness:.88,envMapIntensity:.26});
const roomLight=new T.MeshBasicMaterial({toneMapped:true});
const windowGlass=new T.MeshPhysicalMaterial({color:'#c7dbdf',metalness:.11,roughness:.16,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,envMapIntensity:.6});
const woodWarm=new T.MeshStandardMaterial({roughness:.77,envMapIntensity:.2});
function pane(xx,y,z,w,h,p){B(xx,y,z,w,h,.012,'#becbd2',p,windowGlass)}
function multiSign(x,y,z,w,h,name,sub,bg,fg,p){
 let tx=tex(768,176,(a,W,H)=>{a.fillStyle=bg;a.fillRect(0,0,W,H);a.strokeStyle='#b89966';a.lineWidth=2;a.strokeRect(9,8,750,160);a.strokeStyle='#897250';a.strokeRect(15,14,738,148);a.textAlign='center';a.textBaseline='middle';a.fillStyle=fg;a.font='bold '+(name==='NOCTURNE'?78:70)+'px Georgia';a.fillText(name,W/2,66,694);a.font='21px Georgia';a.fillText(sub,W/2,127,672);a.beginPath();a.moveTo(100,126);a.lineTo(200,126);a.moveTo(568,126);a.lineTo(668,126);a.stroke()});
 B(x,y,z-.026,w+.10,h+.08,.115,'#635749',p,met);
 face(x,y,z+.04,w,h,new T.MeshBasicMaterial({map:tx,toneMapped:false}),p);
}
function foliage(x,y,z,w,c,p=world){for(let j=0;j<10;j++){let a=rand()*TAU,r=rand()*w;E(x+r*Math.cos(a),y+rand()*w*.79,z+r*Math.sin(a),w*.44,w*.23,w*.39,c,p,std,0,a,.4*Math.sin(a));}}
function sash(x,y,z,w,h,s,idx,g,style){
 const win=s*(z),end=win-s*.49,lightOn=rand()>(s<0?.66:.39),trim=style==='hotel'?'#b1a18a':style==='flatiron'?'#aaa699':'#8d7563';
 const wall=lightOn?pick(['#99754d','#a27c57','#ad886c','#60747a']):pick(['#28333a','#333736','#3b3d39']);
 const tint=lightOn?pick(['#e8b677','#d8ab70','#c4966b','#ecd19b','#b0bba7']):'#586977';
 const wallmat=lightOn?roomLight:darkRoom, lx=x+(rand()-.5)*w*.37;
 B(x,y,end,w+.065,h+.09,.055,wall,g,wallmat);
 B(x,y-h*.46,win-s*.27,w+.06,.067,.50,lightOn?'#77583e':'#454846',g,wallmat);
 B(x,y+h*.456,win-s*.26,w+.06,.069,.51,lightOn?'#856c51':'#3a4445',g,wallmat);
 for(let a of [-1,1]){B(x+a*(w*.5+.025),y,win-s*.22,.087,h+.11,.60,trim,g);
 B(x+a*w*.47,y,win+s*.007,.035,h,.047,'#615b46',g,met);}
 let f=rand();
 if(f<.59){let side=f<.29?-1:1,wc=.17+rand()*.17;for(let i=0;i<6;i++){
 let xx=x+side*(w*.43-i*w*wc*.15);E(xx,y+.02,win-s*(.13+Math.sin(i*1.8)*.018),w*.075,h*.87,.063,lightOn?pick(['#b6a085','#cbad86','#a28570']):'#626766',g,wallmat,0,0,.05*side);}}
 else if(f<.82){let r=.2+rand()*.36; for(let j=0;j<Math.floor(r*h/.058);j++)B(x,y+h*.39-j*.058,win-s*.11,w*.89,.022,.067,'#a09373',g,wallmat,0,0,.008);}
 if(lightOn){
 B(lx,y-h*.29,end+s*.12,w*.55,.10,.16,'#775a3e',g,wallmat);
 Y(lx+.11,y-h*.31,end+s*.19,.055,h*.28,.055,'#805b40',g,roomLight);
 shape(coneG,lx+.11,y-h*.14,end+s*.19,w*.32,.24,w*.29,tint,g,roomLight);
 B(x-w*.32,y+h*.1,end+s*.035,w*.23,h*.31,.028,'#715b4e',g,wallmat);
 if(idx%5===0){B(x+w*.23,y-h*.20,end+s*.13,w*.26,.26,.19,'#696d53',g,wallmat);E(x+w*.23,y-h*.01,end+s*.1,.16,.20,.14,'#b98f71',g,wallmat)}
 }
 pane(x,y,win+s*.024,w*.96,h*.97,g);
 B(x,y,win+s*.048,.045,h,.053,'#5d5547',g,met);
 B(x,y+.18*h,win+s*.053,w,.04,.063,'#716658',g,met);
 B(x,y-h*.535,win+s*.106,w+.24,.101,.37,trim,g);
 B(x,y+h*.522,win+s*.063,w+.29,.129,.24,trim,g);
 if(style==='hotel'||style==='records')for(let a of [-1,1]){B(x+a*(w*.5+.094),y,win+s*.067,.118,h,.118,trim,g); B(x+a*(w*.5+.092),y-h*.35,win+s*.103,.165,.09,.146,trim,g)}
 if(style==='hotel'){B(x,y+h*.607,win+s*.07,w*.61,.11,.15,'#ad997b',g);B(x,y+h*.658,win+s*.055,w*.34,.06,.13,'#ad997b',g);}
}
for(let k=0;k<facades.length;k++){
 let [cx,w,h,tint,name,accent,sub,rows,type]=facades[k],front=-4.62,back=-8.70,depth=front-back,g=group(cx,6.23,(front+back)/2),f=depth/2,fr=k===1?.08:.0;
 let uY=2.66,storeD=1.31,stone=type==='hotel'?'#b2a493':'#9a8473',storeTrim=pick(['#374a46','#4b4239','#37534f','#454d52']);
 B(0,1.29,-f+.28,w,2.58,.55,tint,g,brick);
 B(0,1.30,0,w,2.60,depth-storeD*2,tint,g,brick);
 B(0,.065,f-storeD*.46,w,.13,storeD,'#5e564c',g,woodWarm);
 B(0,2.18,f-storeD*.50,w,.135,storeD,'#6c5a46',g,woodWarm);
 B(0,2.59,0,w+.12,.20,depth+.24,stone,g);
 let cols=k===3?6:k===1?4:5,cell=(w-.38)/cols;
 for(let j=0;j<cols;j++){
 let x=(j+.5-cols/2)*cell,pier=cell*.077,isDoor=j===Math.floor(cols/2),ww=cell-.15,zzz=f-.42;
 B(x-cell/2+.04,1.13,f-.19,.14,2.11,.41,storeTrim,g,met);
 B(x,1.06,f-storeD*.91,ww,1.97,.062,isDoor?'#695944':['#8c6a49','#ac8d60','#ac8050','#777d70'][k],g,roomLight);
 B(x,.15,f-.58,ww,.08,1.12,'#a48e66',g,roomLight);
 B(x,2.09,f-.58,ww,.052,1.12,'#a6865d',g,roomLight);
 let beamCol=k===1?'#e4d6a1':k===3?'#e4c58b':'#f3d8a0';
 Y(x,1.91,f-.62,.29,.056,.29,beamCol,g,roomLight);
 rod([x,2.04,f-.62],[x,1.91,f-.62],.019,'#766853',g);
 if(isDoor){B(x+.02,1.12,f+.017,ww-.27,1.96,.069,'#54645b',g);B(x+.02,1.33,f-.01,ww-.42,1.31,.043,'#818e7b',g,windowGlass);B(x+.25,.99,f+.079,.034,.26,.032,'#a89b79',g,met);B(x,.06,f+.087,ww-.17,.08,.34,'#9b967e',g);}
 else{
 let shelfY=k===2?.52:.33;
 for(let yy of [shelfY,.86,1.30].slice(0,k===2?1:3)){
 B(x,yy,f-.60,ww*.91,.051,.45,'#69543a',g,roomLight);
 if(k===0||k===3)for(let n=0;n<12;n++){let xx=x-ww*.40+n*ww*.073,ht=.08+rand()*.15,col=pick(['#be9163','#675c4a','#8f493b','#baae81','#648077','#6d7183']);B(xx,yy+.043+ht/2,zzz,.045+rand()*.038,ht,.12,col,g,roomLight,0,0,.12*(rand()-.5));}
 if(k===1)for(let n=0;n<4;n++){let xx=x-ww*.33+n*ww*.22;Y(xx,yy+.088,zzz,.14,.14,.14,'#a87852',g,roomLight);foliage(xx,yy+.20,zzz,.12,pick(['#8c995c','#9d9471','#8d8260','#ae8173']),g);}
 if(k===2){Y(x,.49,f-.62,ww*.53,.053,.37,'#a78663',g,roomLight);Y(x,.32,f-.62,.074,.34,.074,'#7d6a54',g,roomLight);Y(x-.19,.56,f-.62,.115,.08,.115,'#e7d7ad',g,roomLight);E(x+.41,1.04,f-.77,.14,.21,.14,'#bf9975',g,roomLight);E(x+.41,.79,f-.77,.35,.36,.20,'#8d6756',g,roomLight);}
 }
 pane(x,1.18,f+.014,ww-.04,1.74,g);
 B(x,1.19,f+.062,.039,1.80,.047,storeTrim,g,met);
 B(x,1.54,f+.061,ww,.051,.064,storeTrim,g,met);
 B(x,.29,f+.081,ww,.073,.19,storeTrim,g,met);
 }
 }
 multiSign(0,2.31,f+.076,w-.27,.40,name,sub,'#263235',accent,g);
 const rowH=(h-uY)/rows;
 B(-w*.5+.12,(h+uY)/2,0,.24,h-uY,depth,tint,g,brick);
 B(w*.5-.12,(h+uY)/2,0,.24,h-uY,depth,tint,g,brick);B(0,(h+uY)/2,0,w-.46,h-uY,depth-.99,tint,g,brick);
 for(let i=0;i<rows;i++){
 let y=uY+rowH*(i+.53),cell=(w-.39)/cols,ww=cell*(type==='flatiron'?.69:.55),hh=rowH*.61;
 for(let s of [-1,1]){
 let zz=s*(f-.12);B(0,y-hh*.60,zz,w,Math.max(.15,rowH*.29),.28,tint,g,brick);
 B(0,y+hh*.58,zz,w,Math.max(.14,rowH*.23),.28,tint,g,brick);
 for(let n=0;n<=cols;n++){let xx=(n-cols/2)*cell;B(xx,y,zz,cell-ww,hh+.085,.28,tint,g,brick);}
 for(let n=0;n<cols;n++)sash((n+.5-cols/2)*cell,y,f,ww,hh,s,n+i*cols,g,type);
 if(type==='hotel'||type==='flatiron'){B(0,y-hh*.69,s*(f+.045),w+.04,.095,.32,stone,g);B(0,y-hh*.77,s*(f+.044),w+.03,.067,.19,stone,g);}
 }
 }
 for(let s of [-1,1]){
 for(let i=0;i<4;i++){B(0,h-.105+i*.088,s*(f+.015*i),w+.18+i*.089,.092,.24+.055*i,stone,g);}
 for(let i=0;i<14;i++)B(-w*.473+i*(w*.94/13),h-.289,s*(f+.057),.182,.183,.25,stone,g);
 }
 B(0,h+.00,0,w-.14,.14,depth-.13,'#4a5051',g,cement);B(0,h+.23,-f+.08,w+.07,.43,.21,tint,g,brick);
 for(let ss of [-1,1])B(ss*(w/2-.11),h+.23,0,.24,.44,depth,tint,g,brick);
 if(k===0||k===2){let ex=w*.31;for(let j=0;j<rows;j++){let yy=2.83+j*rowH,zz=f+.48;
 for(let n=0;n<7;n++)B(ex+(.24*n-.72),yy,zz,.052,.055,.78,'#464540',g,met);
 for(let n=0;n<8;n++){B(ex+(.2*n-.70),yy+.29,zz+.38,.028,.59,.039,'#524f44',g,met);}
 B(ex,yy+.59,zz+.38,1.55,.044,.045,'#6d6559',g,met);B(ex,yy+.17,zz+.39,1.54,.042,.047,'#494a43',g,met);
 if(j<rows-1){let q=j%2?-1:1;for(let side of [-1,1])rod([ex-.66*q,yy+.18,zz+side*.17],[ex+.65*q,yy+rowH-.04,zz+side*.17],.029,'#4d4d45',g);for(let n=0;n<9;n++){let ff=n/9;B(ex+q*mix(-.64,.64,ff),yy+.16+rowH*ff,zz,.25,.046,.33,'#53524a',g,met);}}
 }}
 if(k===2){for(let a of [-1,1])for(let b of [-1,1]){rod([-.72+a*.90,h,.00+b*.78],[-.72+a*.70,h+1.58,.00+b*.53],.071,'#687174',g);
 rod([-.72+a*.90,h+.20,.00+b*.78],[-.72-a*.70,h+1.56,.00+b*.53],.033,'#606b6b',g);}
 Y(-.72,h+2.26,0,2.16,1.69,2.16,'#846b55',g,woodWarm);
 for(let r of [-.77,-.48,.02,.53,.78])Y(-.72,h+2.26+r,0,2.19,.068,2.19,'#414a4b',g,met);
 for(let a=0;a<TAU;a+=TAU/24)Y(-.72+1.075*Math.cos(a),h+2.27,1.075*Math.sin(a),.034,1.62,.032,'#685545',g);
 shape(coneG,-.72,h+3.28,0,2.48,.58,2.48,'#626767',g,met);}
 let hv=[[-w*.22,-.82],[w*.31,.12]];for(let [x,z] of hv){B(x,h+.27,z,1.31,.44,1.49,'#626968',g,met);for(let i=0;i<5;i++)B(x-.54+.25*i,h+.502,z,.087,.023,1.22,'#323f44',g);}
 if(k===0){Y(w*.28,h+.76,-1,.15,1.36,.15,'#666665',g,met);for(let i=0;i<3;i++)rod([w*.28-.36+i*.08,h+1.12+i*.12,-1],[w*.28+.35-i*.08,h+1.12+i*.12,-1],.018,'#88837a',g);}
 if(k===1){B(w*.04,h+.70,-.65,2.37,1.23,1.63,'#7f8b81',g,brick);B(w*.04,h+1.36,-.65,2.59,.14,1.83,'#7e8b81',g,met);B(w*.04,h+.49,.19,.58,.79,.10,'#58605c',g,met);}
 if(k===3){B(w*.19,h+.51,-1.12,3.05,.86,1.44,'#77665c',g,brick);B(w*.19,h+.99,-1.12,3.27,.145,1.54,'#888075',g);Y(w*.33,h+1.52,-1.41,.58,1.04,.58,'#917969',g,brick);}
 for(let j=0;j<4;j++)glow(cx+(j-1.5)*w/4,6.246,-4.10,w*.37,1.96,k===3?'#b28d60':'#e69d55');
}
// A small cafe blade, dimensional neon and lamps mounted on the storefronts.
for(let [x,co] of [[-18.1,'#f0bd75'],[-5.1,'#ddca9c'],[3.65,'#e5b278'],[16.5,'#95d1c7']]){
 rod([x,8.82,-4.61],[x,8.82,-3.96],.034,'#596062');
 B(x,8.65,-3.98,.08,.24,.21,'#43484a',world,met);
 E(x,8.64,-3.98,.045,.168,.146,co,world,lit);}
for(let j=0;j<5;j++){let y=6.54+j*.17;Y(-18.1,y,-4.39,.113,.128,.113,'#8f6c52');foliage(-18.1,y+.085,-4.38,.10,'#637957');}

