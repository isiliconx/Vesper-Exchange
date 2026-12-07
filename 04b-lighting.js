// Practical-light field. All coordinates are in model space (metres). This supplements the two real street lamps,
// and avoids a forward-rendering pass per fixture on mobile. The two station banks light from overhead, not from within the floor.
S.children.find(x=>x.isHemisphereLight).intensity=.79;dl.intensity=.84;rim.intensity=1.08;R.toneMappingExposure=1.05;
const shaderLights=`
vec3 wp=vvWorld;
float street=step(6.08,wp.y);
float floorY=wp.y>1.79?1.8:(wp.y>-3.85?-2.7:-7.65);
float roof=floorY+3.78;
float underside=step(0.0,wp.y-floorY);
float signedBand=abs(mod(wp.x+3.45,7.2)-3.6);
float lamp=(1.-smoothstep(.10,5.3,length(vec2(signedBand*.59,(wp.z-2.8)*.61))));
float recess=1.-smoothstep(-6.5,3.8,wp.z);
float ceilingDark=smoothstep(2.0,4.25,wp.y-floorY);
float deep=1.-step(-4.0,wp.y);
float underground=1.-street;
float lamplight=(.18+.74*lamp)*(.85-.31*ceilingDark)*(1.-.65*recess);
vec3 coldLight=mix(vec3(.48,.64,.78),vec3(.46,.83,1.11),lamp);
vec3 gallery=outgoingLight*(.45+.55*lamplight)*coldLight+diffuseColor.rgb*(.13+.45*lamp)*coldLight;
float lampX=abs(mod(wp.x+3.7,9.5)-4.75);
float shop=(1.-smoothstep(0.,5.1,abs(wp.z+4.6)))*(1.-smoothstep(6.05,10.25,wp.y));
float warm=(1.-smoothstep(.3,6.0,length(vec2(lampX,(wp.z-2.7)*.64))))*(1.-smoothstep(6.0,12.,wp.y));
vec3 outside=outgoingLight*vec3(.63,.71,.86)+diffuseColor.rgb*(shop*vec3(.49,.19,.047)+warm*vec3(.36,.18,.062));
outgoingLight=mix(mix(gallery,gallery*vec3(.68,.83,1.08),deep),outside,street);
`;
for(let material of [std,met,glass,brick,cement,tiles,soil,road]){material.onBeforeCompile=s=>{s.vertexShader='varying vec3 vvWorld;\n'+s.vertexShader;s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 vec4 ww=vec4(transformed,1.0);
 #ifdef USE_INSTANCING
 ww=instanceMatrix*ww;
 #endif
 vvWorld=(modelMatrix*ww).xyz;`);s.fragmentShader='varying vec3 vvWorld;\n'+s.fragmentShader;s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',shaderLights+(material===soil?'\noutgoingLight=outgoingLight*1.55+diffuseColor.rgb*vec3(.26,.19,.14);':'')+'\n#include <opaque_fragment>')};material.needsUpdate=true}
// Physically present canopy fabric, individual ribs, scuppers and cooling kit, plus tactile detail on the cut face.
for(let [cx,w,co] of [[-15.0,8.7,'#6f5347'],[-6.15,7.8,'#4c6756'],[2.60,8.48,'#8b6147'],[12.70,9.9,'#465966']]){for(let j=0;j<Math.floor(w/.36);j++){let xx=cx-w*.49+.18+j*.36;B(xx,8.25,-4.32,.362,.068,.77,j%2?co:'#b7a486',world,std,.17);B(xx,8.14,-3.94,.362,.15,.05,j%2?co:'#b7a486')}for(let s of [-1,1]){rod([cx+s*w*.46,7.87,-4.61],[cx+s*w*.46,8.16,-3.96],.028,'#544e43');Y(cx+s*w*.47,9.54,-4.53,.085,6.65,.085,'#666665')}}
for(let x of [-12,5.1,15.1]){let z=4.20;B(x,3.58,z,.1,2.90,.14,'#4a5d62');B(x,4.59,z,2.75,.55,.18,'#25383e');sign(x,4.59,z+.10,2.55,.42,'↓  Platforms    N  R','#1b3038','#e4eadd');}
for(let x of [-17.65,5.75]){let z=5.11;B(x,2.89,z,1.47,1.87,.15,'#455c63',world,met);let m=tex(192,256,(a,w,h)=>{a.fillStyle='#c0c4af';a.fillRect(0,0,w,h);a.fillStyle='#21484f';a.fillRect(0,0,w,38);a.fillStyle='#e4e5cf';a.font='bold 19px Arial';a.fillText('Night network',10,26);for(let k=0;k<3;k++){a.strokeStyle=['#427875','#a36249','#736584'][k];a.lineWidth=7;a.beginPath();for(let i=0;i<6;i++){let xx=15+32*i,yy=64+32*k+Math.sin(i*1.4+k)*24;a[i?'lineTo':'moveTo'](xx,yy)}a.stroke();for(let i=0;i<6;i++){a.fillStyle='#ece4ce';a.beginPath();a.arc(15+32*i,64+32*k+Math.sin(i*1.4+k)*24,3.6,0,TAU);a.fill()}}a.fillStyle='#646c64';for(let j=0;j<8;j++)a.fillRect(12,185+j*7,85+(j*32)%75,1.4)});face(x,2.89,z+.083,1.30,1.70,new T.MeshBasicMaterial({map:m}));}
for(let x=-18;x<=18;x+=7.2){for(let yy of [1.24,5.46]){B(x,yy,6.03,2.61,.085,.24,'#404e56');B(x,yy-.060,6.03,2.45,.03,.13,'#c5f5ff',world,lit)}}
for(let x of [-18,18]){let z=4.68;for(let i=0;i<3;i++){let xx=x+(i-1)*.18;rod([xx,-2.64,z],[xx,1.49,z],.058,'#8c6952');for(let yy of [-2,-.5,.9])Y(xx,yy,z,.148,.095,.148,'#617175');}}
for(let x=-19.6;x<20;x+=1.25){for(let y of [6.01,1.77,-2.72])B(x,y,9.00,.023,.34,.024,'#5e635e')}

