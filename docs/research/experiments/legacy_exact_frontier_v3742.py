"""Opt-in static replay of PR #13's 58-rule cardinality and exact triple frontier.

INTERNAL/AI_AUTHORED. Adapted from meilin2026dh/pl5 commit
53425be6a80533c219f097e023209776b3330f24. Use of the two static adapters
with an empty array avoids constructing any observation window.
"""
from __future__ import annotations

import argparse
from itertools import combinations
import json
from pathlib import Path
import sys

import numpy as np

BACKEND = Path(__file__).resolve().parents[3] / "pl5-cumulative" / "research_backend"
sys.path.insert(0, str(BACKEND))
from pailie5.legacy_filter_matrix_v3740 import (
    DOMAIN, _hash_bytes, _indicator_rules, _structure_rules, _greedy_compression,
)


def _minimum_cardinality_certificate(
    masks: list[tuple[str, int]], selected: list[str], *,
    domain_size: int = DOMAIN, target: int = 100,
) -> dict:
    """Exact minimum-rule certificate for a declared <=3-rule witness.

    Enumerate ALL strictly smaller subsets of the frozen mask inventory.
    A zero-size intersection is not a feasible nonempty candidate set.
    This proves only minimum cardinality within these fixed Boolean masks,
    not optimal historical retention or minimum computational cost.
    """
    if (type(domain_size) is not int or not 2 <= domain_size <= DOMAIN
            or type(target) is not int or not 1 <= target < domain_size
            or not 1 <= len(selected) <= 3):
        raise ValueError("invalid target or unsupported proof depth")
    if (not 1 <= len(masks) <= 64
            or any(not isinstance(name, str) or not name for name, _ in masks)
            or len({name for name, _ in masks}) != len(masks)):
        raise ValueError("missing or duplicate filter names")
    full = (1 << domain_size) - 1
    if any(type(mask) is not int or not 0 <= mask <= full
           for _, mask in masks):
        raise ValueError("out-of-domain or noninteger mask")
    index = dict(masks)
    if len(set(selected)) != len(selected) or any(s not in index for s in selected):
        raise ValueError("unknown or repeated witness filter")
    witness = full
    for name in selected:
        witness &= index[name]
    witness_count = witness.bit_count()
    if not 0 < witness_count <= target:
        raise ValueError("proposed witness does not meet nonempty target")

    breakdown = []
    first_smaller = None
    total = 0
    for rule_count in range(len(selected)):
        evaluated = zero = positive = 0
        smallest_positive = None
        for subset in combinations(range(len(masks)), rule_count):
            active = full
            for i in subset:
                active &= masks[i][1]
            kept = active.bit_count()
            evaluated += 1
            if kept == 0:
                zero += 1
                continue
            positive += 1
            smallest_positive = (kept if smallest_positive is None
                                 else min(smallest_positive, kept))
            if kept <= target and first_smaller is None:
                first_smaller = {
                    "rule_count": rule_count,
                    "names": [masks[i][0] for i in subset],
                    "retained": kept,
                    "mask_sha256": _hash_bytes(active.to_bytes(
                        (domain_size + 7) // 8, "little")),
                }
        total += evaluated
        breakdown.append({
            "rule_count": rule_count,
            "subsets_examined": evaluated,
            "empty_intersections": zero,
            "nonempty_intersections": positive,
            "minimum_nonempty_retained": smallest_positive,
        })
    return {
        "schema": "pl5-exact-minimum-filter-cardinality-v3741-1",
        "available_frozen_rules": len(masks),
        "target_positive_at_most": target,
        "witness_rules": list(selected),
        "witness_count": witness_count,
        "witness_sha256": _hash_bytes(witness.to_bytes(
            (domain_size + 7) // 8, "little")),
        "strictly_smaller_subsets_examined": total,
        "smaller_cardinality_audit": breakdown,
        "first_smaller_feasible_witness": first_smaller,
        "certified_minimum_rule_count": (
            len(selected) if first_smaller is None else first_smaller["rule_count"]
        ),
        "is_proposed_witness_cardinality_minimal": first_smaller is None,
        "proof_scope": "FROZEN_BOOLEAN_MASK_LIBRARY_ONLY; POSITIVE_CANDIDATE_COUNT_REQUIRED",
        "historical_coverage_measured": False,
        "global_cost_optimality_claim": False,
    }


def _three_rule_frontier(masks: list[tuple[str, int]], *,
                         domain_size: int = DOMAIN, target: int = 100) -> dict:
    """Exhaustive, label-free census of all triples in a bounded inventory.

    Group feasible portfolios by exact integer bitmap, not by hash or count.
    Report every feasible triple; empty intersections are never feasible.
    """
    if (type(domain_size) is not int or not 2 <= domain_size <= DOMAIN
            or type(target) is not int or not 1 <= target < domain_size
            or not 3 <= len(masks) <= 64):
        raise ValueError("unsupported domain, target or inventory size")
    full = (1 << domain_size) - 1
    if (any(not isinstance(name, str) or not name or type(mask) is not int
            or not 0 <= mask <= full for name, mask in masks)
            or len({name for name, _ in masks}) != len(masks)):
        raise ValueError("invalid or duplicate frozen mask")
    ordered = sorted(masks, key=lambda item: item[0])
    width = (domain_size + 7) // 8
    histogram: dict[int, int] = {}
    classes: dict[int, list[list[str]]] = {}
    for a, b, c in combinations(ordered, 3):
        active = a[1] & b[1] & c[1]
        kept = active.bit_count()
        histogram[kept] = histogram.get(kept, 0) + 1
        if 0 < kept <= target:
            classes.setdefault(active, []).append([a[0], b[0], c[0]])
    groups = [{
        "retained": active.bit_count(),
        "candidate_sha256": _hash_bytes(active.to_bytes(width, "little")),
        "portfolios": portfolios,
    } for active, portfolios in classes.items()]
    groups.sort(key=lambda group: (-group["retained"], group["portfolios"][0]))
    total = len(ordered) * (len(ordered)-1) * (len(ordered)-2) // 6
    if sum(histogram.values()) != total:
        raise AssertionError("incomplete triple census")
    feasible = sum(len(group["portfolios"]) for group in groups)
    if feasible != sum(n for k, n in histogram.items() if 0 < k <= target):
        raise AssertionError("incomplete equivalence classes")
    return {
        "schema": "pl5-exact-three-rule-frontier-v3742-1",
        "domain_size": domain_size,
        "target": target,
        "inventory": [{"name": name,
                       "mask_sha256": _hash_bytes(mask.to_bytes(width, "little"))}
                      for name, mask in ordered],
        "triples_examined": total,
        "empty_intersections": histogram.get(0, 0),
        "retained_count_histogram": {str(k): histogram[k] for k in sorted(histogram)},
        "feasible_portfolios": feasible,
        "distinct_feasible_candidate_sets": len(groups),
        "exact_target_portfolios": histogram.get(target, 0),
        "exact_target_distinct_sets": sum(group["retained"] == target for group in groups),
        "best_nonempty_retained_at_or_below_target": groups[0]["retained"] if groups else None,
        "equivalence_classes": groups,
        "historical_coverage_measured": False,
        "scope": "FROZEN_STATIC_MASKS_ONLY",
    }


def static_frontier() -> dict:
    empty = np.empty(0, dtype=np.int32)
    _, indicator_masks = _indicator_rules(empty)
    _, structure_masks = _structure_rules(empty)
    masks = indicator_masks + structure_masks
    if len(masks) != 58:
        raise ValueError("expected the 58 legacy static masks")
    greedy = _greedy_compression(masks)
    proof = _minimum_cardinality_certificate(masks, greedy["selected_rules"])
    frontier = _three_rule_frontier(masks)
    return {
        "classification": "INTERNAL/AI_AUTHORED",
        "measured_static_arms": len(masks),
        "greedy_combination": greedy,
        "minimum_rule_cardinality_certificate": proof,
        "three_rule_frontier": frontier,
        "historical_coverage_measured": False,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full", action="store_true",
                        help="print inventory, full histogram and all equivalent triples")
    args = parser.parse_args()
    result = static_frontier()
    if args.full:
        print(json.dumps(result, sort_keys=True))
    else:
        proof = result["minimum_rule_cardinality_certificate"]
        frontier = result["three_rule_frontier"]
        print(json.dumps({
            "minimum_rule_count": proof["certified_minimum_rule_count"],
            "smaller_subsets_examined": proof["strictly_smaller_subsets_examined"],
            **{key: frontier[key] for key in (
                "triples_examined", "feasible_portfolios", "distinct_feasible_candidate_sets",
                "exact_target_portfolios", "exact_target_distinct_sets", "empty_intersections",
            )},
            "historical_coverage_measured": False,
        }, sort_keys=True))
