# Architecture

[Português](../pt-br/architecture.md) · [English](../../README.en.md)

## Reading path

Astro pre-renders the content and semantic structure. Document language, landmarks, heading hierarchy, a skip link, and keyboard navigation are part of the HTML layer. Contact destinations are conventional links. The main information is therefore available during a partial load or with scripts disabled.

## Reading controls

The Svelte island handles interaction and persistence. CSS applies presentation preferences. The operating system's reduced-motion setting affects how effects load and run. Readers can also pause motion from the interface. Text, contrast, and motion can be exercised independently.

```mermaid
flowchart TD
    A["Pre-rendered page"] --> B["Semantic content"]
    A --> C["Reading island"]
    C --> D["Local preferences"]
    D --> E["Reading styles"]
    F["System preference"] --> E
```

## Installation and offline access

The product includes a PWA that caches public routes. This layer depends on browser support and a previous visit to prepare the cache. The [example](../../example/index.html) isolates progressive enhancement using fictional content.
