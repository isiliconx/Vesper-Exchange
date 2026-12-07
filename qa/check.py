from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys,os
root=Path(__file__).resolve().parent.parent
url=(root/'Vesper-Exchange.html').as_uri()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--ignore-gpu-blocklist'])
 page=b.new_page(viewport={'width':1400,'height':900},device_scale_factor=1)
 err=[];page.on('pageerror',lambda e:err.append(str(e)));page.on('console',lambda e:print('console',e.type,e.text[:120]) if e.type=='error' else None)
 cases=[('overview','?time=19.2'),('platform','?time=23&view=platform'),('street','?time=9.5&view=street'),('deep','?time=11&view=deep'),('reverse','?time=32&az=-2.63&el=.34')]
 rows=[]
 for name,args in cases:
  page.goto(url+args);page.wait_for_function('window.__vesperReady === true',timeout=90000);page.screenshot(path=str(root/'qa'/f'{name}.png'),timeout=90000);data=page.evaluate('window.vesperDiagnostics');rows.append((name,data));print(name,data,flush=True)
 page.goto(url+'?time=23');page.wait_for_function('window.__vesperReady === true');a=page.evaluate('window.vesperDiagnostics.az');page.mouse.move(800,425);page.mouse.down();page.mouse.move(630,450,steps=4);page.mouse.up();page.wait_for_timeout(650);bb=page.evaluate('window.vesperDiagnostics.az');assert abs(a-bb)>.12,(a,bb);page.mouse.wheel(0,-250);page.wait_for_timeout(650);assert page.evaluate('window.vesperDiagnostics.zoom')>1.10
 page.get_by_role('button',name='Reset').click();page.get_by_role('button',name='Play animation').click();page.wait_for_timeout(7300);diag=page.evaluate('window.vesperDiagnostics');assert diag['t']>23 and diag['az']>.458,diag
 mob=b.new_context(viewport={'width':395,'height':820},device_scale_factor=1,is_mobile=True,has_touch=True).new_page();mob.goto(url+'?time=20');mob.wait_for_function('window.__vesperReady === true');mob.screenshot(path=str(root/'qa'/'phone.png'));c=mob.context.new_cdp_session(mob)
 def touch(kind,pts):c.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':x,'y':y,'id':i+1} for i,(x,y) in enumerate(pts)]})
 touch('touchStart',[(160,390)]);touch('touchMove',[(220,405)]);touch('touchEnd',[]);mob.wait_for_timeout(400);assert abs(mob.evaluate('window.vesperDiagnostics.az')-.45)>.08
 touch('touchStart',[(120,390),(250,390)]);touch('touchMove',[(110,390),(260,390)]);touch('touchMove',[(90,390),(280,390)]);touch('touchEnd',[]);mob.wait_for_timeout(700);assert mob.evaluate('window.vesperDiagnostics.zoom')>1.08
 assert not err,err
 (root/'qa'/'checks.json').write_text(json.dumps({'views':rows,'checks':['mouse orbit','wheel zoom','idle orbit resumed','animated time advancement','touch drag','pinch zoom'],'pageErrors':err},indent=2))
 b.close()

