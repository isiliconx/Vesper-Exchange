// The amber messenger bag identifies one commuter along a continuous, periodic route.
const hero=person(301,{coat:'#883731',pack:'#cf9d52',hair:'#433b35'}), heroMark=document.getElementById('marker');
let trip={x:0,y:0,z:0,yaw:0,phase:'Crossing Vesper Street',vis:1,stage:'street'};
const journey=[
 [32.38,-3.76,6.27,-4.60,'Leaving the flower shop','street'],
 [34.0,-3.36,6.25,-4.29,'Crossing Vesper Street','street'],
 [34.38,-3.36,6.16,-3.54,'Crossing Vesper Street','street'],
 [39.58,-3.36,6.16,3.51,'Crossing Vesper Street','street'],
 [40.03,-3.36,6.24,4.61,'Crossing Vesper Street','street'],
 [43.0,1.66,6.245,4.97,'Walking to the station','street'],
 [48.5,12.96,6.24,4.97,'Walking to the station','street'],
 [50.55,17.64,6.18,5.06,'Station entrance','street'],
 [52.28,17.48,6.19,7.06,'Station entrance','street'],
 [53.18,16.83,6.15,7.08,'Taking the down escalator','hall'],
 [62.322857,7.66,1.81,7.08,'Taking the down escalator','hall'],
 [63.50,6.9,1.81,6.68,'Ticket concourse','hall'],
 [65.80,5.86,1.81,1.66,'Ticket concourse','hall'],
 [68.39,1.56,1.81,1.55,'At the fare gate','hall'],
 [69.50,1.56,1.81,3.26,'Through the fare gate','hall'],
 [72.55,-3.43,1.81,4.58,'Toward the North Line','hall'],
 [74.42,-6.94,1.81,5.31,'Toward the North Line','hall'],
 [75.51,-6.93,1.80,7.34,'Down the platform stairs','platform'],
 [81.57,-16.06,-2.685,7.34,'Down the platform stairs','platform'],
 [82.58,-16.50,-2.685,5.66,'North Line platform','platform'],
 [85.04,-11.89,-2.685,2.97,'North Line platform','platform'],
 [86.87,-11.15,-2.685,1.89,'Ready to board','platform'],
 [87.67,-10.62,-2.680,1.09,'Boarding the North Line','platform'],
 [88.18,-10.59,-2.580,.41,'Boarding the North Line','platform'],
 [88.54,-10.57,-2.565,-.22,'Boarding the North Line','platform'],
 [89.20,-10.31,-2.565,-.50,'On the North Line','platform'],
 [94.00,-10.31,-2.565,-.50,'On the North Line','platform'],
 [98.00,-10.31,-2.565,-.50,'North Line departure','platform']
];
function yawof(a,b){return Math.atan2(b[1]-a[1],b[3]-a[3]);}
function ride(t){
 let at=t<32.38?t+64:t, i=1;while(i<journey.length-1&&at>=journey[i][0])i++;let a=journey[i-1],b=journey[i],v=CL((at-a[0])/(b[0]-a[0]),0,1);
 let [x,y,z]=[1,2,3].map(j=>mix(a[j],b[j],v)),yaw=yawof(a,b);
 let prior=i>1?yawof(journey[i-2],a):yaw;
 if(Math.abs(a[1]-b[1])+Math.abs(a[3]-b[3])<.04)yaw=prior;
 if(at-a[0]<.24)yaw=prior+mod(yaw-prior+PI,TAU)*ease(at,a[0],a[0]+.24)-PI*ease(at,a[0],a[0]+.24);
 const hidden=ease(at,88.60,89.26);
 if(at>88.2)x+=route(t).x;
 let vis=(1-hidden)*ease(at,32.38,32.91);
 let walking=(at<53.18||at>62.322857)&&(at<89.2);
 trip={x,y,z,yaw,vis,phase:a[4],stage:a[5],at};
 place(hero,x,y,z,yaw,walking,at,vis);
}
fn.push(ride);
// The stationary attendant and separate paced flows across the concourse keep the middle deck active.
for(let [n,x,z,yaw] of [[471,-9.91,-.09,0],[472,11.2,3.08,0]]){let q=person(n);fn.push(t=>place(q,x,hallY,z,yaw,false,t));}
const riders=[];const smoothRider=ease;
for(let n=0;n<5;n++){
 const q=person(n+408),cycle=16,shift=2.9*n+1.64;
 fn.push(t=>{let at=mod(t+shift,cycle),u=CL((at-2.0)/(64/7),0,1);
 let x=mix(16.78,7.66,u),y=mix(streetY+.10,hallY,u),z=7.11;
 // Keep the hero's tread clear throughout the tracked descent.
 let heroN=mod(t,64),vis=1;if(heroN>51.0&&heroN<64){let f=(heroN-53.18)/(64/7);if(Math.abs(u-f)<.091)vis=smoothRider(Math.abs(u-f),.040,.089)}
 if(at<2){x=mix(17.72,16.78,at/2);z=mix(6.62,7.11,at/2)}
 if(at>2.0+64/7){x=mix(7.66,4.74,ease(at,2.0+64/7,15.5));z=mix(7.11,6.37,ease(at,2.0+64/7,15.5));}
 place(q,x,y,z,-PI/2,at<2||at>2.0+64/7,t,vis*ease(at,0,1.15)*(1-ease(at,14.25,16)));
 });
}


fn.push(t=>{let u=mod(t-4.38,64);gates[3].rotation.x=TAU/3*ease(u,0,1.63)*(1-ease(u,22,22.65));});
