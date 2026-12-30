# Especificação (v1 aprovada)

## Problema
O "Realçar tudo" do Firefox é discreto. Em páginas com muitas postagens, é difícil ver onde a palavra está.

## Requisitos da v1
1. Ctrl+Shift+F abre o painel; Esc fecha e remove todas as marcas.
2. A busca ignora maiúsculas, minúsculas e acentos ("voce" encontra "você").
3. Todas as ocorrências visíveis recebem destaque forte; a atual se distingue das demais.
4. O painel mostra o total e uma lista com o trecho ao redor de cada ocorrência.
5. Clicar em um item, ou usar Enter e Shift+Enter, rola até a ocorrência.
6. Conteúdo carregado depois da busca entra na lista automaticamente.

## Critérios de aceite
- Dada uma palavra presente 3 vezes, o total mostrado é 3.
- Ocorrência dentro de uma área com rolagem própria fica visível ao ser selecionada.
- Postagem adicionada à página aparece na lista em até 1 segundo.
- Depois de fechar, a página volta ao estado original, exceto a posição da rolagem.

- Palavra no fim de um bloco de texto mais alto que a tela fica centralizada ao ser selecionada.

## Fora da v1
Várias palavras, expressões regulares, PDF, iframes, Chrome, Edge e Android.

## Para a v2
- Encontrar palavra dividida por formatação.
- Botão para carregar mais postagens.
