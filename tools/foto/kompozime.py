# Pamje të përbëra nga fotot tona: topi dhe kutia, topi dhe karrigia, lapsi i gjatë/i shkurtër, maica e lagur/e ndotur, tullumbacja lart/poshtë.
# Përdorimi: python3 tools/foto/kompozime.py   (pas tools/foto/ndertoj.py; përdor vetëm skedarët që janë në foto/)
import os, sys, random
import numpy as np, cv2
from PIL import Image, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); D = os.path.join(R, 'foto')
EMRAT = {'top-brenda': 'topi brenda kutisë', 'top-jashte': 'topi jashtë kutisë', 'top-para': 'topi para kutisë', 'top-mbrapa': 'topi mbrapa kutisë', 'top-majtas': 'topi majtas kutisë',
         'top-djathtas': 'topi djathtas kutisë', 'top-mbi': 'topi mbi karrige', 'top-nen': 'topi nën karrige', 'laps-gjate': 'lapsi i gjatë', 'laps-shkurter': 'lapsi i shkurtër',
         'maice-lagur': 'maica e lagur', 'maice-ndotur': 'maica e ndotur', 'balon-lart': 'tullumbacja lart', 'balon-poshte': 'tullumbacja poshtë', 'llambe-fikur': 'llamba e fikur',
         'gabim-peshk-peme': 'peshku në pemë', 'gabim-kepuce-pjate': 'këpucët në pjatë', 'gabim-lope-shtrat': 'lopa në shtrat', 'gabim-molle-kalter': 'molla e kaltër',
         'gabim-elefant-karrige': 'elefanti mbi karrige', 'gabim-bicikleta-re': 'biçikleta mbi re', 'gabim-makine-det': 'makina në det', 'gabim-akullore-cizme': 'akullorja në çizme'}
def hap(k, w=None, prag=236):
    """fotoja pa sfondin e bardhë (vetëm e bardha që prek kornizën)"""
    im = cv2.cvtColor(np.array(Image.open(os.path.join(D, k + '.webp')).convert('RGB')), cv2.COLOR_RGB2BGR)
    if w: im = cv2.resize(im, (w, round(im.shape[0] * w / im.shape[1])), interpolation=cv2.INTER_CUBIC if w > im.shape[1] else cv2.INTER_AREA)
    im = cv2.copyMakeBorder(im, 4, 4, 4, 4, cv2.BORDER_CONSTANT, value=(255, 255, 255))
    g = im.min(axis=2); light = (g >= prag).astype(np.uint8); n, lb = cv2.connectedComponents(light); m = (lb != lb[0, 0]).astype(np.uint8) * 255
    return im, cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3), np.uint8)), (3, 3), 0)
def ngjit(bg, im, m, x, y):
    h, w = m.shape; x0, y0 = max(0, x), max(0, y); x1, y1 = min(bg.shape[1], x + w), min(bg.shape[0], y + h)
    a = m[y0 - y:y1 - y, x0 - x:x1 - x, None].astype(np.float32) / 255
    bg[y0:y1, x0:x1] = (bg[y0:y1, x0:x1] * (1 - a) + im[y0 - y:y1 - y, x0 - x:x1 - x] * a).astype(np.uint8)
def hije(bg, cx, cy, rx, ry, f=.32):
    s = np.zeros(bg.shape[:2], np.uint8); cv2.ellipse(s, (cx, cy), (rx, ry), 0, 0, 360, 255, -1); s = cv2.GaussianBlur(s, (0, 0), ry * .7).astype(np.float32) / 255 * f
    bg[:] = (bg * (1 - s[..., None])).astype(np.uint8)
def bosh(w, h): return np.full((h, w, 3), 255, np.uint8)
def ruaj(k, bg, prit=True):
    if prit:
        ys, xs = np.where(bg.min(axis=2) < 246); bg = bg[max(0, ys.min() - 2):ys.max() + 3, max(0, xs.min() - 2):xs.max() + 3]
    im = Image.fromarray(cv2.cvtColor(bg, cv2.COLOR_BGR2RGB)); im.thumbnail((480, 480), Image.LANCZOS); im.save(os.path.join(D, k + '.webp'), 'WEBP', quality=84, method=6)
