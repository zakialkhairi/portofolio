"""Cut the cat sheet and the two bed pictures in src/images/ into public/sprites/cat/. Needs Pillow.

Run from the repo root: python scripts/slice-cat-sprites.py
"""

from collections import deque
from pathlib import Path
from statistics import median

from PIL import Image

SHEET = Path("src/images/cat-sheet-raw.jpg")
OUT = Path("public/sprites/cat")
POSES = ["loaf", "sit", "run1", "run2"]
SIDES = ["right", "left"]

BLOCK = 8  # One art pixel is 8x8 in the sheet, so sampling per block also drops the JPG noise.
CELL = (108, 72)  # In art pixels.
CANVAS = (96, 72)
BACKGROUND = (211, 208, 196)
TOLERANCE = 20  # Euclidean RGB. Whiskers are about 33 away.
SHADOW = (180, 172, 159)
SHADOW_TOLERANCE = 9  # Paws are as bright, but warmer: about 14 away.
GAP_TOLERANCE = 13  # Chest fur comes close to the background.

BEDS = {  # The source, and the box around the bed in it. All three draw the same 99x72 art pixels.
    "bed-empty": ("bantalan-icikiwir.png", (120, 224, 912, 800)),
    "bed-occupied-right": ("icikiwir-di-bantalan.png", (48, 166, 637, 590)),
    "bed-occupied-left": ("icikiwir-di-bantalan.png", (705, 166, 1293, 590)),
}
BED = (140, 102)
BED_CANVAS = (144, 106)  # Twice the size on the page, like the cat.
MARGIN = 2  # Clear on all sides. At 125% the last row of a picture can be half drawn.
CAT_ON_BED = (27, 12, 118, 70)  # One pixel around the cat, and clear of the bed's outline.
CLEAR = 255  # Palette index of the transparent pixels.


