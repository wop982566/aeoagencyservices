# Draws the pixel pictures for the service pages and adds them to content/shapes.json.
# Country outlines come from Natural Earth (world-atlas, public domain).  python3 tools/shapes.py <folder with node_modules>
import json, math, random, subprocess, sys
from PIL import Image, ImageDraw
OUT = '/home/user/aeoagencyservices/site/content/shapes.json'; K = 12


class Art:
    """Draw in cell units; a pixel's value is its brightness level, 0 (dark) to 7 (light)."""
    def __init__(s, w, h): s.w, s.h = w, h; s.i = Image.new('L', (w * K, h * K), 255); s.d = ImageDraw.Draw(s.i)
    def q(s, pts): return [(x * K, y * K) for x, y in pts]
    def poly(s, l, *p): s.d.polygon(s.q(p), fill=l); return s
    def box(s, l, x, y, x2, y2, r=0): s.d.rounded_rectangle([x * K, y * K, x2 * K - 1, y2 * K - 1], r * K, fill=l); return s
    def disc(s, l, x, y, r): s.d.ellipse([(x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K], fill=l); return s
    def line(s, l, w, *p): s.d.line(s.q(p), fill=l, width=int(w * K), joint='curve'); return s
    def out(s):
        r = ''
        for y in range(s.h):
            for x in range(s.w): v = s.i.getpixel((int((x + .5) * K), int((y + .5) * K))); r += '.' if v == 255 else str(v)
        return {'w': s.w, 'h': s.h, 'd': r}


def maps(nm):
    js = """const t=require('%s/topojson-client'),fs=require('fs');const g=(f,n)=>{const w=require('%s/world-atlas/countries-'+f+'.json');return t.feature(w,w.objects.countries).features.filter(x=>n.includes(x.properties.name)).flatMap(x=>x.geometry.type=='Polygon'?[x.geometry.coordinates]:x.geometry.coordinates).map(p=>p[0])};
console.log(JSON.stringify({ae:g('10m',['United Arab Emirates']),nz:g('50m',['New Zealand']),us:g('50m',['United States of America']),ca:g('50m',['Canada']),sg:g('10m',['Singapore']),de:g('50m',['Germany']),nl:g('10m',['Netherlands']),se:g('50m',['Sweden'])}))""" % (nm, nm)
    G = json.loads(subprocess.check_output(['node', '-e', js], text=True))
    # window (lon, lat), cells across the longer side, cities that light up
    W = {'ae': ((51.4, 56.5, 22.5, 26.2), 44, [(55.27, 25.2), (54.37, 24.45), (55.75, 24.2)]), 'nz': ((166.2, 178.8, -47.5, -34.2), 48, [(174.76, -36.85), (174.78, -41.29), (172.64, -43.53)]),
         'us': ((-125, -66.5, 24.3, 49.6), 52, [(-74, 40.7), (-118.2, 34.05), (-87.6, 41.9), (-97.7, 30.3)]), 'ca': ((-141, -52.5, 41.5, 75), 52, [(-79.4, 43.7), (-123.1, 49.3), (-73.6, 45.5), (-114.1, 51)]),
         'sg': ((103.59, 104.1, 1.19, 1.48), 46, [(103.85, 1.29), (103.99, 1.36)]), 'de': ((5.8, 15.1, 47.2, 55.1), 46, [(13.4, 52.5), (11.58, 48.14), (9.99, 53.55), (8.68, 50.11)]),
         'nl': ((3.3, 7.3, 50.7, 53.6), 46, [(4.9, 52.37), (4.48, 51.92), (5.12, 52.09)]), 'se': ((10.9, 24.2, 55.3, 69.1), 50, [(18.07, 59.33), (11.97, 57.71), (13, 55.6)])}
    R = {}
    for k, ((x0, x1, y0, y1), n, C) in W.items():
        merc = lambda la: math.degrees(math.log(math.tan(math.pi / 4 + math.radians(la) / 2)))
        h0, h1 = merc(y0), merc(y1); s = n / max(x1 - x0, h1 - h0); w, h = math.ceil((x1 - x0) * s), math.ceil((h1 - h0) * s); P = lambda lo, la: ((lo - x0) * s, (h1 - merc(la)) * s)
        a = Art(w, h); random.seed(k)
        for ring in G[k]: a.d.polygon(a.q([P(lo, min(la, 84)) for lo, la in ring]), fill=3)
        o = a.out(); o['d'] = ''.join(c if c == '.' else random.choice('3334') for c in o['d']); o['c'] = [[round(v, 1) for v in P(*c)] for c in C]; R[k] = o
    return R


def icons():
    R = {}
    star = lambda a, l, x, y, r, t=.2: a.poly(l, *[(x + (r if i % 2 == 0 else r * t) * math.sin(i * math.pi / 4), y - (r if i % 2 == 0 else r * t) * math.cos(i * math.pi / 4)) for i in range(8)])
    a = Art(37, 37); star(a, 4, 17, 20, 17, .3); star(a, 6, 17, 20, 9, .34); star(a, 7, 31, 6, 6, .3); R['gem'] = a.out()                                      # sparkle
    a = Art(38, 36).box(2, 1, 1, 37, 9, 4).disc(7, 6, 5, 1.7).box(5, 10, 4.4, 27, 5.8).box(4, 1, 12, 37, 35, 2).box(7, 5, 16, 23, 18).box(3, 5, 21, 33, 22.4).box(3, 5, 25, 33, 26.4).box(3, 5, 29, 22, 30.4); star(a, 7, 31, 17, 3.6, .35); R['aio'] = a.out()   # search box with an answer under it
    a = Art(38, 36).poly(4, (2, 30), (8, 12), (27, 3), (35, 11), (26, 30), (8, 34)).poly(6, (8, 12), (27, 3), (35, 11), (18, 17)).line(1, 1.3, (2.6, 33.4), (17, 18)).disc(1, 18, 17, 2.1); R['nib'] = a.out()   # pen nib
    a = Art(36, 36).box(5, 2, 2, 20, 20, 5).box(3, 16, 16, 34, 34, 5).box(7, 16, 16, 20, 20).box(1, 7, 8, 15, 10).box(1, 7, 13, 12, 15).box(6, 21, 22, 29, 24).box(6, 21, 27, 26, 29); R['duo'] = a.out()            # two linked windows
    a = Art(30, 38).poly(5, (17, 1), (3, 21), (13, 21), (10, 37), (27, 15), (16, 15)).poly(7, (17, 1), (3, 21), (9, 21), (17, 7)); R['bolt'] = a.out()
    a = Art(38, 38).poly(6, (19, 2), (35, 10), (19, 18), (3, 10)).poly(4, (3, 10), (19, 18), (19, 36), (3, 28)).poly(2, (35, 10), (19, 18), (19, 36), (35, 28)).poly(7, (11, 6), (27, 14), (27, 19), (23, 17), (23, 16), (7, 8)); R['crate'] = a.out()
    a = Art(38, 38).poly(4, (3, 3), (20, 3), (36, 19), (19, 36), (3, 20)).disc(1, 10, 10, 2.8).line(7, 1.6, (15, 21), (22, 14)).line(7, 1.6, (20, 26), (27, 19)); R['price'] = a.out()
    a = Art(40, 34).box(6, 1, 11, 39, 15, 1).poly(4, (4, 16), (36, 16), (32, 33), (8, 33)).line(6, 1.6, (9, 11), (16, 1)).line(6, 1.6, (31, 11), (24, 1))
    for x in (12, 18, 24, 29): a.box(1, x - 1, 19, x + .6, 30)
    R['basket'] = a.out()
    a = Art(34, 38).poly(4, (17, 1), (33, 10), (33, 28), (17, 37), (1, 28), (1, 10)).poly(2, (17, 8), (26, 13), (26, 25), (17, 30), (8, 25), (8, 13)).poly(6, (17, 1), (33, 10), (26, 13), (17, 8), (8, 13), (1, 10)).poly(7, (17, 14), (21, 16.4), (21, 22), (17, 24), (13, 22), (13, 16.4)); R['hexa'] = a.out()
    a = Art(40, 36)
    for l, y in ((2, 22), (4, 13), (7, 4)): a.poly(l, (20, y - 3), (39, y + 4), (20, y + 12), (1, y + 4)).poly(l if l == 7 else l + 1, (20, y - 3), (39, y + 4), (20, y + 5), (1, y + 4))
    R['layers'] = a.out()
    a = Art(38, 38)
    for l, p in ((6, [(2, 12), (2, 2), (12, 2)]), (4, [(26, 2), (36, 2), (36, 12)]), (4, [(36, 26), (36, 36), (26, 36)]), (3, [(12, 36), (2, 36), (2, 26)])): a.line(l, 3, *p).disc(l, *p[1], 1.5)
    a.box(5, 11, 11, 27, 27, 1).box(7, 14, 14, 24, 16).box(2, 14, 19, 24, 20.4).box(2, 14, 22, 20, 23.4); R['frame'] = a.out()
    a = Art(40, 38)
    for x, y in ((5, 6), (35, 7), (4, 31), (36, 30), (20, 3)): a.line(2, 1.4, (20, 19), (x, y))
    a.disc(5, 20, 19, 8).disc(7, 20, 19, 3.6)
    for x, y, l in ((5, 6, 4), (35, 7, 6), (4, 31, 6), (36, 30, 4), (20, 3, 4)): a.disc(l, x, y, 3.4 if y > 3.5 else 2.9)
    R['hub'] = a.out()
    a = Art(40, 38).box(3, 2, 12, 15, 37).box(5, 15, 2, 28, 37).box(4, 28, 17, 38, 37)
    for x0, y0, nx, ny, l in ((4, 15, 3, 6, 7), (18, 6, 3, 8, 7), (31, 20, 2, 5, 7)):
        for i in range(nx):
            for j in range(ny): a.box(l if (i * 3 + j * 5 + x0) % 4 else 1, x0 + i * 3.4, y0 + j * 3.6, x0 + i * 3.4 + 1.7, y0 + j * 3.6 + 1.7)
    R['towers'] = a.out()
    a = Art(40, 36).disc(4, 11, 11, 10).disc(4, 29, 11, 10).poly(4, (1.8, 15), (38.2, 15), (20, 35)).disc(6, 10, 9, 4).line(7, 1.5, (2, 19), (12, 19), (15, 13), (20, 26), (24, 16), (26, 19), (38, 19)); R['heart'] = a.out()
    a = Art(38, 36)
    for i, (y, l) in enumerate(((27, 2), (20, 3), (13, 4), (6, 5))): a.box(l, 2 + i % 2, y + 1, 26 + i % 2, y + 8, 3).box(min(l + 2, 7), 2 + i % 2, y, 26 + i % 2, y + 5, 2.4)
    a.disc(5, 29, 25, 8.6).disc(3, 29, 25, 6.4).line(7, 1.7, (29, 19.5), (29, 30.5)).line(7, 1.5, (32, 21.6), (27, 21.6), (26.6, 24.8), (31.4, 25.4), (31, 28.6), (26, 28.6)); R['coins'] = a.out()
    a = Art(38, 36).poly(6, (19, 1), (37, 17), (1, 17)).box(4, 5, 16, 33, 35).box(7, 15, 22, 23, 35).box(2, 8, 20, 13, 25).box(2, 25, 20, 30, 25).box(5, 27, 4, 31, 11).disc(1, 21.4, 29, .8); R['house'] = a.out()
    a = Art(38, 38)
    for i in range(8): t = i * math.pi / 4; c, s = math.cos(t), math.sin(t); a.poly(5, *[(19 + r * c - o * s, 19 + r * s + o * c) for r, o in ((9, -3.6), (18.4, -2.8), (18.4, 2.8), (9, 3.6))])
    a.disc(4, 19, 19, 13).disc(6, 19, 19, 9).disc(1, 19, 19, 5); R['gear'] = a.out()
    a = Art(38, 38).line(4, 6, (9, 30), (26, 13)).disc(4, 9, 30, 4.4).disc(5, 28, 10.5, 9.4).poly(255, (27, 11), (38, 0), (38, 8), (31, 15)).poly(255, (26, 0), (38, 0), (30, 9), (25.4, 7)).disc(1, 9, 30, 1.7); R['wrench'] = a.out()
    a = Art(34, 38).box(3, 2, 5, 32, 37, 3).box(6, 11, 1, 23, 8, 1.6).box(1, 14, 3, 20, 5).disc(7, 17, 16.4, 4.6).poly(7, (8, 29), (10, 24), (17, 22), (24, 24), (26, 29)).box(5, 8, 32, 26, 33.4); R['badge'] = a.out()
    a = Art(40, 34).line(6, 2.6, (13, 9), (13, 3), (27, 3), (27, 9)).box(4, 1, 8, 39, 33, 2).box(3, 1, 20, 39, 33, 2).box(7, 1, 18.6, 39, 20).box(7, 17, 16, 23, 23, .8).box(1, 19, 18.4, 21, 20.6); R['case'] = a.out()
    a = Art(40, 38).poly(6, (37, 2), (2, 18), (13, 23)).poly(4, (37, 2), (13, 23), (17, 35), (22, 27), (30, 30)).poly(2, (37, 2), (17, 27), (17, 35), (22, 27)); R['plane'] = a.out()
    return R


S = json.load(open(OUT)); S.update(maps(sys.argv[1])); S.update(icons())
json.dump(S, open(OUT, 'w'), separators=(',', ':')); print(len(S), 'pictures')
