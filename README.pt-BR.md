# Ferramentas de Chão de Fábrica

**Ferramentas de chão de fábrica que funcionam offline.** Idiomas: chinês tradicional, English, Bahasa Indonesia, japonês e português do Brasil. O idioma segue o navegador, e a escolha fica guardada no aparelho.

- Site: https://debbyyuan0715.github.io/garment-floor-tools/
- Ferramenta offline em um arquivo: https://debbyyuan0715.github.io/garment-floor-tools/offline/
- Licença: [MIT](./LICENSE)

Outros idiomas: [English](./README.md) · [繁體中文](./README.zh-Hant.md) · [Bahasa Indonesia](./README.id.md) · [日本語](./README.ja.md)

## Por que existe

Fábricas de confecção pequenas e médias muitas vezes têm Wi-Fi fraco no chão. Supervisores, qualidade e líderes de linha ainda usam tabelas impressas, calculadora e mensagens, muitas vezes com idiomas diferentes entre gestores e a linha.

Este repositório troca planilhas frágeis por:

- Um site estático de consulta, gerado com `python3 build.py` (sem pip install).
- Um único arquivo HTML, `assets/offline/index.html`, que funciona sem rede depois de aberto. Os registros ficam no `localStorage` do navegador.

Não carrega fontes externas. O arquivo offline não faz pedidos de rede. O site de consulta publicado mantém a tag de analytics que já existia; a ferramenta offline não tem essa tag.

## Ferramentas offline

1. **Balanceamento da linha de costura** — tempo do turno, meta diária, SAM e operadores. Mostra takt, gargalo, capacidade, eficiência de balanceamento e gráfico de pitch.
2. **Quadro de produção por hora** — produção por hora, defeitos, atingimento, eficiência e exportação CSV.
3. **Checagem AQL de peça pronta** — amostragem simples normal ANSI/ASQ Z1.4 / ISO 2859-1, contagem de defeitos, PASS/FAIL e relatório para imprimir.
4. **Estoque de rolos e aviamentos** — rolo, lote de tingimento, jardas ou metros, local, etiquetas QR, leitura ou colagem.
5. **Backup e termos** — backup/restauração em JSON e lista de termos em cinco idiomas.

## Gerar e conferir

```bash
python3 build.py check
python3 build.py --prod
python3 tests/test_calcs.py
```

O arquivo offline é copiado sem alteração para `public/offline/index.html`.

## Normas

As tabelas de amostragem seguem a ANSI/ASQ Z1.4-2003 (R2018) e a amostragem simples normal da ISO 2859-1. Sempre confira a edição citada no pedido. A ISO 2859-1:2026 foi publicada em 2026-01-22.

A gramatura usa a jarda internacional e a libra avoirdupois exatas de 1959.

Este projeto não contém dados internos de fábrica, nomes de comprador ou taxas internas.
