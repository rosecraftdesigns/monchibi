from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._n_a_m_e import NameRecord
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen

SOURCE = "node_modules/@fontsource/fraunces/files/fraunces-latin-900-normal.woff2"
TARGET = "public/brand/mosslight-display.woff2"

font = TTFont(SOURCE)
glyf = font["glyf"]

# Mosslight Display is a compact, softer display cut: widen the round forms,
# compress the cap height slightly, and preserve sturdy storybook serifs.
for name in font.getGlyphOrder():
    glyph_set = font.getGlyphSet()
    pen = TTGlyphPen(glyph_set)
    transform = TransformPen(pen, (1.035, 0, 0, 0.965, 0, 16))
    glyph_set[name].draw(transform)
    glyf[name] = pen.glyph()

for metric_name in ("hmtx",):
    metrics = font[metric_name].metrics
    for name, (advance, left) in metrics.items():
        metrics[name] = (round(advance * 1.025), left)

names = font["name"]
replacements = {
    1: "Mosslight Display",
    2: "Black",
    3: "MosslightDisplay-Black-1.0",
    4: "Mosslight Display Black",
    6: "MosslightDisplay-Black",
}
for record in names.names:
    if record.nameID in replacements:
        record.string = replacements[record.nameID].encode("utf-16-be")

font.flavor = "woff2"
font.save(TARGET)
