"""Count 'right answer + extra' outputs whose extra is only repeated '.*' after a GT that ends in '.*'.
Those are semantically identical regexes (X.* == X.*.*) under any operator precedence, so they are
scoring artefacts of exact string match. Usage: python redundant_suffix.py GEN.jsonl ..."""
import json, re, sys
for p in sys.argv[1:]:
    R = [json.loads(l) for l in open(p)]
    rpe = [r for r in R if r["startswith_gt"] and not r["exact"]]
    red = [r for r in rpe if r["gt"].endswith(".*") and re.fullmatch(r"(\.\*)+", r["gen"][len(r["gt"]):])]
    print(json.dumps({"file": p, "n": len(R), "exact": round(sum(r["exact"] for r in R) / len(R), 4),
        "right_plus_extra": len(rpe), "redundant_dotstar": len(red),
        "exact_or_redundant": round((sum(r["exact"] for r in R) + len(red)) / len(R), 4)}))
