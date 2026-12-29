---
title: Garment AQL sampling: General Inspection Level II
description: Use General Inspection Level II, AQL 2.5 for major defects and 4.0 for minor defects, to find how many pieces to inspect and the accept / reject numbers. Explains the code letter, the arrow rule, and that ISO 2859-1:2026 is published.
---
**The most common garment inspection wording is: General Inspection Level II, normal single sampling, major defects AQL 2.5, minor defects AQL 4.0, and critical defects usually agreed as accept 0.** How many pieces to inspect is not set by the AQL. It is set by the letter that the lot size maps to. The AQL only changes the accept number (Ac) and reject number (Re) for that sample.

> The lookup and calculator on this page follow the widely used ISO 2859-1:**1999** / ANSI/ASQ Z1.4-2003 (R2018) normal single sampling tables, and list only General Inspection Level II, AQL 2.5 and 4.0. This is not the full standard. ISO 2859-1:**2026** was published on 2026-01-22 (third edition, including skip-lot updates). Use the edition named in the contract. Floor decisions should follow the buyer manual and the official standard, not this page alone.

{{calc:aql}}

## What AQL is, and is not

AQL (Acceptance Quality Limit) is a parameter of a sampling plan: the worst process average quality that is still treated as acceptable when lots are submitted one after another. It is **not** “this lot may have 2.5% defects”, and it is not a sampling percentage.

For a lot of 5,000 pieces, Level II, AQL 2.5, inspect 200 pieces. Major defects: accept at 10 or fewer, reject from 11. Passing the sample still does not prove the whole lot is below 2.5% defective.

## How to look it up: three steps

1. Use lot size and inspection level to find the **sample letter** (A, B, C…Q). Garments usually use General Inspection Level II.
2. The letter maps to the table sample size. For example L is 200 pieces, K is 125, J is 80.
3. On the same row, read the agreed AQL to get Ac / Re. Defects ≤ Ac accept; ≥ Re reject. In normal single sampling, Re is usually Ac + 1.

The same sample is checked for critical, major, and minor. If any class reaches reject, the lot fails. Class rules follow the buyer manual. This site does not make the decision.

## Letter lookup (General Inspection Level II)

Lot ranges, letters, and the **table** sample size for Level II. If the AQL cell is an arrow, the real sample size moves to the row the arrow points to (next section).

| Lot size (pcs) | Letter | Table sample size |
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
| 500,001 and above | Q | 1,250 |

## Arrow rule (small lots are easy to get wrong)

Some “letter × AQL” cells on the master table are not numbers. They are up or down arrows:

- **Down arrow**: use the first row below in that column that has Ac/Re, and change the sample size with it (usually inspect more).
- **Up arrow**: use the first row above that has Ac/Re (usually inspect fewer).
- If the new sample size is ≥ the lot, switch to **100% inspection**.

So you cannot memorize “letter E always inspects 13”. At AQL 2.5, letter E (lot 51–90) is a down arrow, so the plan moves to letter F: 20 pieces, Ac 1 / Re 2.

This site’s calculator already applies the arrows for the 2.5 and 4.0 columns. Other AQLs, tightened or reduced inspection, and double sampling are not on this page.

## Common garment results (arrows already applied)

General Inspection Level II, normal single sampling. Critical defects are not on the table. Most orders separately agree accept 0 (one critical in the same sample rejects the lot).

| Lot size (pcs) | Letter | AQL 2.5 sample (major) | AQL 4.0 sample (minor) |
| --- | --- | --- | --- |
| 2–8 | A | 5 pcs, Ac 0 / Re 1 (↓C; 100% if the lot is smaller) | 3 pcs, Ac 0 / Re 1 (↓B; 100% if the lot is smaller) |
| 9–15 | B | 5 pcs, Ac 0 / Re 1 (↓C) | 3 pcs, Ac 0 / Re 1 |
| 16–25 | C | 5 pcs, Ac 0 / Re 1 | 3 pcs, Ac 0 / Re 1 (↑B) |
| 26–50 | D | 5 pcs, Ac 0 / Re 1 (↑C) | 13 pcs, Ac 1 / Re 2 (↓E) |
| 51–90 | E | 20 pcs, Ac 1 / Re 2 (↓F) | 13 pcs, Ac 1 / Re 2 |
| 91–150 | F | 20 pcs, Ac 1 / Re 2 | 20 pcs, Ac 2 / Re 3 |
| 151–280 | G | 32 pcs, Ac 2 / Re 3 | 32 pcs, Ac 3 / Re 4 |
| 281–500 | H | 50 pcs, Ac 3 / Re 4 | 50 pcs, Ac 5 / Re 6 |
| 501–1,200 | J | 80 pcs, Ac 5 / Re 6 | 80 pcs, Ac 7 / Re 8 |
| 1,201–3,200 | K | 125 pcs, Ac 7 / Re 8 | 125 pcs, Ac 10 / Re 11 |
| 3,201–10,000 | L | 200 pcs, Ac 10 / Re 11 | 200 pcs, Ac 14 / Re 15 |
| 10,001–35,000 | M | 315 pcs, Ac 14 / Re 15 | 315 pcs, Ac 21 / Re 22 |
| 35,001–150,000 | N | 500 pcs, Ac 21 / Re 22 | 315 pcs, Ac 21 / Re 22 (↑M) |
| 150,001 and above | P/Q | 500 pcs, Ac 21 / Re 22 (↑N) | 315 pcs, Ac 21 / Re 22 (↑M) |

## Two worked examples

**3,000 tops** (falls in 1,201–3,200) → letter K. Inspect 125 pieces from the same sample: major AQL 2.5 is Ac 7 / Re 8; minor AQL 4.0 is Ac 10 / Re 11. If major has 7 and minor has 11, minor has reached reject, so the lot fails.

**5,000 pieces** (falls in 3,201–10,000) → letter L, inspect 200: AQL 2.5 is Ac 10 / Re 11; AQL 4.0 is Ac 14 / Re 15.

## Three names, one common table family

- **ISO 2859-1**: the international standard. The 1999 edition (with later amendments) is what many garment orders used to name. The 2026 third edition is published.
- **ANSI/ASQ Z1.4-2003 (R2018)**: the US national standard, the 2003 edition reaffirmed in 2018. Letters, sample sizes, and Ac/Re for normal single sampling match ISO 2859-1:1999. Switching rules for tightened or reduced inspection can differ, so the order should name which book.
- **MIL-STD-105E**: a withdrawn US military standard and the ancestor of the two above. If an old order still names 105E, confirm with the buyer which current standard to use.

China GB/T 2828.1 is the corresponding version of the same attribute-sampling family. If the order names GB/T, use that edition’s original text.

## Notes

- Inspection levels I and III, and special levels S-1 to S-4, use other letters. This calculator does not cover them.
- Tightened, reduced, double or multiple sampling, and skip-lot (one topic of the 2026 edition) are outside this page.
- Sampling should be random and cover all cartons, colors, and sizes. This page only answers “how many pieces, and how many defects fail”.
