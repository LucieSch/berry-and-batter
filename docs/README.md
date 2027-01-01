# Berry & Batter Documentation Guide

This folder documents the application model, frontend services, cake and
recipe editors, and cake preview rendering.

## Documentation

### Model representation

- [TMF model](./model_representation/tmf.md) explains the TypeScript Modelling
  Framework-generated model, code generation, generated folders, factory and
  package registration, custom extensions, and JSON serialization.
- [Frontend services and model representation](./model_representation/frontend-services.md)
  describes how `BakeryService` and `CakeService` expose the generated model to
  the frontend, and how predefined component data and local interfaces fit
  into that model.

### Cake editor

- [Editor components](./cake-editor/components.md) describes the Angular
  component tree, each component's responsibility, and how tier selection and
  component changes flow through the editor.
- [Cake rendering](./cake-editor/rendering.md) describes how a cake model
  becomes a render scene and how the SVG assets, colors, and preview
  interactions are applied.

### Recipe editor

- [Editor components](./recipe-editor/components.md) describes the recipe
  editor component tree, its editing interactions, and how it is reached from
  the cake editor.
- [Recipe generation service](./recipe-editor/recipe-generator-service.md)
  documents how a cake's component recipes are combined into an editable
  recipe and how edits update the generated result.

## Where to start

For the generated model, start with [TMF model](./model_representation/tmf.md).
For the service boundary between that model and the UI, read [Frontend services
and model representation](./model_representation/frontend-services.md). For
the cake editor UI, read [Editor components](./cake-editor/components.md), then
follow its link to [Cake rendering](./cake-editor/rendering.md) for the preview
pipeline. For recipe editing, read [Recipe editor components](./recipe-editor/components.md)
and [Recipe generation service](./recipe-editor/recipe-generator-service.md).
