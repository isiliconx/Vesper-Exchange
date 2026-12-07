"""Start the offline Vesper Exchange interactive scene (Python standard library only)."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import argparse, webbrowser, sys
root = Path(__file__).resolve().parent
ap = argparse.ArgumentParser(description=__doc__)
ap.add_argument('--port',type=int,default=0,help='port on 127.0.0.1; default: choose a free one')
ap.add_argument('--no-browser',action='store_true')
args=ap.parse_args()
handle=partial(SimpleHTTPRequestHandler,directory=str(root))
with ThreadingHTTPServer(('127.0.0.1',args.port),handle) as server:
    url='http://127.0.0.1:%s/Vesper-Exchange.html'%server.server_port
    print(url,flush=True)
    if not args.no_browser: webbrowser.open(url)
    try: server.serve_forever()
    except KeyboardInterrupt: pass

