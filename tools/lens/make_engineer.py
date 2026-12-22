#!/usr/bin/env python3
"""Makes assets/lens/me-engineer.webp from the drawing of the engineer (engineer-drawing.webp): the free arm is cut out, bent a little at
the elbow and put into the trouser pocket, and one clean ink line goes round the whole figure: the cut-out had lost most of it and had
a grey fringe instead. All numbers are pixels of the drawing. Needs pillow, numpy, scipy. Run it only if the drawing or the pose
changes, then `npm run build`."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

HERE = Path(__file__).parent
OUT = HERE / '../../assets/lens'
ARM = [(824,427),(850,435),(872,420),(977,500),(977,1262),(875,1250),(847,1263),(812,1286),(786,1290),(777,1281),(780,1260),(798,1230),(801,1200),(801,1157),(796,1212),(785,1229),(769,1236),(758,1228),(765,1200),(774,1162),(779,1145),(798,1115),(819,1096),(829,1062),(831,980),(824,970),(819,950),(816,912),(820,900),(821,875),(820,850),(824,835),(818,815),(816,798),(809,777),(796,735),(784,662),(784,620),(790,555),(804,487),(813,452),(819,437)]
# the trousers where the hand was, pushed out a little by the hand inside: lit cloth, the shade of the forearm, the hand's own round shade, the strip behind the side seam
EDGE = [(797,1100),(808,1130),(818,1165),(823,1205),(822,1245),(817,1285),(815,1330)]
CLOTH = [((156, 160, 164), [(744,1106),*EDGE,(746,1330)]),
         ((124, 131, 139), [(797,1140),*EDGE[2:],(799,1330),(801,1285),(806,1245),(807,1205)]),
         ((118, 125, 133), [(748,1108),(758,1112),(764,1150),(772,1195),(790,1232),(808,1246),(806,1256),(784,1246),(764,1212),(754,1165)])]
MOUTH = [(738,1080),(752,1094),(768,1112),(786,1132),(804,1147),(830,1146)]   # the edge of the pocket; the arm is hidden below it
LINES = [(5.0, [*MOUTH[:5],(815,1155)]), (2.6, [(747,1105),(764,1124),(782,1144),(802,1162),(818,1171)]), (2.6, [(806,1168),(808,1205),(806,1245),(801,1285),(799,1330)])]
SHOULDER, ELBOW, BEND = (836, 470), (884, 775), (.05, -.30)   # radians, outwards is positive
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


def stroke(size, pts, width):
    m = Image.new('L', (size[0] * UP, size[1] * UP))
    ImageDraw.Draw(m).line([(x * UP, y * UP) for x, y in pts], fill=255, width=round(width * UP), joint='curve')
    return np.asarray(m.resize(size, Image.BOX), float) / 255


def bent(x, y):
    """Where a point of the straight arm goes: a turn about the shoulder and one about the elbow, both spread over a stretch of the bone."""
    for (cx, cy), turn, half in ((ELBOW, BEND[1], 80), (SHOULDER, BEND[0], 60)):
        a = turn * np.clip((y - cy + half) / (2 * half), 0, 1)
        dx, dy = x - cx, y - cy
        x, y = cx + np.cos(a) * dx + np.sin(a) * dy, cy + np.cos(a) * dy - np.sin(a) * dx
    return x, y


def main():
    src = np.asarray(Image.open(HERE / 'engineer-drawing.webp').convert('RGBA'), float)
    rgb, a = src[..., :3], src[..., 3] / 255
    size = (a.shape[1], a.shape[0])
    yy, xx = np.mgrid[:size[1], :size[0]].astype(float)
    over = lambda low, high, m: low + (high - low) * m[..., None]

    # the body without the arm
    arm = poly(size, ARM)
    body, ba = rgb, a * (1 - np.clip(nd.maximum_filter(arm, 7), 0, 1))
    for colour, shape in CLOTH:
        m = poly(size, shape)
        body, ba = over(body, np.array(colour, float), m), np.maximum(ba, m)

    # the arm: the sleeve goes on under the vest, then all of it is bent (each new pixel looks up where it came from)
    mask = arm * a
    core = nd.gaussian_filter((nd.minimum_filter(mask, 9) > .98).astype(float), 1.2)
    under = np.maximum(poly(size, VEST), np.hypot(xx - CAP[0], yy - CAP[1]) < CAP[2]) * (xx < 850)
    sleeve = np.where((under > 0)[..., None], over(np.array(DENIM, float), rgb, core), rgb)
    qx, qy = xx, yy
    for _ in range(30):
        fx, fy = bent(qx, qy)
        qx, qy = qx + xx - fx, qy + yy - fy
    drawn = ink(sleeve, np.maximum(mask, under)).astype(float)
    limb = np.dstack([nd.map_coordinates(drawn[..., i], [qy, qx], order=1) for i in range(4)])

    # sleeve, vest over it, forearm over the vest, and the pocket over the hand
    front = np.clip((yy - 730) / 2, 0, 1) * (1 - poly(size, [*MOUTH, (900,1190), (900,1400), (640,1400), (640,1060)]))
    fig = ink(body, ba).astype(float)
    la, fa, up = limb[..., 3] / 255, fig[..., 3] / 255, limb[..., 3] / 255 * front
    back = la * (yy < 760)
    out, alpha = over(limb[..., :3], fig[..., :3], fa), np.maximum(back, fa)
    out, alpha = over(out, limb[..., :3], up), np.maximum(alpha, up)
    for width, pts in LINES:
        out = over(out, INK, stroke(size, pts, width) * (fa > .5))
    Image.fromarray(np.dstack([out, alpha * 255]).round().clip(0, 255).astype('uint8')).save(OUT / 'me-engineer.webp', quality=88, method=6, alpha_quality=95)


main()
