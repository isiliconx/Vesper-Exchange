from pathlib import Path
here=Path(__file__).resolve().parent
code="\n".join(x.read_text() for x in sorted(here.glob('[0-9][0-9]*.js')))
three=(here/'vendor'/'three.min.js').read_text()
license=(here/'vendor'/'THREE-LICENSE.txt').read_text()
(here/'Vesper-Exchange.html').write_text((here/'template.html').read_text().replace('/*THREE_RUNTIME*/','/*\n'+license+'\n*/\n'+three).replace('/*SCENE_SOURCE*/',code))
print("Built Vesper-Exchange.html")

