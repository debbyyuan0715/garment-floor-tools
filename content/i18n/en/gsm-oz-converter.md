---
title: Fabric weight conversion: GSM and oz/yd²
description: Convert fabric weight between metric GSM (g/m²) and ounces per square yard. The factor comes from the exact international yard and avoirdupois ounce, with a round-cutter sample calculation.
---
**Divide GSM by 33.90575 to get oz/yd²; multiply to go back.** This number is not a rule of thumb. It is 1 avoirdupois ounce divided by the metric area of 1 square yard. A US buyer writing 6 oz fabric is not the same weight as 200 GSM on a factory sheet: 6 oz/yd² is 203.4 g/m².

{{calc:gsm-oz}}

## Where the formula comes from

From 1 July 1959, US and Commonwealth standards laboratories used the same definitions (published in 24 FR 5348):

- 1 yard = 0.9144 metre (exact)
- 1 pound (avoirdupois) = 0.45359237 kilogram (exact)

Therefore:

- 1 ounce = 1/16 pound = 28.349523125 g (exact)
- 1 square yard = 0.9144 × 0.9144 = 0.83612736 m² (exact)
- 1 oz/yd² = 28.349523125 ÷ 0.83612736 ≈ **33.905747 g/m²**

NIST SP 811 Appendix B.8 lists the quantity as 1 oz/yd² = 3.390575×10⁻² kg/m², which is 33.90575 g/m² rounded to the digits in that table. This site’s calculator uses the exact ratio and shows GSM to 0.1 g/m² and ounce weight to 0.01 oz/yd².

> Do not mix oz/yd² (weight per unit area) with “ounces per yard of fabric” (which also needs the width). The second is linear-yard weight. This page does not calculate it.

## Common weight table

Calculated with the same exact factor, rounded to two decimals (oz) or one decimal (GSM):

| GSM (g/m²) | oz/yd² | Common use (approximate, not a spec) |
| --- | --- | --- |
| 100 | 2.95 | Very light tops, lining |
| 120 | 3.54 | Thin T-shirt |
| 140 | 4.13 | Spring / summer T-shirt |
| 160 | 4.72 | Light jersey |
| 180 | 5.31 | Common everyday T-shirt |
| 200 | 5.90 | Medium jersey |
| 220 | 6.49 | Heavier T-shirt |
| 240 | 7.08 | Heavy tee, light fleece |
| 250 | 7.37 | Heavy cotton |
| 280 | 8.26 | Light sweatshirt |
| 300 | 8.85 | Sweatshirt |
| 340 | 10.03 | Medium hoodie |
| 400 | 11.80 | Heavy brushed fleece |

Buyer ounce weights, the other way:

| oz/yd² | GSM (g/m²) |
| --- | --- |
| 4 | 135.6 |
| 5 | 169.5 |
| 6 | 203.4 |
| 7 | 237.3 |
| 8 | 271.2 |
| 10 | 339.1 |
| 12 | 406.9 |
| 14 | 474.7 |

So “6 oz fabric ≈ 200 GSM” is only a spoken approximation. A spec sheet should write 203.4 g/m², or list both units.

## Weigh a round-cutter sample yourself

Lab methods are in ASTM D3776 and ISO 3801 (condition the sample, use the specified cutter and balance). On the floor, a 100 cm² round cutter is only a unit conversion:

- Area 100 cm² = 0.01 m²
- GSM = sample grams ÷ 0.01 = sample grams × 100

Example: sample 1.80 g, area 100 cm², GSM = 180, which is 5.31 oz/yd². The lower half of the calculator above does this. If the cut area is not 100 cm², enter the real area.

## Notes

- GSM is mass per unit area, not thickness and not hand feel. The same 180 GSM can feel very different in knit vs woven, cotton vs synthetic.
- Greige, after pretreatment, and finished fabric weights differ. A quotation should say which stage.
- Real fabric inspection follows the test method and tolerance agreed by both sides (for example ASTM D3776 or ISO 3801). Do not pass or fail goods from the calculator’s nominal value alone.
