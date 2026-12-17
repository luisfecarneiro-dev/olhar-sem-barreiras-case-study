![Olhar Sem Barreiras · 07Dev](cover.png)

**Português** · [English](README.en.md) &nbsp; / &nbsp; [Luís Felipe Carneiro](https://github.com/luisfecarneiro-dev/luisfecarneiro-dev) · [07Dev](https://07devpagerp.com.br)

# Como manter a leitura quando o JavaScript falha?

Ao carregar a página só com HTML, o leitor já consegue chegar ao conteúdo. Na demonstração, desligue o JavaScript e percorra os links com Tab. Depois, reative os scripts e compare as opções de contraste.

![Texto e navegação disponíveis sem scripts. Com JavaScript, o leitor também ajusta o contraste.](flow-pt.gif)

[Ver sequência estática](flow-pt.png) · Ilustração com dados fictícios.

Desenvolvi pela **07Dev** o site institucional de um projeto social de inclusão e acessibilidade. A decisão central foi manter a leitura, a navegação e o acesso aos canais oficiais disponíveis a partir do HTML, enquanto os controles de leitura são aprimoramentos carregados no navegador.

| Projeto | Detalhes |
| --- | --- |
| **Meu papel** | Desenvolvimento web, arquitetura de frontend, interface responsiva e validação de acessibilidade |
| **Tecnologias do projeto** | Astro, Svelte, TypeScript, CSS e Playwright |
| **Tema para entrevista** | Arquitetura de ilhas, movimento reduzido e verificação do caminho sem JavaScript |

## Matriz de validação

| Cenário | Evidência histórica |
| --- | --- |
| Movimento reduzido | Conteúdo visível sem depender da animação de entrada |
| Contraste e tamanho | Seleção e persistência após recarregar |
| Toque | Mínimo de 44 px nos alvos exercitados |
| Largura de 320 px | Verificação de reflow descrita na documentação |

WCAG 2.2 AA foi o alvo. A avaliação completa requer testes manuais com tecnologias assistivas.

## Como funciona

### Leitura sem scripts

O servidor entrega os títulos, o texto e os links no HTML. A ilha Svelte assume apenas as preferências de leitura.

```mermaid
flowchart TD
  A["Astro"] -->|HTML| B["Conteúdo e links"]
  B --> C["Navegação por teclado"]
  B -->|JavaScript| D["Ilha Svelte"]
  D --> E["Contraste e tamanho"]
```

<details>
<summary><strong>Preferências entre visitas</strong></summary>

Se o armazenamento local estiver disponível, a escolha pode sobreviver à recarga. A leitura continua acessível quando o navegador bloqueia a gravação.

```mermaid
sequenceDiagram
  participant U as Leitor
  participant P as Página
  participant L as localStorage
  U->>P: Aumentar texto
  P-->>U: Aplicar tamanho
  opt Armazenamento disponível
    P->>L: Salvar escolha
    U->>P: Recarregar
    P->>L: Ler preferência
    L-->>P: Tamanho salvo
  end
```

</details>

<details>
<summary><strong>O que verificar à mão</strong></summary>

Este roteiro separa uma falha de navegação de uma preferência visual indisponível. Incluí a leitura com tecnologia assistiva como verificação manual complementar.

```mermaid
flowchart TD
  A["Abrir sem scripts"] --> B["Tab até o conteúdo"]
  B --> C{"Links acessíveis?"}
  C -->|Sim| D["Checar ordem com leitor de tela"]
  C -->|Não| E["Revisar marcação e foco"]
  D --> F["Ativar scripts e ampliar texto"]
```

</details>

## Documentação e demonstração

- [Arquitetura](docs/pt-br/architecture.md)
- [Decisões técnicas](docs/pt-br/decisions.md)
- [Validação e roteiro de entrevista](docs/pt-br/validation.md)

**Demonstração local.** Abra [example/index.html](example/index.html) no navegador a partir da pasta extraída. O conteúdo funciona sem JavaScript. Os controles são habilitados quando o script local carrega.

---

**Luís Felipe Guimarães Isaías Carneiro** · [07Dev](https://07devpagerp.com.br) · [Autoria e uso](NOTICE.md)

Outros estudos · [NexoLumi CRM](https://github.com/luisfecarneiro-dev/nexolumi-engineering-study-case) · [Capivara Lanches](https://github.com/luisfecarneiro-dev/capivara-commerce-engineering-case-study) · [Take Burguer & João Gastrobar](https://github.com/luisfecarneiro-dev/take-joao-case-study) · [Glamour Acessórios](https://github.com/luisfecarneiro-dev/glamour-acessorios-case-study)
