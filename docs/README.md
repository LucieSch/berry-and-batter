# Berry & Batter Documentation Guide

This folder documents the application model, frontend services, cake editor,
and cake preview rendering.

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

## Where to start

For the generated model, start with [TMF model](./model_representation/tmf.md).
For the service boundary between that model and the UI, read [Frontend services
and model representation](./model_representation/frontend-services.md). For
the cake editor UI, read [Editor components](./cake-editor/components.md), then
follow its link to [Cake rendering](./cake-editor/rendering.md) for the preview
pipeline.
