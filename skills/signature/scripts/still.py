import sys, os, mimetypes
from urllib.parse import urlparse, unquote
from playwright.sync_api import sync_playwright
root, out = sys.argv[1], sys.argv[2]
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    ctx = b.new_context(viewport={'width':1440,'height':900}, device_scale_factor=2, reduced_motion='reduce')
    def serve(route, request=None):
        f = os.path.join(root, unquote(urlparse(route.request.url).path).lstrip('/'))
        if os.path.isdir(f): f = os.path.join(f,'index.html')
        route.fulfill(path=f, content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream') if os.path.exists(f) else route.fulfill(status=404, body='')
    ctx.route('http://site.test/**', serve)
    pg = ctx.new_page(); pg.goto('http://site.test/'); pg.wait_for_timeout(1500)
    pg.add_style_tag(content='html,body{background:transparent!important}.engraving svg{display:none!important}')
    pg.locator('.engraving canvas').screenshot(path=out, omit_background=True)
    b.close()
