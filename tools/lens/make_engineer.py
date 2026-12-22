#!/usr/bin/env python3
"""Cuts the drawing of the engineer (engineer-drawing.webp) into the two pictures the room uses: the body, with the cloth painted in
behind the free arm, and that arm alone, a little longer under the vest. Both get one clean ink line round the outside: the cut-out had
lost most of it and had a grey fringe instead. Needs pillow, numpy, scipy. Run it only if the drawing changes, then `npm run build`."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

HERE = Path(__file__).parent
OUT = HERE / '../../assets/lens'
BOX = (690, 370, 977, 1310)   # the arm in pixels of the drawing; the same numbers as BOX in city.js
ARM = [(824,427),(850,435),(872,420),(977,500),(977,1262),(875,1250),(847,1263),(812,1286),(786,1290),(777,1281),(780,1260),(798,1230),(801,1200),(801,1157),(796,1212),(785,1229),(769,1236),(758,1228),(765,1200),(774,1162),(779,1145),(798,1115),(819,1096),(829,1062),(831,980),(824,970),(819,950),(816,912),(820,900),(821,875),(820,850),(824,835),(818,815),(816,798),(809,777),(796,735),(784,662),(784,620),(790,555),(804,487),(813,452),(819,437)]
# the trousers behind the hand: lit cloth, the shade under the vest that runs out, the strip behind the side seam, and the seam
HIP = [((156, 160, 164), [(746,1108),(796,1108),(803,1180),(809,1240),(814,1300),(816,1330),(746,1330)]),
       ((110, 117, 125), [(746,1108),(790,1108),(776,1150),(781,1200),(768,1160),(757,1120)]),
       ((124, 131, 139), [(776,1100),(796,1100),(803,1180),(809,1240),(814,1300),(816,1330),(798,1330),(792,1260),(784,1180)]),
       ((40, 42, 46), [(775,1100),(778,1100),(786,1180),(794,1260),(800,1330),(797.5,1330),(791.5,1260),(783.5,1180)])]
CAP = (832, 478, 60)          # the round of the shoulder under the vest
DENIM = (62, 104, 135)        # the sleeve in the shade of the vest
VEST = [(824,430),(782,480),(774,560),(772,640),(778,690),(794,735),(800,700),(850,560),(850,440)]
INK = np.array([27, 23, 24], float)
UP = 3                        # the line is measured on a larger copy, so it stays smooth


def poly(size, pts):
    m = Image.new('L', (size[0] * UP, size[1] * UP))
    ImageDraw.Draw(m).polygon([(x * UP, y * UP) for x, y in pts], fill=255)
    return np.asarray(m.resize(size, Image.BOX), float) / 255


def spread(rgb, solid):
    """Colour of the nearest solid pixel, so no edge ever mixes with what was cut away."""
    i = nd.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    return rgb[i[0], i[1]]


def ink(rgb, a, trim=2.0, line=4.6, more=1.6):
    """One smooth outline: the ragged rim is trimmed and a line drawn inside the new edge, heavier on the side away from the light."""
    h, w = a.shape
    pad = 8
    big = np.asarray(Image.fromarray((np.pad(a, pad) * 255).astype('uint8')).resize(((w + 2 * pad) * UP, (h + 2 * pad) * UP), Image.BICUBIC), float) / 255
    big = nd.gaussian_filter(big, 2.2 * UP) > .5
    lab, n = nd.label(~big)
    size = nd.sum_labels(~big, lab, range(1, n + 1))
    big |= np.isin(lab, 1 + np.flatnonzero(size < 150 * UP * UP))
    lab, n = nd.label(big)
    size = nd.sum_labels(big, lab, range(1, n + 1))
    big = np.isin(lab, 1 + np.flatnonzero(size > 400 * UP * UP))   # no pinholes and no crumbs of the cut-out
    d = (nd.distance_transform_edt(big) - nd.distance_transform_edt(~big)) / UP - trim
    gy, gx = np.gradient(nd.gaussian_filter(d, 2 * UP))
    n = np.hypot(gx, gy) + 1e-6
    wide = line - more * (gx * .55 + gy * .83) / n
    small = lambda q: q[pad * UP:-pad * UP, pad * UP:-pad * UP].reshape(h, UP, w, UP).mean((1, 3))
    alpha, k = small(np.clip(d * UP + .5, 0, 1)), small(np.clip((wide - d) / 1.2 + .5, 0, 1))
    rgb = spread(rgb, (a > .98) & (nd.minimum_filter(a, 5) > .98))
    return np.dstack([rgb * (1 - k[..., None]) + INK * k[..., None], alpha * 255]).round().clip(0, 255).astype('uint8')


def main():
    src = np.asarray(Image.open(HERE / 'engineer-drawing.webp').convert('RGBA'), float)
    rgb, a = src[..., :3], src[..., 3] / 255
    size = (a.shape[1], a.shape[0])
    arm = poly(size, ARM)

    # the body: without the arm, and with the hip that was behind it
    gone = nd.maximum_filter(arm, 7)
    body, ba = rgb.copy(), a * (1 - np.clip(gone, 0, 1))
    for colour, shape in HIP:
        m = poly(size, shape)
        body += (np.array(colour, float) - body) * m[..., None]
        ba = np.maximum(ba, m)
    Image.fromarray(ink(body, ba)).save(OUT / 'me-engineer.webp', quality=88, method=6, alpha_quality=95)

    # the arm: the sleeve goes on under the vest, so no gap opens when it is lifted
    x0, y0, x1, y1 = BOX
    yy, xx = np.mgrid[:size[1], :size[0]]
    mask = arm * a
    core = nd.gaussian_filter((nd.minimum_filter(mask, 9) > .98).astype(float), 1.2)[..., None]
    under = np.maximum(poly(size, VEST), np.hypot(xx - CAP[0], yy - CAP[1]) < CAP[2]) * (xx < 850)
    full = np.where((under > 0)[..., None], rgb * core + np.array(DENIM, float) * (1 - core), rgb)
    pic = ink(full, np.maximum(mask, under))
    Image.fromarray(pic[y0:y1, x0:x1]).save(OUT / 'me-engineer-arm.webp', quality=88, method=6, alpha_quality=95)


main()
