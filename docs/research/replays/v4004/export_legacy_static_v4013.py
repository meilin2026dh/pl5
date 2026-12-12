"""Static legacy mask adapter; INTERNAL/AI_AUTHORED. No data files read by this adapter."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "pl5-cumulative" / "research_backend"))
import numpy as np
from pailie5 import legacy_filter_matrix_v3740 as m


def nine_spaces_static():
    # Reuse exactly the five existing predefined static configurations.
    # Spaces.mask returns EXCLUSION; transport is always KEEP.
    from pailie5.nine_spaces_v24 import Spaces, predefined_exploratory_rules
    space = Spaces(())
    expected = ("step_ge7", "all_012_same", "zero_road_absent",
                "all_odd_or_even", "sum_tail_and_low_span")
    rules = predefined_exploratory_rules()
    if tuple(r.name for r in rules) != expected:
        raise RuntimeError("nine-space predefined scope drift")
    out = []
    for rule in rules:
        keep = ~space.mask(rule)
        if keep.shape != (100000,) or keep.dtype != np.dtype("bool"):
            raise RuntimeError("nine-space mask shape")
        raw = np.packbits(keep, bitorder="little").tobytes()
        out.append({"id": "nine." + rule.name, "K": int(keep.sum()),
                    "sha256": m._hash_bytes(raw), "hex": raw.hex()})
    return out


def main():
    empty = np.array([], dtype=np.int32)
    # Explicitly invoke only the two static adapters, never the replay entry point.
    a, x = m._indicator_rules(empty)
    b, y = m._structure_rules(empty)
    rows, masks = a + b, x + y
    if len(rows) != len(masks) or len(masks) != 58:
        raise RuntimeError("legacy static census drift")
    out = []
    for row, (name, mask) in zip(rows, masks):
        if row["kept_count"] != mask.bit_count() or row["candidate_mask_sha256"] != m._mask_sha256(mask):
            raise RuntimeError("legacy mask evidence mismatch")
        out.append({"id": name, "K": mask.bit_count(), "sha256": m._mask_sha256(mask), "hex": mask.to_bytes(12500, "little").hex()})
    # Captured by the Node parent process, not printed to Actions logs.
    if sys.argv[1:] == ["--inventory"]:
        print(json.dumps({"masks": out, "inventory": m.inventory(), "nineStatic": nine_spaces_static()}, separators=(",", ":")))
    elif not sys.argv[1:]:
        print(json.dumps(out, separators=(",", ":")))
    else:
        raise ValueError("unsupported option")


if __name__ == "__main__":
    main()
