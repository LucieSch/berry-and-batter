# Cake Editor Components

The cake editor is a standalone Angular component tree available at the
`/cake-editor` route. `CakeEditor` composes the component chooser, cake preview,
and tier list. The editor components use `BakeryService` for the available
predefined products and `CakeService` for changes to the cake model.

For the rendering scene and SVG asset pipeline used by the preview, see
[Cake rendering](./rendering.md). For service and model details, see
[Frontend services and model representation](../model_representation/frontend-services.md).

## Component tree

```text
CakeEditor
├── ComponentView
│   └── ComponentCard
├── CakePreview
│   └── SvgRenderer
└── TierConfigurator
    └── TierConfigurationView
```

## Component responsibilities

### `CakeEditor`

[`CakeEditor`](../../src/app/components/cake-editor/cake-editor/cake-editor.ts)
is the page-level composition component. It displays the cake name and tier
count and contains the component chooser, live preview, and tier configurator.
It stores the selected tier and passes it to `ComponentView`; tier selection
comes from `TierConfigurator`.

When there is no current cake, `TierConfigurator` creates one during its
initialization. The page template also displays a cake-name input and the
“Save draft” and “Generate Recipe” buttons.

### `ComponentView` and `ComponentCard`

[`ComponentView`](../../src/app/components/cake-editor/component-view/component-view.ts)
switches among the predefined sponges, fillings, covers, and decorations. It
reads those lists from `BakeryService` and shows cards only when a tier is
selected.

[`ComponentCard`](../../src/app/components/cake-editor/component-view/component-card/component-card.ts)
shows one product and emits an add or remove event when clicked. The chooser
handles those events by calling `CakeService`. `CakeService` copies a product
before adding it to a tier, so adding it does not move the original predefined
product out of the bakery. A tier has one cover; adding another cover replaces
the current one. Sponges, fillings, and decorations are collections. See
[CakeService](../model_representation/frontend-services.md#cakeservice) for the
model operations.

### `TierConfigurator` and `TierConfigurationView`

[`TierConfigurator`](../../src/app/components/cake-editor/tier-configurator/tier-configurator.ts)
lists the cake's tiers, emits the selected tier, and provides controls to add or
remove tiers. A newly created cake and each added tier start with a copy of the
first predefined sponge. The configurator prevents removal of the last
remaining tier.

[`TierConfigurationView`](../../src/app/components/cake-editor/tier-configurator/tier-configuration-view/tier-configuration-view.ts)
shows a tier's name and the names of its sponges, fillings, decorations, and
cover, when present. It reads `cakeRevision` so that changes made through
`CakeService` refresh the displayed summary.

### `CakePreview` and `SvgRenderer`

[`CakePreview`](../../src/app/components/cake-editor/cake-preview/cake-preview.ts)
asks `CakeRenderingService` to build a scene from the current cake and displays
the scene using `SvgRenderer`. Decorations can be selected, moved, resized
proportionally, and rotated in the preview. These transforms are held in the
preview component's local state; they do not update the cake model.

[`SvgRenderer`](../../src/app/components/cake-editor/cake-preview/svg-renderer/svg-renderer.ts)
loads an SVG asset and places its content inside the scene at the supplied
bounds. See [Cake rendering](./rendering.md) for the details of asset loading
and styling.
