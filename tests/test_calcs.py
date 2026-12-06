#!/usr/bin/env python3
"""Known-value checks for the GSM factor and the AQL Level II plans used in assets/calc.js."""
import math, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
JS = (ROOT / "assets" / "calc.js").read_text(encoding="utf-8")

OZ_G = 0.45359237 * 1000 / 16  # 28.349523125
YD2_M2 = 0.9144 * 0.9144       # 0.83612736
GSM_PER_OZ = OZ_G / YD2_M2

def nearly(a, b, places=4):
    return abs(a - b) < 0.5 * 10 ** (-places)

errs = []

# Exact identities from 24 FR 5348 / NIST SP 811
if OZ_G != 28.349523125:
    errs.append(f"ounce grams {OZ_G}")
if YD2_M2 != 0.83612736:
    errs.append(f"yd² {YD2_M2}")

# NIST SP 811 lists 3.390575e-2 kg/m² per oz/yd² (= 33.90575 g/m²), a rounded value.
if abs(GSM_PER_OZ - 33.90575) > 0.00001:
    errs.append(f"factor {GSM_PER_OZ} far from NIST rounded 33.90575")

# Widely quoted worked values, rounded as the page table does.
cases = [
    (180, 2, 5.31),
    (200, 2, 5.90),
    (240, 2, 7.08),
    (340, 2, 10.03),
    (100, 2, 2.95),
]
for gsm, d, expect in cases:
    got = round(gsm / GSM_PER_OZ, d)
    if got != expect:
        errs.append(f"{gsm} GSM -> {got}, expected {expect}")

rev = [(6, 1, 203.4), (12, 1, 406.9), (8, 1, 271.2), (14, 1, 474.7)]
for oz, d, expect in rev:
    got = round(oz * GSM_PER_OZ, d)
    if got != expect:
        errs.append(f"{oz} oz -> {got}, expected {expect}")

# 100 cm² cutter: 1.80 g -> 180 GSM -> 5.31 oz/yd²
sample_gsm = 1.80 / (100 / 10000)
if sample_gsm != 180.0:
    errs.append(f"cutter {sample_gsm}")
if round(sample_gsm / GSM_PER_OZ, 2) != 5.31:
    errs.append("cutter oz")

# JS must use the same exact constants (not a hard-coded 33.906 shortcut as the only factor).
if "0.45359237" not in JS or "0.9144" not in JS:
    errs.append("calc.js does not use the exact pound/yard constants")

# AQL Level II known values (normal single sampling, arrows resolved)
# lot -> (code, n_2.5, ac_2.5, re_2.5, n_4.0, ac_4.0, re_4.0)
AQL = {
    3000: ("K", 125, 7, 8, 125, 10, 11),
    5000: ("L", 200, 10, 11, 200, 14, 15),
    3600: ("L", 200, 10, 11, 200, 14, 15),
    1000: ("J", 80, 5, 6, 80, 7, 8),
    200:  ("G", 32, 2, 3, 32, 3, 4),
    80:   ("E", 20, 1, 2, 13, 1, 2),   # 2.5 arrow down to F
    40:   ("D", 5, 0, 1, 13, 1, 2),    # 2.5 arrow up to C; 4.0 arrow down to E
    20:   ("C", 5, 0, 1, 3, 0, 1),
}

# Re-implement the JS tables in Python and compare.
LOTS = [(8,"A"),(15,"B"),(25,"C"),(50,"D"),(90,"E"),(150,"F"),(280,"G"),
        (500,"H"),(1200,"J"),(3200,"K"),(10000,"L"),(35000,"M"),
        (150000,"N"),(500000,"P"),(math.inf,"Q")]
# Pull PLAN object from JS so the test fails if the page script drifts.
def parse_plan(aql):
    m = re.search(r"'" + aql + r"':\s*\{(.*?)\n\s*\},?", JS, re.S)
    if not m:
        raise SystemExit(f"PLAN {aql} not found in calc.js")
    out = {}
    for letter, n, ac, re_ in re.findall(r"([A-Z]): \{ n:(\d+), ac:(\d+), re:(\d+)", m.group(1)):
        out[letter] = (int(n), int(ac), int(re_))
    return out

p25, p40 = parse_plan("2.5"), parse_plan("4.0")

def code_for(lot):
    for hi, c in LOTS:
        if lot <= hi:
            return c
    return "Q"

for lot, (code, n25, ac25, re25, n40, ac40, re40) in AQL.items():
    c = code_for(lot)
    if c != code:
        errs.append(f"lot {lot} code {c} != {code}")
        continue
    if p25[c] != (n25, ac25, re25):
        errs.append(f"lot {lot} AQL 2.5 {p25[c]} != {(n25, ac25, re25)}")
    if p40[c] != (n40, ac40, re40):
        errs.append(f"lot {lot} AQL 4.0 {p40[c]} != {(n40, ac40, re40)}")

if errs:
    print("FAIL")
    print("\n".join(errs))
    sys.exit(1)
print(f"OK  factor={GSM_PER_OZ:.10f}  {len(cases)+len(rev)+len(AQL)+2} checks")
