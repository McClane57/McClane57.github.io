#!/usr/bin/env python3
"""Gives the drawing of the engineer (engineer-drawing.webp) one clean ink line round the outside and writes assets/lens/me-engineer.webp:
the cut-out had lost most of that line and had a grey fringe instead. Needs pillow, numpy, scipy. Run it only if the drawing changes, then
`npm run build`."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

HERE = Path(__file__).parent
OUT = HERE / '../../assets/lens'
INK = np.array([27, 23, 24], float)
UP = 3                        # the line is measured on a larger copy, so it stays smooth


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
    Image.fromarray(ink(src[..., :3], src[..., 3] / 255)).save(OUT / 'me-engineer.webp', quality=88, method=6, alpha_quality=95)


main()
