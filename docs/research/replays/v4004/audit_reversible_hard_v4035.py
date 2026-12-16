"""Existing reversible hard-filter engine parity adapter; INTERNAL/AI_AUTHORED.
No historical inputs, ranking, quota repair, candidate identity output or production approval.
"""
import hashlib
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "pl5-cumulative" / "research_backend"))
import numpy as np
from pailie5.sculpting import Knife, SculptSession

N = 100000

def summary(art):
    kept = np.packbits(art.kept_mask, bitorder="little").tobytes()
    cuts = art.removed_by_count.astype("<u2", copy=False).tobytes()
    fields = ("before", "after", "newly_removed", "already_removed", "raw_removed", "unique_recoverable")
    return {
        "K": int(art.kept_mask.sum()),
        "keepSha256": hashlib.sha256(kept).hexdigest(),
        "cutsSha256": hashlib.sha256(cuts).hexdigest(),
        "stages": [{"id": s.key, **{k: int(getattr(s, k)) for k in fields}} for s in art.stages],
    }

def main():
    rows = json.load(sys.stdin)
    if not isinstance(rows, list) or len(rows) != 87 or len({r["id"] for r in rows}) != 87:
        raise ValueError("fixed inventory")
    knives = []
    for r in rows:
        raw = bytes.fromhex(r["hex"])
        if len(raw) != N // 8 or hashlib.sha256(raw).hexdigest() != r["sha256"]:
            raise ValueError("mask transport")
        keep = np.unpackbits(np.frombuffer(raw, dtype=np.uint8), bitorder="little").astype(bool)
        knives.append(Knife(r["id"], r["id"], ~keep, group=r["family"], source="static_audit"))
    session = SculptSession(knives)
    forward = summary(session.sculpt())
    session.set_order(list(reversed(session.order)))
    reverse = summary(session.sculpt())
    if not session.undo():
        raise RuntimeError("order undo")
    restored = summary(session.sculpt())
    if restored != forward:
        raise RuntimeError("order restoration")
    subset = [k for k in knives if k.group == "nine_space_predefined"]
    if len(subset) != 5:
        raise ValueError("fixed subset")
    sub = SculptSession(subset)
    initial = summary(sub.sculpt())
    sub.set_enabled(subset[0].key, False)
    disabled = summary(sub.sculpt())
    if not sub.undo() or summary(sub.sculpt()) != initial:
        raise RuntimeError("disable undo")
    if not sub.redo() or summary(sub.sculpt()) != disabled:
        raise RuntimeError("disable redo")
    print(json.dumps({"forward": forward, "reverse": reverse,
                      "subset": initial, "disabled": disabled, "undoRedo": True}, separators=(",", ":")))

if __name__ == "__main__":
    main()
