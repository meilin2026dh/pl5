# V4.1 compact reusable filter asset 010

INTERNAL/AI_AUTHORED. One task: package the already audited rule 010 as a reusable exact residue-bitset asset. Build the 10 monic irreducible quadratics over F5 by testing all five field elements, multiply each unordered distinct pair and apply all four nonzero scalars. This is independent of the existing coefficient-matching implementation. 180 distinct residue classes are set, out of 3125. The asset has a version, ID, encoding, and canonical hex payload. Reader checks canonical content before opening; membership uses five digit residues, mask materialization supports inclusion and exclusion, each result has independent ownership. The frozen serialized asset is checked against regenerated content in the CI test.

Previous commit cf7e57b918b842c6239f72685dc98dd70aec2b11: all four workflows passed. Static discovery 46529086503 jobs 142237887917 and 142237888586 independently reported the same 79-rule evidence: 93 split atoms, unrestricted minimum difference 96, bounded two-rule difference 5754 vs constant 5760. No exact equivalence or complement, conflict with reference:mod5_zero. Weak unrestricted contribution retained. This warrants an engineering representation trial, not a production admission decision.

Actual core execution:
```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "id": "V410_010",
  "version": 1,
  "residueCells": 3125,
  "positiveResidues": 180,
  "payloadBytes": 391,
  "fullMaskBytes": 12500,
  "hexChars": 782,
  "checks": 100000,
  "K": 5760,
  "complementK": 94240,
  "rejects": 13
}
```

Payload comparison: 391 vs 12500 bytes (96.872% lower payload storage); hex serialization is 782 characters plus metadata, not 391 bytes on disk. No claim about elapsed time, total memory, candidate quality or historical coverage. Full mask is materialized only on explicit call. No records accessed. No production promotion. Standalone Node and dual-platform CI pending. Reproduce: `node docs/research/replays/v4004/test_quartic_asset_v4026.mjs`. Existing five-minute CI limit unchanged.

## Mission alignment
Original goal: growing interpretable filter library and constraint composition. README, mathematical filter definition, latest user instruction and prior ledger checked; earliest project document unavailable. Increment: actual reusable versioned asset with exact membership, compact representation, canonical identity and independent full-domain comparison. Classical field arithmetic and bit packing, no mathematical originality or cross-project result claim. Aligned. Preserve weak structural evidence and do not equate storage savings with historical coverage. Next single task: return to one genuinely different structural filter hypothesis or bounded composition value if evidence justifies it; no repeated packaging without distinct value.
