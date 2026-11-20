# Technical decisions

[Português](../pt-br/decisions.md) · [English](../../README.en.md)

| Decision | Alternative considered in this study | Consequence |
| --- | --- | --- |
| Pre-render content pages | Render the whole page after client startup | Less reliance on browser execution. The team needs to maintain content and routes within the build process. |
| Keep preferences in one island | Hydrate the entire layout | Interaction has a small boundary. The team needs to test hydration and visual synchronization independently of link navigation. |
| Respect system reduced motion and offer an on-page pause | Rely only on a manual control | Readers start with their system preference. Styles, effect loading, and local choice need to be tested together. |

The alternatives illustrate the engineering cost of each choice. The project records support the implemented approaches.

## Local example boundaries

The example uses native HTML, CSS, and JavaScript to make the design choice visible. Controls appear after initialization. The script uses predefined states and updates attributes and text with DOM APIs. Navigation remains available if browser storage is blocked.
