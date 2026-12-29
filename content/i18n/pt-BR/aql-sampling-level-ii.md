---
title: Amostragem AQL de confecção: Nível Geral de Inspeção II
description: Use o Nível Geral de Inspeção II, AQL 2.5 para defeitos maiores e 4.0 para defeitos menores, para saber quantas peças inspecionar e os números de aceitar / rejeitar. Explica a letra, a regra da seta e que a ISO 2859-1:2026 já foi publicada.
---
**A redação mais comum na inspeção de confecção é: Nível Geral de Inspeção II, amostragem simples normal, defeitos maiores AQL 2.5, defeitos menores AQL 4.0, e defeitos críticos em geral combinados como aceitar 0.** Quantas peças inspecionar não é definido pelo AQL. É definido pela letra à qual o tamanho do lote corresponde. O AQL só muda o número de aceitação (Ac) e o de rejeição (Re) daquela amostra.

> A consulta e a calculadora desta página seguem as tabelas de amostragem simples normal da ISO 2859-1:**1999** / ANSI/ASQ Z1.4-2003 (R2018), de uso amplo, e listam só o Nível Geral II, AQL 2.5 e 4.0. Isto não é a norma completa. A ISO 2859-1:**2026** foi publicada em 2026-01-22 (terceira edição, com atualizações de skip-lot). Use a edição citada no contrato. A decisão no chão de fábrica segue o manual do comprador e a norma oficial, não só esta página.

{{calc:aql}}

## O que o AQL é, e o que não é

AQL (Acceptance Quality Limit) é um parâmetro do plano de amostragem: a pior qualidade média do processo ainda tratada como aceitável quando os lotes são apresentados em sequência. **Não** significa “este lote pode ter 2.5% de defeitos”, e não é uma porcentagem de amostragem.

Para um lote de 5.000 peças, Nível II, AQL 2.5, inspecione 200 peças. Defeitos maiores: aceitar com 10 ou menos, rejeitar a partir de 11. Passar na amostra ainda não prova que o lote inteiro está abaixo de 2.5% de defeito.

## Como consultar: três passos

1. Use o tamanho do lote e o nível de inspeção para achar a **letra da amostra** (A, B, C…Q). Confecção costuma usar o Nível Geral II.
2. A letra corresponde ao tamanho de amostra da tabela. Por exemplo L é 200 peças, K é 125, J é 80.
3. Na mesma linha, leia o AQL combinado para obter Ac / Re. Defeitos ≤ Ac aceitam; ≥ Re rejeitam. Na amostragem simples normal, Re costuma ser Ac + 1.

A mesma amostra é vista para crítico, maior e menor. Se qualquer classe chegar à rejeição, o lote falha. As regras de classe seguem o manual do comprador. Este site não toma a decisão.

## Consulta da letra (Nível Geral II)

Faixas de lote, letras e o tamanho de amostra **da tabela** para o Nível II. Se a célula do AQL for uma seta, o tamanho real da amostra vai para a linha apontada (próxima seção).

| Tamanho do lote (pçs) | Letra | Amostra da tabela |
| --- | --- | --- |
| 2–8 | A | 2 |
| 9–15 | B | 3 |
| 16–25 | C | 5 |
| 26–50 | D | 8 |
| 51–90 | E | 13 |
| 91–150 | F | 20 |
| 151–280 | G | 32 |
| 281–500 | H | 50 |
| 501–1,200 | J | 80 |
| 1,201–3,200 | K | 125 |
| 3,201–10,000 | L | 200 |
| 10,001–35,000 | M | 315 |
| 35,001–150,000 | N | 500 |
| 150,001–500,000 | P | 800 |
| 500,001 ou mais | Q | 1,250 |

## Regra da seta (lote pequeno é fácil de errar)

Algumas células “letra × AQL” da tabela principal não são números. São setas para cima ou para baixo:

- **Seta para baixo**: use a primeira linha abaixo, naquela coluna, que tenha Ac/Re, e mude o tamanho da amostra junto (em geral inspeciona mais).
- **Seta para cima**: use a primeira linha acima que tenha Ac/Re (em geral inspeciona menos).
- Se o novo tamanho da amostra for ≥ o lote, passe para **inspeção 100%**.

Por isso não dá para decorar “letra E sempre inspeciona 13”. No AQL 2.5, letra E (lote 51–90) é seta para baixo, então o plano vai para a letra F: 20 peças, Ac 1 / Re 2.

