from pathlib import Path
from playwright.sync_api import sync_playwright
import json,math,time,os
root=Path(__file__).resolve().parent.parent
url=(root/'Vesper-Exchange.html').as_uri()
args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--ignore-gpu-blocklist']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),headless=True,args=args)
 desk=b.new_page(viewport={'width':760,'height':492},device_scale_factor=1)
 err=[];desk.on('pageerror',lambda e:err.append(str(e)));desk.on('console',lambda m:err.append(m.text[:200]) if m.type=='error' else None)
 desk.goto(url+'?time=62&capture=1');desk.wait_for_function('window.__vesperReady === true',timeout=50000)
 states=desk.evaluate('()=>Array.from({length:6401},(_,i)=>vesperControl.state(i/100))')
 clear=0; dis=10.; near=0
 for s in states:
  t=s['t'];door=s['route']['door'];r=s['road'];q=s['exchange'];stationary=s['route']['x']==0
  for f in q:
   if f['vis']>.45 and .16 < f['z'] < 1.08:
    assert stationary and door>.93,(t,f,door)
   for g in q:
    if f['boarding']==g['boarding'] or f['door']!=g['door'] or min(f['vis'],g['vis'])<.48:continue
    d=math.hypot(f['x']-g['x'],f['z']-g['z']);dis=min(dis,d)
    if d<.55:near+=1
  if 1.0<t%32<13.50:
   for dr,l,x in r:
    if abs(x)<18 and x+l/2>-4.30 and x-l/2<-2.0:clear+=1
 assert near==0,(near,dis)
 assert clear==0,clear
 a,b0=states[0],states[-1]
 assert all(abs(a['trip'][k]-b0['trip'][k])<1e-8 for k in ['x','y','z'])
 seam0,seam1=states[6399]['trip'],states[0]['trip']
 seam=math.dist([seam0[k] for k in ['x','y','z']],[seam1[k] for k in ['x','y','z']]);assert seam<.045,seam
 assert [s['trip']['stage'] for s in (states[3600],states[5750],states[100],states[1700],states[2420])]==['street','hall','hall','platform','platform']
 desk.get_by_role('button',name='Play animation').click()
 report=desk.evaluate('''()=>new Promise(resolve=>{
 const start=performance.now(), sample=[]; let prev=null,passes=0,j=0,n=0,min=10000,max=0;
 function scan(now){const d=window.vesperDiagnostics;if(d.t!==j){n++;j=d.t;}if(prev===null||Math.abs(d.t-prev)>.145){if(prev!==null){if(prev>60&&d.t<3)passes++;min=Math.min(min,d.t);max=Math.max(max,d.t);}prev=d.t;sample.push([now-start,d.t,d.signal,d.door,d.trainX,d.lowerZ,d.trip.phase,d.trip.x,d.trip.y,d.trip.z]);}
 if(passes>=2||now-start>112000)resolve({elapsed:(now-start)/1000,passes,n,min,max,sample});else requestAnimationFrame(scan);
 }requestAnimationFrame(scan);
 })''')
 assert report['passes']>=2 and 62<=report['elapsed']<=75,report
 phases=set(x[2] for x in report['sample']);assert phases=={'green','amber','red'},phases
 assert any(x[3]>.99 for x in report['sample']) and any(x[4]<-3 for x in report['sample']) and any(x[4]>3 for x in report['sample'])
 assert min(x[5] for x in report['sample'])<-18 and max(x[5] for x in report['sample'])>18
 (root/'qa'/'real-time-trace.json').write_text(json.dumps(report,indent=2))
 print('FULL CYCLE',len(report['sample']),report['elapsed'],round(seam,4),dis,flush=True)
 desk.get_by_role('button',name='Pause animation').click()
 desk.get_by_role('button',name='Reset').click()
 desk.wait_for_function('Math.abs(vesperDiagnostics.az-.49)<.03')
 a=desk.evaluate('vesperDiagnostics.az');desk.mouse.move(430,231);desk.mouse.down();desk.mouse.move(280,253,steps=4);desk.mouse.up();desk.wait_for_function('x=>Math.abs(x-vesperDiagnostics.az)>.17',arg=a,timeout=15000)
 desk.mouse.wheel(0,-250);desk.wait_for_function('vesperDiagnostics.zoom>1.11',timeout=15000)
 desk.get_by_role('button',name='Reset').click();desk.wait_for_function('Math.abs(vesperDiagnostics.az-.49)<.027')
 desk.locator('canvas').focus();a=desk.evaluate('vesperDiagnostics.az');desk.keyboard.press('ArrowLeft');desk.wait_for_function('x=>Math.abs(x-vesperDiagnostics.az)>.082',arg=a,timeout=22000)
 desk.get_by_role('button',name='Reset').click();desk.get_by_role('button',name='Play animation').click();desk.wait_for_function('vesperDiagnostics.az>.506',timeout=22000)
 desk.get_by_role('button',name='Follow commuter').click();desk.wait_for_function('document.querySelector(\'#follow\').getAttribute(\'aria-pressed\')===\'true\'',timeout=15000)
 desk.close();b.close()
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),headless=True,args=args)
 mobile=b.new_context(viewport={'width':395,'height':820},device_scale_factor=1,is_mobile=True,has_touch=True).new_page();mobile.goto(url+'?time=36&capture=1&follow=1',wait_until='domcontentloaded',timeout=120000);mobile.wait_for_function('window.__vesperReady === true',timeout=40000)
 mobile.wait_for_timeout(1000);mobile.screenshot(path=str(root/'qa'/'phone-follow.jpg'),type='jpeg',quality=90)
 mobile.goto(url+'?time=19.2',wait_until='domcontentloaded',timeout=120000);mobile.wait_for_function('window.__vesperReady === true',timeout=40000);mobile.screenshot(path=str(root/'qa'/'phone-overview.jpg'),type='jpeg',quality=90)
 c=mobile.context.new_cdp_session(mobile)
 def touch(kind,pts):c.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':x,'y':y,'id':i+1} for i,(x,y) in enumerate(pts)]})
 touch('touchStart',[(160,388)]);touch('touchMove',[(220,410)]);touch('touchEnd',[]);mobile.wait_for_function('Math.abs(vesperDiagnostics.az-.49)>.10',timeout=18000)
 touch('touchStart',[(120,390),(250,390)]);touch('touchMove',[(110,390),(260,390)]);touch('touchMove',[(86,390),(286,390)]);touch('touchEnd',[]);mobile.wait_for_function('vesperDiagnostics.zoom>1.08',timeout=18000)
 assert not err,err
 (root/'qa'/'cycle-checks.json').write_text(json.dumps({'real_time':report,'opposing_same_door_close_passes':near,'minimum_same_door_distance_m':dis,'crossing_conflicts':clear,'seam_distance_m':seam,'checks':['motion ran in real time through two wraps','lower line nose through full section','red/amber/green','door-open dwell','opposing passenger clearance','commuter continuous 63.99 to 0 seconds','mouse drag','wheel zoom','keyboard orbit','idle auto-orbit restarts','follow commuter','touch drag','pinch zoom','no errors'], 'pageErrors':err},indent=2))
 b.close()

