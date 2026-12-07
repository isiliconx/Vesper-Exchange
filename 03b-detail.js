// Pressed-sheet automobile silhouettes. Profiles are original, triangulated procedurally and shared across vehicles.
function swept(profile,width){
 let pos=[],quad=(a,b,c,d)=>pos.push(...a,...b,...d,...b,...c,...d);
 for(let i=0;i<profile.length;i++){let j=(i+1)%profile.length,[x,y]=profile[i],[a,b]=profile[j];quad([x,y,-width/2],[a,b,-width/2],[a,b,width/2],[x,y,width/2])}
 for(let s of [-1,1])for(let i=1;i<profile.length-1;i++){let verts=[profile[0],profile[i],profile[i+1]];if(s<0)verts.reverse();for(let [x,y] of verts)pos.push(x,y,s*width/2)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g}
const sedanBody=swept([[-1.62,.41],[-1.55,.65],[-1.30,.77],[-.94,.81],[.82,.81],[1.41,.72],[1.61,.61],[1.62,.39],[1.45,.31],[-1.47,.31]],1.31);
const sedanGlass=swept([[-1.07,.78],[-.72,1.17],[-.55,1.25],[.23,1.25],[.67,1.07],[.91,.78]],1.07);
function realCar(g,paint){shape(sedanBody,0,0,0,1,1,1,paint,g,met);shape(sedanGlass,0,0,0,1,1,1,'#4d6573',g,glass);for(let s of [-1,1]){rod([-.99,.79,s*.535],[-.64,1.212,s*.535],.031,paint,g);rod([.83,.80,s*.535],[.24,1.233,s*.535],.031,paint,g);B(-.15,1.015,s*.54,.054,.426,.032,'#374347',g);B(0,.776,s*.554,1.71,.040,.046,'#b4b7a9',g,met)}B(-.19,1.264,0,.96,.066,1.096,paint,g,met);}
// Tree crowns use individual twig forks and single-leaf sprays instead of a spherical outer silhouette.
for(let x of [-18.2,-6.1,4.4]){
 let z=7.55;for(let j=0;j<12;j++){let a=TAU*j/12+rand()*.32,ay=7.78+rand()*.46,r=.45+rand()*.42,xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r,yy=8.47+rand()*.6;rod([x,ay,z],[xx,yy,zz],.042,'#574c3b');rod([xx,yy,zz],[xx+Math.cos(a)*.23,yy+.25,zz+Math.sin(a)*.23],.02,'#5b5141');
 for(let k=0;k<19;k++){let q=rand()*TAU,rx=rand()*.39,dy=rand()*.49-.08;E(xx+Math.cos(q)*rx,yy+dy,zz+Math.sin(q)*rx,.12+rand()*.19,.073+rand()*.080,.13+rand()*.14,pick(['#65744e','#626646','#747644','#7a714b','#59684b','#8e8056']),world,std,0,q,q*.23)}}
}
for(let x of [-18.32,-11.45,-3.65,5.5,10.1,15.99]){let roof=6.23+facades.find(b=>Math.abs(x-b[0])<=b[1]/2)[2];Y(x,roof+.50,-7.87,.23,1.0,.23,'#716b65',world,met);Y(x,roof+1.04,-7.87,.37,.15,.37,'#92918b',world,met)}
for(let x of [-13.2,6.7]){B(x,6.124,2.98,1.01,.018,.41,'#333b3e');for(let j=0;j<9;j++)B(x-.42+j*.103,6.14,2.98,.041,.014,.37,'#7f8076',world,met)}