A calculadora deste site já aplica as setas das colunas 2.5 e 4.0. Outros AQLs, inspeção severa ou reduzida e amostragem dupla não estão nesta página.

## Resultados comuns de confecção (setas já aplicadas)

Nível Geral II, amostragem simples normal. Defeitos críticos não estão na tabela. A maioria dos pedidos combina à parte aceitar 0 (um crítico na mesma amostra rejeita o lote).

| Tamanho do lote (pçs) | Letra | Amostra AQL 2.5 (maior) | Amostra AQL 4.0 (menor) |
| --- | --- | --- | --- |
| 2–8 | A | 5 pçs, Ac 0 / Re 1 (↓C; 100% se o lote for menor) | 3 pçs, Ac 0 / Re 1 (↓B; 100% se o lote for menor) |
| 9–15 | B | 5 pçs, Ac 0 / Re 1 (↓C) | 3 pçs, Ac 0 / Re 1 |
| 16–25 | C | 5 pçs, Ac 0 / Re 1 | 3 pçs, Ac 0 / Re 1 (↑B) |
| 26–50 | D | 5 pçs, Ac 0 / Re 1 (↑C) | 13 pçs, Ac 1 / Re 2 (↓E) |
| 51–90 | E | 20 pçs, Ac 1 / Re 2 (↓F) | 13 pçs, Ac 1 / Re 2 |
| 91–150 | F | 20 pçs, Ac 1 / Re 2 | 20 pçs, Ac 2 / Re 3 |
| 151–280 | G | 32 pçs, Ac 2 / Re 3 | 32 pçs, Ac 3 / Re 4 |
| 281–500 | H | 50 pçs, Ac 3 / Re 4 | 50 pçs, Ac 5 / Re 6 |
| 501–1,200 | J | 80 pçs, Ac 5 / Re 6 | 80 pçs, Ac 7 / Re 8 |
| 1,201–3,200 | K | 125 pçs, Ac 7 / Re 8 | 125 pçs, Ac 10 / Re 11 |
| 3,201–10,000 | L | 200 pçs, Ac 10 / Re 11 | 200 pçs, Ac 14 / Re 15 |
| 10,001–35,000 | M | 315 pçs, Ac 14 / Re 15 | 315 pçs, Ac 21 / Re 22 |
| 35,001–150,000 | N | 500 pçs, Ac 21 / Re 22 | 315 pçs, Ac 21 / Re 22 (↑M) |
| 150,001 ou mais | P/Q | 500 pçs, Ac 21 / Re 22 (↑N) | 315 pçs, Ac 21 / Re 22 (↑M) |

## Dois exemplos

**3.000 blusas** (cai em 1.201–3.200) → letra K. Inspecione 125 peças da mesma amostra: maior AQL 2.5 é Ac 7 / Re 8; menor AQL 4.0 é Ac 10 / Re 11. Se maior tiver 7 e menor tiver 11, o menor já chegou à rejeição, então o lote falha.

**5.000 peças** (cai em 3.201–10.000) → letra L, inspecione 200: AQL 2.5 é Ac 10 / Re 11; AQL 4.0 é Ac 14 / Re 15.

## Três nomes, a mesma família de tabela

- **ISO 2859-1**: a norma internacional. A edição de 1999 (com emendas posteriores) era a mais citada em pedidos de confecção. A terceira edição de 2026 já foi publicada.
- **ANSI/ASQ Z1.4-2003 (R2018)**: a norma nacional dos EUA, edição de 2003 reafirmada em 2018. Letras, tamanhos de amostra e Ac/Re da amostragem simples normal coincidem com a ISO 2859-1:1999. As regras de troca para inspeção severa ou reduzida podem diferir, então o pedido deve dizer qual livro.
- **MIL-STD-105E**: norma militar dos EUA já retirada, ancestral das duas acima. Se um pedido antigo ainda cita 105E, confirme com o comprador qual norma atual usar.

A GB/T 2828.1 da China é a versão correspondente da mesma família de amostragem por atributos. Se o pedido citar GB/T, use o texto original daquela edição.

## Observações

- Os níveis I e III, e os níveis especiais S-1 a S-4, usam outras letras. Esta calculadora não cobre isso.
- Inspeção severa, reduzida, amostragem dupla ou múltipla e skip-lot (um tema da edição de 2026) ficam fora desta página.
- A amostragem deve ser aleatória e cobrir todas as caixas, cores e tamanhos. Esta página só responde “quantas peças, e quantos defeitos reprovam”.