def topi(w):
    im, _ = hap('top', w); r = w / 2; h = im.shape[0]; m = np.zeros((h, im.shape[1]), np.uint8); cv2.circle(m, (round(4 + r), round(4 + r)), round(r - 2), 255, -1, cv2.LINE_AA)
    return im, m
def ndertoj():
    B, Bm = hap('kuti', 300); T, Tm = topi(112); bh, bw = Bm.shape; th, tw = Tm.shape
    def kuti_top(x, y, para=True, W=580, H=360, bx=135, by=90, hj=True):
        bg = bosh(W, H)
        if not para: ngjit(bg, T, Tm, x, y)
        ngjit(bg, B, Bm, bx, by)
        if para:
            if hj: hije(bg, x + tw // 2, y + th - 8, tw // 2 - 8, 9)
            ngjit(bg, T, Tm, x, y)
        return bg
    # brenda: topi mbi pjesën e brendshme, pastaj fletët e përparme dhe trupi i kutisë përsipër
    bg = bosh(580, 360); ngjit(bg, B, Bm, 135, 90); ngjit(bg, T, Tm, 135 + bw // 2 - tw // 2, 90 - 4)
    s = bw / 274; pol = np.array([[0, 95], [40, 88], [131, 118], [230, 86], [274, 90], [274, 230], [0, 230]], np.float32) * [bw / 274, bh / 230]
    fr = np.zeros_like(Bm); cv2.fillPoly(fr, [pol.astype(np.int32)], 255, cv2.LINE_AA); ngjit(bg, B, cv2.min(Bm, fr), 135, 90); ruaj('top-brenda', bg)
    dy = 90 + bh - th - 4
    ruaj('top-jashte', kuti_top(135 + bw + 4, dy)); ruaj('top-djathtas', kuti_top(135 + bw + 4, dy)); ruaj('top-majtas', kuti_top(135 - tw - 4, dy))
    ruaj('top-para', kuti_top(135 + bw // 2 - tw // 2, 90 + bh - th + 40, H=400)); ruaj('top-mbrapa', kuti_top(135 + bw // 2 - tw // 2 + 6, 90 - 34, para=False))
    C, Cm = hap('karrige', 250); ch, cw = Cm.shape; S, Sm = topi(92); sh, sw = Sm.shape
    bg = bosh(cw + 40, ch + 30); ngjit(bg, C, Cm, 20, 10); sy = 10 + round(ch * .60); hije(bg, 20 + round(cw * .46), sy - 4, sw // 2 - 10, 7, .4); ngjit(bg, S, Sm, 20 + round(cw * .46) - sw // 2, sy - sh); ruaj('top-mbi', bg)
    bg = bosh(cw + 40, ch + 30); y = 10 + ch - sh - 6; hije(bg, 20 + round(cw * .47), y + sh - 7, sw // 2 - 8, 7); ngjit(bg, C, Cm, 20, 10); hije(bg, 20 + round(cw * .47), y + sh - 7, sw // 2 - 8, 7); ngjit(bg, S, Sm, 20 + round(cw * .47) - sw // 2, y)
    dru = cv2.GaussianBlur((cv2.cvtColor(C, cv2.COLOR_BGR2HSV)[..., 1] > 70).astype(np.uint8) * 255, (3, 3), 0); ngjit(bg, C, cv2.min(Cm, dru), 20, 10); ruaj('top-nen', bg)  # këmbët e karriges dalin para topit
    # lapsi: kthehet drejt, pastaj trupi zgjatet ose shkurtohet; maja dhe goma mbeten si janë
    L, Lm = hap('laps', 414); ys, xs = np.where(Lm > 128); k = np.polyfit(xs, ys, 1)[0]; ang = np.degrees(np.arctan(k)); n = 760
    M = cv2.getRotationMatrix2D((Lm.shape[1] / 2, Lm.shape[0] / 2), ang, 1); M[:, 2] += [n / 2 - Lm.shape[1] / 2, n / 2 - Lm.shape[0] / 2]
    L = cv2.warpAffine(L, M, (n, n), flags=cv2.INTER_CUBIC, borderValue=(255, 255, 255)); Lm = cv2.warpAffine(Lm, M, (n, n)); ys, xs = np.where(Lm > 60)
    L = L * (Lm[..., None] / 255.) + 255 * (1 - Lm[..., None] / 255.); L = L.astype(np.uint8)[ys.min() - 3:ys.max() + 4, xs.min() - 3:xs.max() + 4]; w = L.shape[1]; a, b = round(w * .24), round(w * .72)
    for emri, gj in (('laps-gjate', round(w * .60)), ('laps-shkurter', round(w * .02))):
        p = np.hstack([L[:, :a], cv2.resize(L[:, a:b], (max(6, gj), L.shape[0]), interpolation=cv2.INTER_AREA), L[:, b:]]); H = 130; W = 640
        p = cv2.resize(p, None, fx=.88, fy=1.12, interpolation=cv2.INTER_CUBIC); bg = bosh(W, H); y = (H - p.shape[0]) // 2; x = (W - p.shape[1]) // 2 if p.shape[1] < W else 0; p = p[:, :W]; bg[y:y + p.shape[0], x:x + p.shape[1]] = p; ruaj(emri, bg, False)
    # maica
    A, Am = hap('maice', 440); h, w = Am.shape; rnd = np.random.RandomState(4)
    def zhurme(sz):
        z = cv2.resize(rnd.rand(sz, sz).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC); return (z - z.min()) / (z.max() - z.min())
    q = np.zeros((h, w), np.float32); z = zhurme(26)
    for cx, cy, r in ((.36, .42, .115), (.62, .60, .13), (.44, .80, .10), (.66, .33, .06), (.30, .62, .05), (.55, .47, .035), (.72, .78, .045), (.50, .28, .03)):
        yy, xx = np.mgrid[:h, :w]; d = np.hypot((xx - cx * w) / w, (yy - cy * h) / w) / r; q = np.maximum(q, np.clip((1.25 - d - (z - .5) * .9) * 5, 0, 1))
    q = cv2.GaussianBlur(q, (5, 5), 0) * (Am / 255.) * .9; balte = np.array([34, 62, 98], np.float32) * (.75 + .5 * zhurme(60)[..., None]); g = A.astype(np.float32); hi = g.mean(axis=2, keepdims=True) / 150
    bg = bosh(w + 20, h + 20); ngjit(bg, np.clip(g * (1 - q[..., None]) + balte * np.clip(hi, .7, 1.2) * q[..., None], 0, 255).astype(np.uint8), Am, 10, 10); ruaj('maice-ndotur', bg)
    yy = np.mgrid[:h, :w][0] / h; q = np.clip((yy - .30 + (zhurme(7) - .5) * .28) * 9, 0, 1) * (Am / 255.); hs = cv2.cvtColor(A, cv2.COLOR_BGR2HSV).astype(np.float32); hs[..., 1] = np.clip(hs[..., 1] * 1.08, 0, 255); hs[..., 2] *= .60
    lg = cv2.cvtColor(hs.astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32); bg = bosh(w + 20, h + 100); ngjit(bg, (g * (1 - q[..., None]) + lg * q[..., None]).astype(np.uint8), Am, 10, 10)
    for x, y, s in ((.27, 1.03, 30), (.46, 1.07, 38), (.68, 1.02, 32), (.58, 1.13, 24)):
        P, Pm = hap('pika-uji', s); ngjit(bg, P, Pm, round(x * w), round(y * h)); 
    ruaj('maice-lagur', bg)
    # llamba e fikur: xham i hirtë, pa dritë
    Q, Qm = hap('llambe-tavani', 420); gq = cv2.cvtColor(Q, cv2.COLOR_BGR2GRAY).astype(np.float32); gq = np.clip((gq - 120) * 1.15 + 88, 40, 205); bg = bosh(440, Q.shape[0] + 20); ngjit(bg, cv2.merge([np.clip(gq * 1.04, 0, 255), gq, gq * .97]).astype(np.uint8), Qm, 10, 10); ruaj('llambe-fikur', bg)
    # tullumbacja: qielli dhe bari tregojnë lart e poshtë
    F, Fm = hap('balon', 110); fh, fw = Fm.shape; W, H = 420, 480; bg = bosh(W, H); t = np.linspace(0, 1, 390)[:, None, None]; bg[:390] = (np.array([236, 190, 120]) * (1 - t) + np.array([250, 236, 214]) * t).astype(np.uint8)
    gr = np.zeros((90, W, 3), np.float32) + np.array([62, 150, 92]); gr *= .82 + .36 * cv2.resize(rnd.rand(90, W // 3).astype(np.float32), (W, 90), interpolation=cv2.INTER_LINEAR)[..., None]; bg[390:] = np.clip(gr, 0, 255).astype(np.uint8)
    for emri, y in (('balon-lart', 14), ('balon-poshte', H - fh - 34)):
        c = bg.copy(); ngjit(c, F, Fm, (W - fw) // 2, y); ruaj(emri, c, False)
    # «Çka ka gabim?»: dy foto bashkë, me diçka që s'mund të jetë
    def sfond(k, w): return cv2.cvtColor(np.array(Image.open(os.path.join(D, k + '.webp')).convert('RGB').resize((w, round(w * Image.open(os.path.join(D, k + '.webp')).height / Image.open(os.path.join(D, k + '.webp')).width)), Image.LANCZOS)), cv2.COLOR_RGB2BGR)
    def mbi(emri, a, wa, b, wb, dx, dy, hj=None):
        P, Pm = hap(a, wa); Q, Qm = hap(b, wb); m = 160; bg = bosh(P.shape[1] + 2 * m, P.shape[0] + 2 * m); ngjit(bg, P, Pm, m, m); x, y = m + round(dx * wa) - wb // 2, m + round(dy * P.shape[0]) - Q.shape[0]
        if hj: hije(bg, x + wb // 2, y + Q.shape[0] - 8, round(wb * hj), 9, .3)
        ngjit(bg, Q, Qm, x, y); ruaj(emri, bg)
    mbi('gabim-peshk-peme', 'peme', 440, 'peshk', 170, .50, .52); mbi('gabim-kepuce-pjate', 'pjate', 440, 'kepuce', 230, .50, .72, .42)
    mbi('gabim-lope-shtrat', 'shtrat', 440, 'lope', 270, .52, .66, .36); mbi('gabim-elefant-karrige', 'karrige', 300, 'elefant', 330, .46, .62)
    Q, Qm = hap('molle', 440); hs = cv2.cvtColor(Q, cv2.COLOR_BGR2HSV); kq = ((hs[..., 0] < 22) | (hs[..., 0] > 160)) & (hs[..., 1] > 40); hs[..., 0] = np.where(kq, 108, hs[..., 0]); bg = bosh(470, Q.shape[0] + 20); ngjit(bg, cv2.cvtColor(hs, cv2.COLOR_HSV2BGR), Qm, 10, 10); ruaj('gabim-molle-kalter', bg)
    bg = sfond('re', 480); Q, Qm = hap('bicikleta', 210); ngjit(bg, Q, Qm, 145, round(bg.shape[0] * .36) - Q.shape[0] // 2); ruaj('gabim-bicikleta-re', bg, False)
    bg = sfond('plazh', 480); Q, Qm = hap('makine', 200); y = round(bg.shape[0] * .30); c = bg.copy(); ngjit(bg, Q, Qm, 150, y); u = y + round(Q.shape[0] * .74); bg[u:] = c[u:]; ruaj('gabim-makine-det', bg, False)
    K, Km = hap('cizme', 420); A2, A2m = hap('akullore', 150); bg = bosh(500, K.shape[0] + 260); ngjit(bg, A2, A2m, 50, 60); ngjit(bg, K, Km, 20, 200); ruaj('gabim-akullore-cizme', bg)
if __name__ == '__main__':
    ndertoj(); print('kompozime:', len(EMRAT))
