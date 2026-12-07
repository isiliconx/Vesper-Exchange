from pathlib import Path
from playwright.sync_api import sync_playwright
import math,os,sys,subprocess,base64
root=Path(__file__).resolve().parent.parent
target=root/'qa'/'motion-final'; target.mkdir(exist_ok=True)
capture=True
url=(root/'Vesper-Exchange.html').as_uri()+'?time=16&capture=1'
S=[(3.25,15.5,19.8,'all',.48,.25,1.0,0,3,0),
   (3.55,34.2,39.8,'street',.37,.33,1.66,-2.85,8.3,-.35),
   (4.0,54.0,62.25,'hall',.40,.16,2.10,10.9,3.8,4.21),
   (3.6,3.40,6.14,'hall',.16,.155,2.45,.00,3.65,3.04),
   (4.3,20.25,26.65,'platform',.22,.145,2.42,-9.25,-1.02,3.03),
   (3.9,8.25,14.35,'deep',.34,.185,2.58,2.72,-5.62,1.51),
   (3.0,29.5,38.0,'all',.57,.21,1.04,0,3.16,0)]
names=['Vesper Exchange','Vesper Street / Cross on red','Entrance / Down escalator','Ticket concourse / Fare gate','North Line / Exit first, then board','River Line / Perpendicular crossing','Vesper Exchange / Night service']
fps=int(os.environ.get('VESPER_PREVIEW_FPS','12'))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--ignore-gpu-blocklist'])
 page=b.new_page(viewport={'width':800,'height':500},device_scale_factor=1)
 page.goto(url);page.wait_for_function('window.__vesperReady === true',timeout=50000)
 page.add_style_tag(content='header,.issue,.status,.sub,nav{display:none;} #stage{background:radial-gradient(ellipse at 50% 51%,#283440 0%,#171f29 48%,#0d1118 88%)}')
 page.evaluate('''()=>{let d=document.createElement('div'); d.id='film-id';d.style.cssText='position:absolute;left:4%;top:6%;font:15px Georgia;color:#dfca9e;letter-spacing:.13em;text-transform:uppercase;z-index:6';document.body.appendChild(d);}''')
 idx=0
 for n,(length,t0,t1,view,az,el,zoom,x,y,z) in enumerate(S):
  N=round(length*fps)
  for i in range(N):
   u=i/max(1,N-1)
   if idx%35==0: print('frame',idx,'shot',n+1,flush=True)
   t=t0+(t1-t0)*u;a=az+.105*(u-.5);e=el+.038*math.cos(u*math.pi);zz=zoom*(1+.024*(u-.5))
   label=names[n]
   frame=page.evaluate('''([t,view,q,l])=>{vesperControl.frame(t,view,q);return vesperControl.jpeg(l);}''',[t,view,{'az':a,'el':e,'zoom':zz,'cx':x,'cy':y,'cz':z},label])
   (target/f'frame{idx:04d}.jpg').write_bytes(base64.b64decode(frame.split(',',1)[1]))
   idx+=1
 b.close()
dest=root/'Vesper-Exchange-Motion-Preview.mp4'
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-framerate',str(fps),'-i',str(target/'frame%04d.jpg'),'-vf','fps=24,format=yuv420p','-c:v','libx264','-crf','19','-movflags','+faststart',str(dest)],check=True)
print(dest, idx,flush=True)

