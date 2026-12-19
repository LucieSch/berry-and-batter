# Berry & Batter Documentation Guide

This folder contains documentation for the application architecture and model
representation.

## Documentation

- [Model representation](./model_representation/tmf.md) - explains the
  TMF-generated TypeScript model, code generation, generated folders, factory
  and package registration, custom extensions, and JSON serialization.
- [Frontend services and model representation](./model_representation/frontend-services.md)
  - explains how `BakeryService` and `CakeService` form the API between the
  generated TMF model and frontend components, and how predefined component
  data and local interface definitions fit into the model.

## Model Representation

The `model_representation/` folder describes the application model and the
ways the frontend interacts with it.

The `cakeBaking.ecore` meta model is represented as TypeScript code in
`src/cakeBaking/` by the TypeScript Modelling Framework (TMF). The
[TMF documentation](./model_representation/tmf.md) describes this generated
representation, including its interfaces, generated behavior,
implementations, factory, package registry, custom extension directory, and
TJson serialization.

The [frontend service documentation](./model_representation/frontend-services.md)
describes the application-level boundary around that generated model:
`BakeryService` manages bakery-wide products and recipes, while `CakeService`
manages the cake being edited. Frontend components are intended to read service
signals and create or modify model objects through service functions. The
folder also documents the predefined component data in `src/app/data/` and the
interface definitions in `src/app/models/`.
