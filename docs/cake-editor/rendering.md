# Cake Rendering

The cake preview is built from the current model by `CakeRenderingService`.
That service creates a `CakeRenderScene`, a fixed-size scene of positioned
elements; `CakePreview` and `SvgRenderer` turn those elements into SVG in the
browser.

## Scene model and layout

[`CakeRenderScene`](../../src/app/models/cake-rendering.ts) contains a width, a
height, and an ordered list of render elements. The service currently uses a
500 by 500 scene. Structure elements carry an asset URL, bounds, and material
colors. Decoration elements additionally refer to the `Decoration` model object
so the preview can track a selected decoration.

[`CakeRenderingService.buildScene`](../../src/app/services/cake-rendering-service.ts)
returns an empty scene when no cake is present. Otherwise it walks the cake's
tiers in collection order, placing the first tier at the bottom of the scene
and subsequent tiers above it. Tiers without a sponge are skipped. Sponge
geometry currently uses fixed visual dimensions; the sponge model's diameter
does not determine the rendered width.

For each tier, the service:

1. Adds the sponge side, bottom detail, and top for each sponge.
2. Adds filling elements between sponge layers in list order. The filling
   sequence is distributed across the sponge positions; any additional
   fillings are placed at the top sponge position.
3. Adds the cover side, bottom detail, and top when the tier has a cover.
4. Adds recognized decorations after the cake structures have been assembled.

The ordered element list is also the SVG paint order. Decorations are therefore
drawn after the cake structures.

## Assets and colors

The structure SVGs are in `public/assets/svg/structure/`; decoration SVGs are
in `public/assets/svg/decoration/`. `CakeRenderingService` maps structure
elements to those asset paths. Decoration model names are matched against a
fixed map (`Chocolate Shavings`, `Fresh Strawberries`, `Fresh Raspberries`, and
`Fondant Flowers`). A decoration with another name has no matching asset and
is omitted from the scene.

[`CAKE_COLORS`](../../src/app/data/rendering/cake-colors.ts) maps sponge,
filling, and cover names to top, side, and detail colors. The keys must match
the corresponding product names used by the renderer. When adding a new
rendered sponge, filling, or cover, add its color entry as well as ensuring its
SVG asset uses the appropriate `--top-color`, `--side-color`, and/or
`--detail-color` CSS custom properties. For a new decoration, add its asset and
dimensions to the decoration map in `CakeRenderingService`.

`SvgRenderer` fetches each asset as text, reads the root SVG's `viewBox` and
child markup, then draws that markup in a nested SVG at the scene element's
bounds. The structure SVGs use the CSS custom properties supplied by the
renderer for material colors. Decorations use the colors already present in
their SVG assets. Since `SafeHtmlPipe` bypasses Angular's HTML sanitization for
the loaded SVG markup, these asset URLs should refer only to trusted,
repository-controlled SVG files.

## Preview interactions

`CakePreview` converts pointer coordinates from the displayed SVG into scene
coordinates. A decoration can be dragged to move it; selecting it displays a
selection outline, a rotation handle, and a resize handle. Resizing keeps the
decoration's center fixed and preserves its aspect ratio. Rotation is around
the decoration's center. Pressing elsewhere in the document clears the
selection.

The transform map belongs to the `CakePreview` component and is not written
back to `CakeService` or the model. Reloading the editor therefore does not
restore those visual transforms from the cake model.
