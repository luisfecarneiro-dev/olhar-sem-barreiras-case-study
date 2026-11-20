# Olhar Sem Barreiras · Acessibilidade com HTML pré-renderizado

**Português** · [English](README.en.md)

Desenvolvi pela **07Dev** o site institucional de um projeto social de inclusão e acessibilidade. A decisão central foi manter a leitura, a navegação e o acesso aos canais oficiais disponíveis a partir do HTML, enquanto os controles de leitura são aprimoramentos carregados no navegador.

| | |
| --- | --- |
| **Meu papel** | Desenvolvimento web, arquitetura de frontend, interface responsiva e validação de acessibilidade |
| **Tecnologias do projeto** | Astro, Svelte, TypeScript, CSS e Playwright |
| **Tema para entrevista** | Arquitetura de ilhas, movimento reduzido e verificação do caminho sem JavaScript |

```mermaid
flowchart TD
    A["HTML pré-renderizado"] --> B["Leitura e navegação"]
    A --> C{"Ilha de leitura disponível?"}
    C -->|"Sim"| D["Controles de leitura"]
    C -->|"Sem JavaScript"| B
```

O código e os testes do projeto documentam controles de contraste e tamanho de texto, persistência local das preferências e respeito à redução de movimento. O alvo de engenharia foi **WCAG 2.2 AA**. A evidência apresentada tem o alcance dos cenários exercitados.

- [Arquitetura](docs/pt-br/architecture.md)
- [Decisões técnicas](docs/pt-br/decisions.md)
- [Validação e roteiro de entrevista](docs/pt-br/validation.md)

**Demonstração local.** Abra [example/index.html](example/index.html) no navegador a partir da pasta extraída. O conteúdo funciona sem JavaScript. Os controles são habilitados quando o script local carrega.

**Luís Felipe Guimarães Isaías Carneiro** · [GitHub](https://github.com/luisfecarneiro-dev) · [Aviso de autoria](NOTICE.md)
