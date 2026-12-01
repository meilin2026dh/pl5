"""Static legacy mask adapter; INTERNAL/AI_AUTHORED. No data files read by this adapter."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "pl5-cumulative" / "research_backend"))
import numpy as np
from pailie5 import legacy_filter_matrix_v3740 as m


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
        print(json.dumps({"masks": out, "inventory": m.inventory()}, separators=(",", ":")))
    elif not sys.argv[1:]:
        print(json.dumps(out, separators=(",", ":")))
    else:
        raise ValueError("unsupported option")


if __name__ == "__main__":
    main()
