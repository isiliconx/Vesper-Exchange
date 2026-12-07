from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import zipfile,subprocess,sys,hashlib
root=Path(__file__).resolve().parent.parent; q=root/'qa'
def font(size,serif=False):
 return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVu'+('Serif' if serif else 'Sans')+'.ttf',size)
W=1880; side=37; gap=16; cw=(W-2*side-gap)//2; h=int(cw*780/1240);
names=[('overview','01  ·  FULL SECTION'),('street','02  ·  VESPER STREET'),('hall','03  ·  FARE CONCOURSE'),('platform','04  ·  NORTH LINE'),('deep','05  ·  RIVER LINE')]
H=160+len(names)*(h+47)+29
im=Image.new('RGB',(W,H),(15,21,28));d=ImageDraw.Draw(im)
d.text((37,25),'VESPER EXCHANGE  /  VISUAL REVISION',fill='#d5bd8f',font=font(17))
d.text((34,52),'One block, two passes',fill='#e0e3df',font=font(54,True))
d.text((39,122),'BASELINE  ·  LIVE VERSION',fill='#a6b5c0',font=font(16))
d.text((side+cw+gap,122),'REVISION  ·  NOT PUBLISHED',fill='#d2c199',font=font(16))
for i,(key,label) in enumerate(names):
 y=156+i*(h+47)
 for offset,tag in [(side,'before'),(side+cw+gap,'after')]:
  a=Image.open(q/f'{tag}-{key}.jpg').convert('RGB').resize((cw,h),Image.Resampling.LANCZOS)
  im.paste(a,(offset,y+29))
 d.text((side,y+3),label,fill='#a7b2b5',font=font(13))
im.save(root/'Vesper-Exchange-Before-After.jpg',quality=91,optimize=True,progressive=True)
Image.open(q/'after-hero.jpg').save(root/'Vesper-Exchange-Preview.jpg',quality=93,optimize=True)
with zipfile.ZipFile(root/'Vesper-Exchange-Revision-Source.zip','w',zipfile.ZIP_DEFLATED,compresslevel=7) as z:
 files=[*root.glob('*.js'),*root.glob('*.py'),root/'README.md',root/'template.html', root/'Vesper-Exchange.html', *list((root/'vendor').glob('*')), *list(q.glob('*.py')), *list(q.glob('*.json')), *list(q.glob('*.jpg')),q/'baseline.html']
 if (root/'Vesper-Exchange-Motion-Preview.mp4').is_file():files.extend([root/'Vesper-Exchange-Motion-Preview.mp4',root/'Vesper-Exchange-Before-After.jpg'])
 for f in sorted(files):
  z.write(f,'Vesper-Exchange/'+f.relative_to(root).as_posix())
with zipfile.ZipFile(root/'Vesper-Exchange-Revision-Source.zip') as z:assert z.testzip() is None
for f in (root/'Vesper-Exchange.html',root/'Vesper-Exchange-Before-After.jpg',root/'Vesper-Exchange-Revision-Source.zip'):
 print(f.name,f.stat().st_size,hashlib.sha256(f.read_bytes()).hexdigest(),flush=True)

