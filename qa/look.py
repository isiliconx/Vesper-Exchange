from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,os
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--ignore-gpu-blocklist'])
 page=b.new_page(viewport={'width':1240,'height':780},device_scale_factor=1)
 page.on('pageerror',lambda e:print('ERROR',str(e),flush=True))
 page.on('console',lambda e:print('CONSOLE',e.text[:3000],flush=True) if e.type=='error' else None)
 source=root/('qa/baseline.html' if 'before' in sys.argv else 'Vesper-Exchange.html')
 cases={'hero':'?time=19.2','overview':'?time=19.2&az=.45&el=.222','street':'?time=9.5&view=street&az=.28&el=.40&zoom=1.71','hall':'?time=23&view=hall&az=.2&el=.20&zoom=1.95','platform':'?time=23&view=platform&az=.14&el=.20&zoom=2.14','deep':'?time=11&view=deep&az=.22&el=.27&zoom=2.65'}
 for n in [x for x in sys.argv[1:] if x!='before'] or ['hero']:
  page.goto(source.as_uri()+cases[n]);page.wait_for_function('window.__vesperReady === true',timeout=25000);tag='before' if 'before' in sys.argv else 'after';page.screenshot(path=str(root/'qa'/f'{tag}-{n}.jpg'),type='jpeg',quality=93,timeout=25000);print(n,page.evaluate('window.vesperDiagnostics'),flush=True)
 b.close()

