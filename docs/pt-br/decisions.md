# Decisões técnicas

[Português](../../README.md) · [English](../en/decisions.md)

| Decisão | Alternativa considerada no estudo | Consequência |
| --- | --- | --- |
| Pré-renderizar páginas de conteúdo | Renderizar a página inteira após a inicialização no cliente | Menos dependência de execução no navegador. A equipe precisa manter o conteúdo e as rotas no processo de build. |
| Concentrar preferências em uma ilha | Hidratar todo o layout | A interação tem uma fronteira pequena. A equipe precisa testar hidratação e sincronização visual separadamente da navegação por links. |
| Respeitar movimento reduzido do sistema e oferecer pausa na página | Depender apenas de um controle manual | O visitante começa com sua preferência do sistema aplicada. É preciso validar a interação entre estilos, carregamento do efeito e escolha local. |

As alternativas acima ilustram o custo técnico de cada escolha. Os registros consultados sustentam as opções implementadas.

## Limites do exemplo local

O exemplo usa HTML, CSS e JavaScript nativos para deixar a decisão visível. Os controles só aparecem após inicialização. O script usa estados previamente definidos e atualiza atributos e texto por APIs do DOM. A navegação permanece disponível se o armazenamento do navegador estiver bloqueado.
