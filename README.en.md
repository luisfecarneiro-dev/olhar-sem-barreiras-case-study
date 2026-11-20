# Olhar Sem Barreiras · Accessibility with pre-rendered HTML

[Português](README.md) · **English**

I developed the institutional website for a social inclusion and accessibility initiative through **07Dev**. The central design choice was to keep reading, navigation, and access to official channels available through HTML, with reading controls as enhancements loaded in the browser.

| | |
| --- | --- |
| **My role** | Web development, frontend architecture, responsive UI, and accessibility validation |
| **Project technologies** | Astro, Svelte, TypeScript, CSS, and Playwright |
| **Interview topic** | Islands architecture, reduced motion, and verifying the experience without JavaScript |

```mermaid
flowchart TD
    A["Pre-rendered HTML"] --> B["Reading and navigation"]
    A --> C{"Reading island available?"}
    C -->|"Yes"| D["Reading controls"]
    C -->|"Without JavaScript"| B
```

The project code and tests document contrast and text-size controls, local preference persistence, and reduced-motion support. **WCAG 2.2 AA** was the engineering target. The evidence covers the scenarios that were exercised.

- [Architecture](docs/en/architecture.md)
- [Technical decisions](docs/en/decisions.md)
- [Validation and interview walkthrough](docs/en/validation.md)

**Local demo.** Open [example/index.html](example/index.html) in a browser from the extracted folder. The content works without JavaScript. The controls appear when the local script loads.

**Luís Felipe Guimarães Isaías Carneiro** · [GitHub](https://github.com/luisfecarneiro-dev) · [Authorship notice](NOTICE.md)