def distance(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5


def sample(sheet):
    """Median of the middle of each block, away from its blurred edges."""
    pixels = sheet.load()

    def block(x, y):
        core = [pixels[x * BLOCK + i, y * BLOCK + j] for i in range(2, 6) for j in range(2, 6)]
        return tuple(int(median(channel)) for channel in zip(*core))

    return {
        (x, y): block(x, y)
        for x in range(sheet.width // BLOCK)
        for y in range(sheet.height // BLOCK)
    }


def is_background(color):
    return distance(color, BACKGROUND) <= TOLERANCE


def is_floor_shadow(color):
    """On the line from the painted shadow to the background. CSS draws its own shadow."""
    span = [b - s for b, s in zip(BACKGROUND, SHADOW)]
    along = sum((c - s) * d for c, s, d in zip(color, SHADOW, span)) / sum(d * d for d in span)
    along = min(max(along, -0.4), 1)  # Below 0: a little darker, right under the belly.
    return distance(color, [s + along * d for s, d in zip(SHADOW, span)]) <= SHADOW_TOLERANCE


def components(cells):
    left = set(cells)
    while left:
        queue, found = deque([left.pop()]), []
        while queue:
            x, y = queue.popleft()
            found.append((x, y))
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    if (x + dx, y + dy) in left:
                        left.remove((x + dx, y + dy))
                        queue.append((x + dx, y + dy))
        yield found


def cut(cell):
    width, height = CELL
    # Flood from the edge, so light fur inside the outline is never reached.
    edge = [p for p in cell if p[0] in (2, width - 2) or p[1] in (2, height - 2)]
    outside = {p for p in cell if not (2 <= p[0] <= width - 2 and 2 <= p[1] <= height - 2)}
    queue = deque(edge)
    while queue:
        x, y = queue.popleft()
        if (x, y) in outside or (x, y) not in cell:
            continue
        color = cell[x, y]
        if not (is_background(color) or (y > height * 0.75 and is_floor_shadow(color))):
            continue
        outside.add((x, y))
        queue.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])
    inside = {p for p in cell if p not in outside}

    # Gaps between the legs that the flood cannot reach.
    for gap in components(
        p for p in inside if p[1] > height * 0.68 and distance(cell[p], BACKGROUND) <= GAP_TOLERANCE
    ):
        if len(gap) >= 4:
            inside -= set(gap)

    # The cat is the largest part. Whiskers float beside it and are lighter than the background,
    # the label is black. A fixed crop would cut the ears, which stand beside the label in row 2.
    parts = sorted(components(inside), key=len, reverse=True)
    left, right = min(x for x, _ in parts[0]), max(x for x, _ in parts[0])
    top = min(y for _, y in parts[0])
    keep = set(parts[0])
    for part in parts[1:]:
        near = all(left - 8 <= x <= right + 8 and y >= top for x, y in part)
        if near and all(sum(cell[p]) > sum(BACKGROUND) for p in part):
            keep |= set(part)
    return {p: cell[p] for p in keep}


def cut_beds():
    """All are the empty bed. Only the cat comes from the other pictures, so nothing can shift."""
    width, height = BED_CANVAS
    # Side by side, so they share one palette.
    row = Image.new("RGBA", (width * len(BEDS), height))
    empty = None
    for column, (source, box) in enumerate(BEDS.values()):
        # RGBa is premultiplied. Without it the black behind clear pixels darkens the edge.
        art = Image.open(Path("src/images/profile") / source).convert("RGBa")
        bed = Image.new("RGBA", BED_CANVAS)
        scaled = art.resize(BED, Image.Resampling.LANCZOS, box=box).convert("RGBA")
        bed.paste(scaled, (MARGIN, MARGIN))
        empty = empty or bed
        row.paste(empty, (column * width, 0))
        row.paste(bed.crop(CAT_ON_BED), (column * width + CAT_ON_BED[0], CAT_ON_BED[1]))
    outside = row.getchannel("A").point(lambda alpha: 255 if alpha < 128 else 0)
    colors = row.convert("RGB")
    colors.paste((0, 0, 0), mask=outside)
    flat = colors.quantize(CLEAR, Image.Quantize.MAXCOVERAGE, kmeans=4)
    flat.putpalette(flat.getpalette()[: CLEAR * 3] + [0, 0, 0])
    flat.paste(CLEAR, mask=outside)
    for column, name in enumerate(BEDS):
        path = OUT / f"{name}.png"
        bed = flat.crop((column * width, 0, (column + 1) * width, height))
        bed.save(path, transparency=CLEAR, optimize=True)
        print(f"{path.name}: {width}x{height}, {path.stat().st_size} B")


def main():
    sheet = Image.open(SHEET).convert("RGB")
    art = sample(sheet)
    OUT.mkdir(parents=True, exist_ok=True)
    cut_beds()
    for row, pose in enumerate(POSES):
        for column, side in enumerate(SIDES):
            cell = {
                (x, y): art[column * CELL[0] + x, row * CELL[1] + y]
                for x in range(CELL[0])
                for y in range(CELL[1])
            }
            cat = cut(cell)
            xs, ys = [x for x, _ in cat], [y for _, y in cat]
            width, height = max(xs) - min(xs) + 1, max(ys) - min(ys) + 1
            assert width <= CANVAS[0] and height <= CANVAS[1], (pose, side, width, height)
            # Bottom centre, so the feet stay on one line when the pose changes.
            offset = ((CANVAS[0] - width) // 2 - min(xs), CANVAS[1] - 1 - max(ys))
            sprite = Image.new("RGBA", CANVAS)
            for (x, y), color in cat.items():
                sprite.putpixel((x + offset[0], y + offset[1]), (*color, 255))
            path = OUT / f"{pose}-{side}.png"
            sprite.save(path, optimize=True)
            print(f"{path.name}: cat {width}x{height}, {1 - len(cat) / (CANVAS[0] * CANVAS[1]):.0%} transparent, {path.stat().st_size} B")


if __name__ == "__main__":
    main()
