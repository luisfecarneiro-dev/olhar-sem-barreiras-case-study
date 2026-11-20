# Arquitetura

[Português](../../README.md) · [English](../en/architecture.md)

## Caminho de leitura

O Astro pré-renderiza o conteúdo e a estrutura semântica. Idioma do documento, regiões da página, hierarquia de títulos, link para pular ao conteúdo e navegação por teclado fazem parte da camada HTML. Os destinos de contato são links convencionais. Assim, a informação principal fica disponível durante carregamento incompleto ou com scripts desativados.

## Controles de leitura

A ilha Svelte concentra interação e persistência. O CSS aplica as preferências na apresentação. A preferência de reduzir movimento do sistema afeta o carregamento e a execução dos efeitos. A pessoa também pode pausar movimentos pela interface. Texto, contraste e movimento podem ser exercitados de forma independente.

```mermaid
flowchart TD
    A["Página pré-renderizada"] --> B["Conteúdo semântico"]
    A --> C["Ilha de leitura"]
    C --> D["Preferências locais"]
    D --> E["Estilos de leitura"]
    F["Preferência do sistema"] --> E
```

## Instalação e acesso offline

O produto inclui uma PWA com cache para rotas públicas. Essa camada depende do navegador e de uma visita anterior para preparar o cache. O [exemplo](../../example/index.html) isola apenas o comportamento de melhoria progressiva. Ele usa dados e conteúdo fictícios.
