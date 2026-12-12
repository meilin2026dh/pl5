"""Exact-bitset/set equivalence and frozen-inventory checks carried from PR #13."""
from functools import lru_cache

import pytest

from legacy_exact_frontier_v3742 import (
    _minimum_cardinality_certificate, _three_rule_frontier, static_frontier,
)

report = lru_cache(maxsize=1)(static_frontier)


def test_minimum_rule_certificate_three_rule_small_domain_oracle():
    # All pair intersections keep two IDs, the triple keeps exactly one.
    def keep(*ids):
        return sum(1 << i for i in ids)
    masks = [
        ("a", keep(0, 1, 2, 3)),
        ("b", keep(0, 1, 4, 5)),
        ("c", keep(0, 2, 4, 6)),
    ]
    proof = _minimum_cardinality_certificate(
        masks, ["a", "b", "c"], domain_size=8, target=1)
    assert proof["is_proposed_witness_cardinality_minimal"]
    assert proof["certified_minimum_rule_count"] == 3
    assert proof["strictly_smaller_subsets_examined"] == 7  # C(3,0)+C(3,1)+C(3,2)
    assert [x["minimum_nonempty_retained"]
            for x in proof["smaller_cardinality_audit"]] == [8, 4, 2]
    assert proof["witness_count"] == 1
    assert not proof["historical_coverage_measured"]


def test_minimum_rule_certificate_rejects_nonminimal_witness_and_empty_shortcuts():
    def keep(*ids):
        return sum(1 << i for i in ids)
    masks = [("a", keep(0, 1)), ("b", keep(2, 3)),
             ("c", keep(0, 2))]
    # a & b is empty and MUST NOT be counted as a successful target.
    proof = _minimum_cardinality_certificate(
        masks, ["a", "c"], domain_size=4, target=1)
    assert proof["certified_minimum_rule_count"] == 2
    assert proof["is_proposed_witness_cardinality_minimal"]
    assert proof["smaller_cardinality_audit"][1]["minimum_nonempty_retained"] == 2
    with pytest.raises(ValueError, match="proposed witness"):
        _minimum_cardinality_certificate(
            masks, ["a"], domain_size=4, target=1)

    # A redundant third rule cannot conceal a valid two-rule subset.
    masks2 = [("a", keep(0, 1)), ("b", keep(0, 2)),
              ("c", keep(0, 3))]
    nonminimal = _minimum_cardinality_certificate(
        masks2, ["a", "b", "c"], domain_size=4, target=1)
    assert nonminimal["certified_minimum_rule_count"] == 2
    assert not nonminimal["is_proposed_witness_cardinality_minimal"]
    assert nonminimal["first_smaller_feasible_witness"]["names"] == ["a", "b"]


@pytest.mark.parametrize("masks,selected", [
    ([("a", 3), ("a", 1)], ["a"]),
    ([("a", -1)], ["a"]),
    ([("a", 16)], ["a"]),
    ([("a", 3)], ["missing"]),
    ([("a", 3)], ["a", "a"]),
])
def test_minimum_rule_certificate_fails_closed_on_invalid_inventory(masks, selected):
    with pytest.raises(ValueError):
        _minimum_cardinality_certificate(
            masks, selected, domain_size=4, target=1)


def test_full_58_filter_matrix_exact_minimum_cardinality_certificate():
    data = report()
    proof = data["minimum_rule_cardinality_certificate"]
    assert proof["available_frozen_rules"] == data["measured_static_arms"] == 58
    assert proof["strictly_smaller_subsets_examined"] == 1 + 58 + 58 * 57 // 2
    assert proof["witness_rules"] == data["greedy_combination"]["selected_rules"]
    assert proof["witness_count"] == data["greedy_combination"]["retained"] == 100
    assert proof["witness_sha256"] == data["greedy_combination"]["final_mask_sha256"]
    assert proof["is_proposed_witness_cardinality_minimal"]
    assert proof["certified_minimum_rule_count"] == 3
    assert proof["first_smaller_feasible_witness"] is None
    assert proof["historical_coverage_measured"] is False


