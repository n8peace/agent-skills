#!/usr/bin/env python3
"""Capture a page the same way every time, and measure its craft.

Usage: capture.py OUT_DIR name=url [name=url ...] [--width 1440] [--height 900] [--dark] [--full] [--wait 5]
Writes OUT_DIR/<name>.jpg (the first viewport, or the full page with --full) and prints one JSON line of measurements per page.
Uses an installed Chrome browser (no browser download).
"""
import sys, json, argparse
from playwright.sync_api import sync_playwright

MEASURE = r"""
() => {
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0; };
  const big = [...document.querySelectorAll('h1,h2,p,span,div,a')].filter(e => vis(e) && e.childElementCount === 0 && e.innerText && e.innerText.trim().length > 1)
    .map(e => ({ s: parseFloat(getComputedStyle(e).fontSize), f: getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, ''), w: getComputedStyle(e).fontWeight, ls: getComputedStyle(e).letterSpacing }))
    .sort((a, b) => b.s - a.s);
  const fams = {}; for (const e of document.querySelectorAll('body *')) { if (!e.innerText) continue; const f = getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim(); fams[f] = (fams[f] || 0) + 1; }
  const cols = {}; for (const e of [...document.querySelectorAll('body *')].filter(vis).slice(0, 1500)) { const c = getComputedStyle(e); for (const k of [c.color, c.backgroundColor]) { if (k && !/rgba\(0, 0, 0, 0\)/.test(k)) cols[k] = (cols[k] || 0) + 1; } }
  const secs = [...document.querySelectorAll('section')].slice(0, 8).map(s => parseFloat(getComputedStyle(s).paddingTop));
  return {
    biggestType: big[0] || null,
    h1: (h => h ? { s: parseFloat(getComputedStyle(h).fontSize), f: getComputedStyle(h).fontFamily.split(',')[0].replace(/["']/g, ''), w: getComputedStyle(h).fontWeight, ls: getComputedStyle(h).letterSpacing, lh: getComputedStyle(h).lineHeight, text: h.innerText.slice(0, 60) } : null)(document.querySelector('h1')),
    families: Object.entries(fams).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]),
    colorCount: Object.keys(cols).length,
    topColors: Object.entries(cols).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]),
    sectionPadTop: secs,
    words: document.body.innerText.split(/\s+/).length,
    canvas: document.querySelectorAll('canvas').length,
    video: document.querySelectorAll('video').length,
    svg: document.querySelectorAll('svg').length,
    bigSvg: [...document.querySelectorAll('svg')].filter(s => s.getBoundingClientRect().width > 200).length,
    img: document.querySelectorAll('img').length,
    lottieOrRive: !!document.querySelector('lottie-player,dotlottie-player,[data-rive],canvas[data-rive]') || [...document.scripts].some(s => /lottie|rive/i.test(s.src)),
    three: [...document.scripts].some(s => /three|r3f|ogl|pixi|babylon/i.test(s.src)) || !!window.THREE || !!window.__THREE__,
  };
}
"""

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('out'); ap.add_argument('pages', nargs='+')
    ap.add_argument('--width', type=int, default=1440); ap.add_argument('--height', type=int, default=900)
    ap.add_argument('--dark', action='store_true'); ap.add_argument('--full', action='store_true')
    ap.add_argument('--reduced', action='store_true'); ap.add_argument('--wait', type=float, default=5)
    ap.add_argument('--root', help='serve this folder at http://site.test/ (no server needed)')
    ap.add_argument('--png', action='store_true')
    ap.add_argument('--swap', action='append', default=[], help='old=>new text swap in served HTML (blind tests: hide names the critic may know)')
    ap.add_argument('--scroll', type=int, default=0, help='scroll down this many px before the shot')
    a = ap.parse_args()
    import os
    os.makedirs(a.out, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', headless=True, args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
        for item in a.pages:
            name, url = item.split('=', 1)
            ctx = b.new_context(viewport={'width': a.width, 'height': a.height}, device_scale_factor=1,
                                color_scheme='dark' if a.dark else 'light',
                                reduced_motion='reduce' if a.reduced else 'no-preference')
            if a.root:
                import os, mimetypes
                def serve(route, request=None, root=a.root):
                    from urllib.parse import urlparse, unquote
                    path = unquote(urlparse(route.request.url).path)
                    f = os.path.join(root, path.lstrip('/'))
                    if os.path.isdir(f): f = os.path.join(f, 'index.html')
                    if not os.path.exists(f) and os.path.exists(f + '.html'): f += '.html'
                    if os.path.exists(f) and f.endswith('.html') and a.swap:
                        body = open(f, encoding='utf-8').read()
                        for sw in a.swap:
                            old, new = sw.split('=>', 1); body = body.replace(old, new)
                        route.fulfill(body=body, content_type='text/html; charset=utf-8')
                    elif os.path.exists(f):
                        route.fulfill(path=f, content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream')
                    else:
                        route.fulfill(status=404, body='')
                ctx.route('http://site.test/**', serve)
            pg = ctx.new_page()
            try:
                pg.goto(url, wait_until='domcontentloaded', timeout=45000)
                pg.wait_for_timeout(int(a.wait * 1000))
                if a.scroll:
                    pg.evaluate(f'window.scrollTo(0,{a.scroll})'); pg.wait_for_timeout(1200)
                pg.screenshot(path=f'{a.out}/{name}.png', full_page=a.full) if a.png else pg.screenshot(path=f'{a.out}/{name}.jpg', type='jpeg', quality=82, full_page=a.full)
                m = pg.evaluate(MEASURE); m['name'] = name; m['url'] = url
                print(json.dumps(m), flush=True)
            except Exception as e:
                print(json.dumps({'name': name, 'url': url, 'error': str(e)[:200]}), flush=True)
            ctx.close()
        b.close()

if __name__ == '__main__':
    main()
