# Validação e roteiro de entrevista

[Português](../../README.md) · [English](../en/validation.md)

## Evidência do projeto

| Cenário | Evidência disponível |
| --- | --- |
| Movimento reduzido do sistema | Teste de navegador verifica conteúdo visível sem depender do efeito de entrada e desativação da animação prevista no cenário. |
| Contraste e tamanho de texto | Teste exercita seleção, estado anunciado e persistência após recarregar. |
| Área acionável por toque | Teste registra um mínimo de 44 px para os alvos exercitados. |
| Varredura automática e reflow | A documentação do projeto descreve axe-core e verificações a 320 px e com fonte ampliada. |

**Proveniência.** Consultei o README, o guia de implantação e os cenários Playwright do projeto para o recorte de 20/11/2026. As verificações do produto são registros históricos. O alvo WCAG 2.2 AA demanda avaliação mais ampla, incluindo verificações manuais com tecnologias assistivas.

## Demonstração do pacote

Abra [o exemplo](../../example/index.html). Percorra a página pelo teclado, aumente o texto, alterne o contraste, pause o movimento e recarregue. Em um navegador com JavaScript bloqueado, confirme que o conteúdo e os links internos seguem disponíveis. O exemplo usa o armazenamento local opcional do navegador e três arquivos estáticos, com zero dependências externas.

## Em uma entrevista

1. Mostre o caminho de leitura com JavaScript desligado.
2. Explique como uma ilha muda o estado visual sem assumir a responsabilidade pela navegação.
3. Descreva o que o teste automatizado confirma e o que você verificaria com leitor de tela e ampliação.