def test_three_rule_frontier_independent_set_oracle():
    from itertools import combinations
    from collections import Counter
    sets = {"a": {0, 1, 2}, "b": {0, 1, 3}, "c": {0, 1, 4},
            "d": {0, 1, 2}, "e": {5, 6}, "f": {0, 2, 3}}
    masks = [(name, sum(1 << x for x in ids)) for name, ids in sets.items()]
    report = _three_rule_frontier(masks, domain_size=8, target=2)
    expected = Counter()
    classes = {}
    for triple in combinations(sorted(sets), 3):
        ids = frozenset.intersection(*(frozenset(sets[name]) for name in triple))
        expected[str(len(ids))] += 1
        if 0 < len(ids) <= 2:
            classes.setdefault(ids, []).append(list(triple))
    assert report["retained_count_histogram"] == dict(expected)
    assert report["triples_examined"] == 20
    assert report["empty_intersections"] > 0
    assert report["feasible_portfolios"] == sum(map(len, classes.values()))
    assert report["distinct_feasible_candidate_sets"] == len(classes)
    assert report["feasible_portfolios"] > report["distinct_feasible_candidate_sets"]
    assert {tuple(tuple(t) for t in group["portfolios"])
            for group in report["equivalence_classes"]} == {
            tuple(tuple(t) for t in v) for v in classes.values()}
    assert report["exact_target_portfolios"] == expected["2"]
    assert report["exact_target_distinct_sets"] == sum(len(ids) == 2 for ids in classes)
    assert report["best_nonempty_retained_at_or_below_target"] == 2
    assert report == _three_rule_frontier(masks[::-1], domain_size=8, target=2)


def test_three_rule_frontier_empty_result_and_equal_count_distinct_sets():
    no_result = _three_rule_frontier([("a", 1), ("b", 2), ("c", 4)],
                                     domain_size=8, target=1)
    assert no_result["empty_intersections"] == 1
    assert no_result["feasible_portfolios"] == 0
    assert no_result["best_nonempty_retained_at_or_below_target"] is None
    result = _three_rule_frontier([("a", 3), ("b", 5), ("c", 6), ("d", 7)],
                                  domain_size=8, target=1)
    assert result["feasible_portfolios"] == 3
    assert result["distinct_feasible_candidate_sets"] == 3
    assert result["exact_target_distinct_sets"] == 3


@pytest.mark.parametrize("masks", [
    [("a", 1), ("a", 2), ("b", 3)],
    [("a", True), ("b", 2), ("c", 3)],
    [("a", 256), ("b", 2), ("c", 3)],
    [("a", 1), ("b", 2)],
])
def test_three_rule_frontier_rejects_invalid_masks(masks):
    with pytest.raises(ValueError):
        _three_rule_frontier(masks, domain_size=8, target=1)


def test_full_three_rule_census_contains_existing_certificate():
    import math
    data = report()
    frontier = data["three_rule_frontier"]
    witness = data["minimum_rule_cardinality_certificate"]
    assert frontier["triples_examined"] == math.comb(58, 3) == 30856
    assert sum(frontier["retained_count_histogram"].values()) == 30856
    assert frontier["best_nonempty_retained_at_or_below_target"] == 100
    assert frontier["exact_target_portfolios"] >= 1
    assert frontier["distinct_feasible_candidate_sets"] <= frontier["feasible_portfolios"]
    assert frontier["exact_target_distinct_sets"] <= frontier["exact_target_portfolios"]
    assert any(group["candidate_sha256"] == witness["witness_sha256"]
               and sorted(witness["witness_rules"]) in group["portfolios"]
               for group in frontier["equivalence_classes"])
    assert not frontier["historical_coverage_measured"]


@pytest.mark.parametrize("masks,domain,target", [
    ([("a", True)], 4, 1),
    ([("a", 1)], 4, True),
    ([("a", 1)], 100_001, 1),
    ([("", 1)], 4, 1),
])
def test_certificate_rejects_invalid_bitset_domain_and_budget(masks, domain, target):
    with pytest.raises(ValueError):
        _minimum_cardinality_certificate(masks, [masks[0][0]], domain_size=domain, target=target)


def test_frozen_unique_triple_matches_constructive_recurrence():
    from hashlib import sha256

    # Each ordered pair of leading digits has one extension under all three rules.
    members = set()
    for first in range(10):
        for second in range(10):
            digits = [first, second]
            for _ in range(3):
                digits.append((digits[-2] + digits[-1]) % 10)
            members.add(int("".join(map(str, digits))))
    packed = bytearray(12_500)
    for index in members:
        packed[index // 8] |= 1 << (index % 8)
    fingerprint = sha256(packed).hexdigest()
    frontier = report()["three_rule_frontier"]
    assert len(members) == 100
    assert frontier["feasible_portfolios"] == frontier["distinct_feasible_candidate_sets"] == 1
    assert frontier["equivalence_classes"][0]["candidate_sha256"] == fingerprint
    assert fingerprint == "45fb4e6c4443a078465f1f1ffe2ac11d3e78e88ba76000268c785784840beb7a"
