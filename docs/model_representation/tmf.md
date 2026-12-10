# TypeScript Modelling Framework (TMF)

This project used TMF to generate our meta model's TypeScript representation. The original repository of TMF can be found here: [tripsnek/tmf](https://github.com/tripsnek/tmf)

## Decision Process

Since the relationships contained in the meta model are quite complex, i.e. the many-to-many reference between recipe and product, I considered using a tool to generate the TypeScript representation for me. This comes with many advantages:

- Type safety: Interfaces representing the Ecore classes
- Object creation: Factory for creating model instances
- Model behavior: Generated implementations of the model
- Relationship management: EList, containment and inverse-reference handling
- Reflection: Runtime access to model metadata and features
- Serialization: Conversion between model instances and JSON
- Extensibility: Custom implementations and domain logic

## Code Generation

1. Install the tripsnek/tmf package using `npm install @tripsnek/tmf`.
2. Add the .ecore file of our meta model top-level into the repository.
3. Generate TypeScript code using `npx @tripsnek/tmf cakeBaking.ecore`

## Generated Results

### Overview

TMF generated the cakeBaking/ and custom/ directories inside src/. CakeBaking/ contains the representation of our meta model consisting of three more sub-folders:

| Folder | Purpose                                            |
| :----- | :------------------------------------------------- |
| api/   | Defines the interfaces and model metadata          |
| gen/   | Implements generated model behavior                |
| impl/  | Provides concrete implementations and custom logic |

The generated custom/ folder is empty (besides the README) and can be used to extend the model. This way custom implementation won't be overwritten when regenerating the TypeScript code after modifying the meta model.

### Cake Baking Factory

Alongside the api/, gen/ and impl/ directories, TMF generates a CakeBakingFactory which implements TMF's `EFactory` interface. This factory allows:

- Creating model objects, so instantiation of model classes
- Alternatively creating objects dynamically using `create()`

The factory implements a variation of the Singleton pattern. It is also registered with TMF's package registry, which allows TMF to find the appropriate factory for a particular model package.

### Cake Baking Package

The Cake Baking package is the runtime representation of the Ecore meta model. This helps TMF understand which objects exist and how they structured and connected.

The package registry manages the registration of the model package and its factory. This makes them discoverable by TMF.

## Serialization with TJson

TMF addtionally provides functionality for converting the model objects intp JSON and reconstructing them later. This can be used for saving and reopenning cake designs and recipes.

Model objects can be serialized using the `TJson.makeJson()` command and later be deserialized with `TJson.makeEObject()` using the parsed JSON string.
