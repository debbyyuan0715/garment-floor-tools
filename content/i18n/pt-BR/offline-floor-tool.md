---
title: Ferramentas de Chão de Fábrica (offline)
description: Um arquivo HTML para o trabalho offline: balanceamento de linha, produção por hora, inspeção AQL, estoque de rolos e backup local. Os dados ficam no navegador e não são enviados.
---
**Abra [Ferramentas de Chão de Fábrica (offline)](/offline/)** para usar balanceamento de linha, produção por hora, inspeção AQL, estoque de rolos e backup no navegador. A ferramenta inteira é um arquivo HTML. Estilos e scripts ficam dentro da página. Depois da primeira abertura, pode ser usada offline. Os dados ficam no navegador deste aparelho e não são enviados.

## O que esta ferramenta faz

- **Balanceamento de linha**: informe o tempo do turno, a meta diária e o SAM de cada posto, ache o gargalo e desenhe o gráfico de pitch.
- **Produção por hora**: registre a produção real e o número de defeitos por faixa, mostre atingimento, eficiência e a luz, e exporte CSV.
- **Inspeção AQL**: consulte o tamanho da amostra e os números de aceitar / rejeitar a partir do lote, toque os defeitos no chão, obtenha PASS / FAIL e imprima o relatório.
- **Estoque de rolos**: registre o número do rolo, o lote de tingimento, jardas ou metros e o local. Aceita leitura e impressão de etiqueta QR.
- **Backup / termos**: exporte os registros locais em JSON, ou importe um backup anterior. Inclui termos comuns do chão de fábrica.

## Como usar

- Abra a [página da ferramenta offline](/offline/) no celular ou no computador. A mesma ferramenta também abre em `/offline/index.html`.
- Depois do primeiro carregamento, adicione esta página à tela inicial ou aos favoritos. Depois ela abre sem rede.
- Antes de trocar de aparelho ou limpar os dados do navegador, exporte o JSON em “Backup / termos”.

> Os números de amostragem são para consulta no chão de fábrica, não uma decisão de inspeção. Vale a edição da norma citada no contrato e no manual do comprador. A ISO 2859-1:2026 já foi publicada; se o pedido citar essa edição, confira o texto original. Este site não contém dados internos de fábrica.

## Diferença para as outras páginas

O [conversor de GSM](/tools/gsm-oz-converter/) e as [notas de amostragem AQL](/qc/aql-sampling-level-ii/) deste site são páginas de explicação com fontes que dá para conferir. A versão offline junta vários trabalhos do chão em uma ferramenta local, para quando a linha não tem rede. As duas usam só fórmulas públicas e prática comum do setor. Nenhuma substitui o texto oficial da norma.
