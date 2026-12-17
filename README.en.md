![Olhar Sem Barreiras · 07Dev](cover.png)

[Português](README.md) · **English** &nbsp; / &nbsp; [Luís Felipe Carneiro](https://github.com/luisfecarneiro-dev/luisfecarneiro-dev/blob/main/README.en.md) · [07Dev](https://07devpagerp.com.br)

# How can readers use the page if JavaScript fails?

HTML alone lets readers reach the content. In the demo, disable JavaScript and tab through the links. Then re-enable scripts and compare contrast options.

![Text and navigation work without scripts. JavaScript adds contrast controls.](flow-en.gif)

[View still image](flow-en.png) · Illustration with synthetic data.

I developed the institutional website for a social inclusion and accessibility initiative through **07Dev**. The central design choice was to keep reading, navigation, and access to official channels available through HTML, with reading controls as enhancements loaded in the browser.

| Project | Details |
| --- | --- |
| **My role** | Web development, frontend architecture, responsive UI, and accessibility validation |
| **Project technologies** | Astro, Svelte, TypeScript, CSS, and Playwright |
| **Interview topic** | Islands architecture, reduced motion, and verifying the experience without JavaScript |

## Validation matrix

| Scenario | Historical evidence |
| --- | --- |
| Reduced motion | Content visible without the entrance animation |
| Contrast and size | Selection persists after reload |
| Touch | At least 44 px for the tested targets |
| 320 px width | Reflow check described in project documentation |

WCAG 2.2 AA was the target. A complete assessment requires manual assistive technology testing.

## How it works

### Reading without scripts

The server delivers headings, text and links in HTML. The Svelte island handles reading preferences.

```mermaid
flowchart TD
  A["Astro"] -->|HTML| B["Content and links"]
  B --> C["Keyboard navigation"]
  B -->|JavaScript| D["Svelte island"]
  D --> E["Contrast and size"]
```

<details>
<summary><strong>Preferences across visits</strong></summary>

When storage is available, settings can survive a reload. Readers can still use the page if the browser blocks storage.

```mermaid
sequenceDiagram
  participant U as Reader
  participant P as Page
  participant L as localStorage
  U->>P: Enlarge text
  P-->>U: Apply size
  opt Storage available
    P->>L: Store preference
    U->>P: Reload
    P->>L: Read preference
    L-->>P: Saved size
  end
```

</details>

<details>
<summary><strong>What to check manually</strong></summary>

This checklist distinguishes a navigation failure from an unavailable preference. Assistive technology testing is a separate manual step.

```mermaid
flowchart TD
  A["Open without scripts"] --> B["Tab to content"]
  B --> C{"Can you reach the links?"}
  C -->|Yes| D["Check order with a screen reader"]
  C -->|No| E["Review markup and focus"]
  D --> F["Enable scripts and enlarge text"]
```

</details>

## Documentation and demo

- [Architecture](docs/en/architecture.md)
- [Technical decisions](docs/en/decisions.md)
- [Validation and interview walkthrough](docs/en/validation.md)

**Local demo.** Open [example/index.html](example/index.html) in a browser from the extracted folder. The content works without JavaScript. The controls appear when the local script loads.

---

**Luís Felipe Guimarães Isaías Carneiro** · [07Dev](https://07devpagerp.com.br) · [Authorship and use](NOTICE.md)

More case studies · [NexoLumi CRM](https://github.com/luisfecarneiro-dev/nexolumi-engineering-study-case/blob/main/README.en.md) · [Capivara Lanches](https://github.com/luisfecarneiro-dev/capivara-commerce-engineering-case-study/blob/main/README.en.md) · [Take Burguer & João Gastrobar](https://github.com/luisfecarneiro-dev/take-joao-case-study/blob/main/README.en.md) · [Glamour Acessórios](https://github.com/luisfecarneiro-dev/glamour-acessorios-case-study/blob/main/README.en.md)
