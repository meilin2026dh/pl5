# PL5 过滤算法与组合优化代码台账

基线：本次核查使用各草稿 PR 的冻结提交，仅统计 PR 变更中的源码文件，不是整个仓库的完整盘点；同一文件或多个实验不等于独立成熟算法。文件存在、实验验收、可复用模块验收、默认路径验收是四个不同状态。所有内部自制实验均按 INTERNAL/AI_AUTHORED 处理。

## PR #11

冻结提交：`b5687f5e848d1fab567fcd15d8b1eb51d9e3b651`；源码文件 14，变更文件 24。以下只确认清单存在，不逐项宣称验收或默认路径适用。

- [ci/analyze_ai100_public_failures.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/ci/analyze_ai100_public_failures.py)
- [ci/fresh_env_replay.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/ci/fresh_env_replay.py)
- [ci/tests/test_ai100_public_failures.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/ci/tests/test_ai100_public_failures.py)
- [pl5-cumulative/research_backend/benchmark_equibudget_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/benchmark_equibudget_v3729.py)
- [pl5-cumulative/research_backend/research_blind_ledger_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/research_blind_ledger_v3729.py)
- [pl5-cumulative/research_backend/research_blind_protocol_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/research_blind_protocol_v3729.py)
- [pl5-cumulative/research_backend/research_equibudget_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/research_equibudget_v3729.py)
- [pl5-cumulative/research_backend/research_frozen_grammar_rank_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/research_frozen_grammar_rank_v3729.py)
- [pl5-cumulative/research_backend/research_panel_evidence_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/research_panel_evidence_v3729.py)
- [pl5-cumulative/research_backend/tests/test_blind_ledger_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/tests/test_blind_ledger_v3729.py)
- [pl5-cumulative/research_backend/tests/test_blind_protocol_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/tests/test_blind_protocol_v3729.py)
- [pl5-cumulative/research_backend/tests/test_equibudget_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/tests/test_equibudget_v3729.py)
- [pl5-cumulative/research_backend/tests/test_frozen_grammar_rank_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/tests/test_frozen_grammar_rank_v3729.py)
- [pl5-cumulative/research_backend/tests/test_panel_evidence_v3729.py](https://github.com/meilin2026dh/pl5/blob/b5687f5e848d1fab567fcd15d8b1eb51d9e3b651/pl5-cumulative/research_backend/tests/test_panel_evidence_v3729.py)

## PR #13

冻结提交：`53425be6a80533c219f097e023209776b3330f24`；源码文件 23，变更文件 46。以下只确认清单存在，不逐项宣称验收或默认路径适用。

- [pl5-cumulative/research_backend/pailie5/affine_recurrence_filters_v3739.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/affine_recurrence_filters_v3739.py)
- [pl5-cumulative/research_backend/pailie5/constraint_portfolio_v3731.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/constraint_portfolio_v3731.py)
- [pl5-cumulative/research_backend/pailie5/digit_structure_v3737.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/digit_structure_v3737.py)
- [pl5-cumulative/research_backend/pailie5/dsc_portfolio_audit_v3738.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/dsc_portfolio_audit_v3738.py)
- [pl5-cumulative/research_backend/pailie5/filter_equivalent_pruning_v3735.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/filter_equivalent_pruning_v3735.py)
- [pl5-cumulative/research_backend/pailie5/filter_interactions_v3734.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/filter_interactions_v3734.py)
- [pl5-cumulative/research_backend/pailie5/filter_irredundant_pruning_v3736.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/filter_irredundant_pruning_v3736.py)
- [pl5-cumulative/research_backend/pailie5/filter_search_oracle_v3732.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/filter_search_oracle_v3732.py)
- [pl5-cumulative/research_backend/pailie5/filter_search_suite_v3733.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/filter_search_suite_v3733.py)
- [pl5-cumulative/research_backend/pailie5/legacy_filter_matrix_v3740.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/legacy_filter_matrix_v3740.py)
- [pl5-cumulative/research_backend/pailie5/legacy_method_census_v3740.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/legacy_method_census_v3740.py)
- [pl5-cumulative/research_backend/pailie5/prequential_portfolio_audit_v3730.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/pailie5/prequential_portfolio_audit_v3730.py)
- [pl5-cumulative/research_backend/tests/test_affine_recurrence_filters_v3739.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_affine_recurrence_filters_v3739.py)
- [pl5-cumulative/research_backend/tests/test_constraint_portfolio_v3731.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_constraint_portfolio_v3731.py)
- [pl5-cumulative/research_backend/tests/test_digit_structure_v3737.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_digit_structure_v3737.py)
- [pl5-cumulative/research_backend/tests/test_dsc_portfolio_audit_v3738.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_dsc_portfolio_audit_v3738.py)
- [pl5-cumulative/research_backend/tests/test_filter_equivalent_pruning_v3735.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_filter_equivalent_pruning_v3735.py)
- [pl5-cumulative/research_backend/tests/test_filter_interactions_v3734.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_filter_interactions_v3734.py)
- [pl5-cumulative/research_backend/tests/test_filter_irredundant_pruning_v3736.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_filter_irredundant_pruning_v3736.py)
- [pl5-cumulative/research_backend/tests/test_filter_search_oracle_v3732.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_filter_search_oracle_v3732.py)
- [pl5-cumulative/research_backend/tests/test_filter_search_suite_v3733.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_filter_search_suite_v3733.py)
- [pl5-cumulative/research_backend/tests/test_legacy_filter_matrix_v3740.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_legacy_filter_matrix_v3740.py)
- [pl5-cumulative/research_backend/tests/test_prequential_portfolio_audit_v3730.py](https://github.com/meilin2026dh/pl5/blob/53425be6a80533c219f097e023209776b3330f24/pl5-cumulative/research_backend/tests/test_prequential_portfolio_audit_v3730.py)

## PR #34

当前头部核验基准：`65550c8468d009a42af5c8d7d8163f5e5bc70962`。本段历史清单仍保留原始冻结提交 `b6f9769f821fef1a403006087af915f03a064121` 及其“源码文件 67、变更文件 127”计数；不能将历史计数当作当前头部完整资产总数。

- [docs/research/experiments/adaptive_cache_v3769.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/adaptive_cache_v3769.py)
- [docs/research/experiments/bitmap_output_cost_v3767.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/bitmap_output_cost_v3767.py)
- [docs/research/experiments/bitmap_performance_v3766.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/bitmap_performance_v3766.py)
- [docs/research/experiments/boolean_rank_v3801.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/boolean_rank_v3801.py)
- [docs/research/experiments/byte_prefix_cache_v3770.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/byte_prefix_cache_v3770.py)
- [docs/research/experiments/cached_shapley_v3781.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/cached_shapley_v3781.py)
- [docs/research/experiments/closed_quotient_count_v3816.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/closed_quotient_count_v3816.py)
- [docs/research/experiments/conditional_graph_v3805.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/conditional_graph_v3805.py)
- [docs/research/experiments/conflict_pruning_v3772.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/conflict_pruning_v3772.py)
- [docs/research/experiments/count_cost_v3817.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/count_cost_v3817.py)
- [docs/research/experiments/curvature_rank_v3811.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/curvature_rank_v3811.py)
- [docs/research/experiments/entropy_search_v3774.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/entropy_search_v3774.py)
- [docs/research/experiments/graph_refinement_v3804.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/graph_refinement_v3804.py)
- [docs/research/experiments/linear_quotient_v3802.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/linear_quotient_v3802.py)
- [docs/research/experiments/local_return_refinement_v3807.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/local_return_refinement_v3807.py)
- [docs/research/experiments/minimal_conflict_v3771.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/minimal_conflict_v3771.py)
- [docs/research/experiments/moment_quotient_count_v3815.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/moment_quotient_count_v3815.py)
- [docs/research/experiments/nonuniform_quotient_count_v3814.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/nonuniform_quotient_count_v3814.py)
- [docs/research/experiments/order_information_boundary_v3849.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/order_information_boundary_v3849.mjs)
- [docs/research/experiments/partial_cache_v3768.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/partial_cache_v3768.py)
- [docs/research/experiments/partition_equivalence_v3803.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/partition_equivalence_v3803.py)
- [docs/research/experiments/partition_moments_v3808.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/partition_moments_v3808.py)
- [docs/research/experiments/projection_cost_v3776.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/projection_cost_v3776.py)
- [docs/research/experiments/projection_tree_v3779.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/projection_tree_v3779.py)
- [docs/research/experiments/projection_work_v3778.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/projection_work_v3778.py)
- [docs/research/experiments/quotient_adaptive_order_v3825.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_adaptive_order_v3825.mjs)
- [docs/research/experiments/quotient_cache_break_even_v3843.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cache_break_even_v3843.mjs)
- [docs/research/experiments/quotient_cache_dispatch_v3846.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cache_dispatch_v3846.mjs)
- [docs/research/experiments/quotient_cache_incidence_v3845.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cache_incidence_v3845.mjs)
- [docs/research/experiments/quotient_cache_policy_cost_v3848.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cache_policy_cost_v3848.py)
- [docs/research/experiments/quotient_cache_reuse_v3847.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cache_reuse_v3847.mjs)
- [docs/research/experiments/quotient_cache_selective_v3844.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cache_selective_v3844.mjs)
- [docs/research/experiments/quotient_cost_lower_bound_benchmark_v3835.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cost_lower_bound_benchmark_v3835.mjs)
- [docs/research/experiments/quotient_cost_lower_bound_v3834.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cost_lower_bound_v3834.mjs)
- [docs/research/experiments/quotient_cost_structural_gate_benchmark_v3837.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cost_structural_gate_benchmark_v3837.mjs)
- [docs/research/experiments/quotient_cost_structural_gate_v3836.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_cost_structural_gate_v3836.mjs)
- [docs/research/experiments/quotient_disjoint_top3_audit_v3840.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_disjoint_top3_audit_v3840.mjs)
- [docs/research/experiments/quotient_graph_count_v3812.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_graph_count_v3812.py)
- [docs/research/experiments/quotient_graph_v3812.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_graph_v3812.py)
- [docs/research/experiments/quotient_grouped_benchmark_v3824.js](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_grouped_benchmark_v3824.js)
- [docs/research/experiments/quotient_grouped_order_v3823.js](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_grouped_order_v3823.js)
- [docs/research/experiments/quotient_implication_v3818.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_implication_v3818.py)
- [docs/research/experiments/quotient_minimal_portfolio_v3820.js](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_minimal_portfolio_v3820.js)
- [docs/research/experiments/quotient_order_cost_v3822.js](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_order_cost_v3822.js)
- [docs/research/experiments/quotient_order_statistic_theorem_v3841.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_order_statistic_theorem_v3841.mjs)
- [docs/research/experiments/quotient_pair_symmetry_v3838.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_pair_symmetry_v3838.mjs)
- [docs/research/experiments/quotient_portfolio_v3819.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_portfolio_v3819.py)
- [docs/research/experiments/quotient_shared_cost_v3821.js](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_shared_cost_v3821.js)
- [docs/research/experiments/quotient_subset_benchmark_v3827.js](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_subset_benchmark_v3827.js)
- [docs/research/experiments/quotient_subset_dominance_v3826.js](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_subset_dominance_v3826.js)
- [docs/research/experiments/quotient_subset_fallback_benchmark_v3832.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_subset_fallback_benchmark_v3832.mjs)
- [docs/research/experiments/quotient_subset_index_benchmark_v3829.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_subset_index_benchmark_v3829.mjs)
- [docs/research/experiments/quotient_subset_index_v3828.js](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_subset_index_v3828.js)
- [docs/research/experiments/quotient_subset_integrated_v3833.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_subset_integrated_v3833.mjs)
- [docs/research/experiments/quotient_subset_mask_v3830.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_subset_mask_v3830.mjs)
- [docs/research/experiments/quotient_subset_sorted_fallback_v3831.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_subset_sorted_fallback_v3831.mjs)
- [docs/research/experiments/quotient_top3_cost_audit_v3842.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_top3_cost_audit_v3842.mjs)
- [docs/research/experiments/quotient_triangle_residual_cache_v3839.mjs](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/quotient_triangle_residual_cache_v3839.mjs)
- [docs/research/experiments/reciprocal_redundancy_v3806.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/reciprocal_redundancy_v3806.py)
- [docs/research/experiments/robust_projection_v3777.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/robust_projection_v3777.py)
- [docs/research/experiments/shared_entropy_v3780.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/shared_entropy_v3780.py)
- [docs/research/experiments/static_entropy_v3773.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/static_entropy_v3773.py)
- [docs/research/experiments/static_exclusion_v3782.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/static_exclusion_v3782.py)
- [docs/research/experiments/static_pareto_v3775.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/static_pareto_v3775.py)
- [docs/research/experiments/stratified_comparator_v3810.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/stratified_comparator_v3810.py)
- [docs/research/experiments/unified_static_audit_v3809.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/unified_static_audit_v3809.py)
- [docs/research/experiments/uniform_quotient_count_v3813.py](https://github.com/meilin2026dh/pl5/blob/b6f9769f821fef1a403006087af915f03a064121/docs/research/experiments/uniform_quotient_count_v3813.py)

## 本轮补齐的可复用模块

- V3.8.41 有界排除精确代价缓存：[源码](algorithms/bounded_exclusion_cache_v3841.mjs)、[独立测试](algorithms/tests/test_bounded_exclusion_cache_v3841.mjs)、[原验证程序](experiments/quotient_order_statistic_theorem_v3841.mjs)。原实验跨平台证据：[专项CI](https://github.com/meilin2026dh/pl5/actions/runs/46126909104)。本次模块重构独立 JavaScript 核心检查 14976 个残差查询、18 个紧致性案例、11 个边界检查通过；原始模块已被后续接口修复版本替代；最新模块验收证据见下方。接口限定固定可行集合、非负安全整数代价、最多 k 个不同排除ID、返回前 r 个最小代价见证；并列代价不保证全局唯一ID顺序。
- 复现：`node docs/research/algorithms/tests/test_bounded_exclusion_cache_v3841.mjs`。
- V3.8.48 选择性缓存完整代价负结果及 V3.8.42 缓存计时负结果保持原样，不因代码存在而标记为默认路径。

## 成熟算法交付规范

每项成熟方法需绑定：稳定接口源码、独立参考检查、边界与负对照、复现命令、提交SHA、实际双平台执行证据、适用范围和限制。没有对应证据的项列为待核验；不重复造算法，不改变既有过滤规则或历史数据，不自动合并。

### V3.8.41 可复用模块接口回归

独立 Linux Node v22.16.0 对 GitHub 原始模块及测试文件逐字节核对 blob 后执行，原 14976 个查询及 11 个边界检查通过；新增负对照发现稀疏资源数组、已支付资源数组可产生 NaN 代价，稀疏排除数组可绕过校验。修复后五个稀疏输入类别均拒绝，14976 查询、18 紧致性、16 边界检查全部通过。固定模型的稠密数组输入契约已显式校验。修复后源码 blob d2abedb0cef4db8757f4a196fa784db59a2b4825，测试 blob fa1196fc72618279dfbd541435f64f228de0cb21；该修复提交双平台实际执行通过，证据见下方。原有数学实验及负结果保持不变。

### V3.8.41 可复用模块跨平台验收（2026-11-29）

状态：**可复用研究模块验收通过（限定输入契约），未作为默认过滤路径验收。**

- 测试提交：`9c1fa360c5efcba01c20f4b08d749f8933593689`；修复源码 blob `d2abedb0cef4db8757f4a196fa784db59a2b4825`，独立测试 blob `fa1196fc72618279dfbd541435f64f228de0cb21`。
- 复现命令：`node docs/research/algorithms/tests/test_bounded_exclusion_cache_v3841.mjs`。
- [专项CI 46270525832](https://github.com/meilin2026dh/pl5/actions/runs/46270525832) 与 [应用CI 46270525844](https://github.com/meilin2026dh/pl5/actions/runs/46270525844) 均成功。直接核查两平台第26步实际命令和输出，日志均确认修复提交对应合并测试环境 5eda5dc。
- [Windows job 141370182131](https://github.com/meilin2026dh/pl5/actions/runs/46270525832/job/141370182131)，实际输出 2026-11-29 14:04:37 UTC；[Ubuntu job 141370182346](https://github.com/meilin2026dh/pl5/actions/runs/46270525832/job/141370182346)，实际输出 2026-11-29 14:05:43 UTC。
- 两平台报告完全相同：`{"classification":"INTERNAL/AI_AUTHORED","states":1152,"queries":14976,"sharpness":18,"edgeChecks":16}`。
- 前一版本 1af871fb50349fc97e44a1da6a07604548ad9b65 的应用与专项CI也成功，但接口缺陷由本次回归修复，前一版本不作为当前验收基准。
- PR #11/#13 仍为草稿，冻结提交关联工作流分别 5/5、10/10 成功；PR #34 仍为草稿，Issue #12 开放。main 仍为 c0e38040ec5f389d6444e64b90e7adc42adfca62。
- 本轮仅归档实际执行证据；未追加计时实验或改变过滤规则与历史数据。固定可行集合、非负安全整数代价、有界排除条件下保证最小代价多重集与有效见证；不保证并列ID全局顺序，不主张运行时间或内存优势，不改变 V3.8.48 全流程代价负结果。

### V3.7.82 / V3.7.34 静态过滤规则交互可复用模块（已完成限定契约跨平台验收）

- [源码](algorithms/static_interactions_v3782.mjs)、[独立测试](algorithms/tests/test_static_interactions_v3782.mjs)。复用现有静态排除归因公式（V3.7.82）及两两交集口径（V3.7.34），不新增过滤规则。原始源码 blob 分别为 1b18956021ad75d0b07b9306b688e047c87b2bcc、ca6908a5179adbfeeb43a4f6daef43e32f14e6e4。
- 每个被 r 条规则排除的身份向每条规则贡献 1/r；以整数公倍数累积、精确分数输出。只统计硬约束保留域；重叠、双向边际排除量、独占排除、重复规则及 Shapley 份额来自同一排除签名。避免为每个子集保存完整位图，不主张实际时间或内存优势。
- 独立 JavaScript 核心检查：{"classification":"INTERNAL/AI_AUTHORED","cases":4096,"permutationChecks":24576,"pairChecks":12288,"edges":13,"fullDomain":{"retained":100,"excluded":99900,"multiplicity":[100,2700,24300,72900]},"duplicateRules":12}。4096 组穷举含硬约束变化，24576 排列参考检查及12288规则对比较；全域100000身份、12重复规则与非法输入。新增模块实际 Node 执行与双平台验收已通过，见下方证据。复现：`node docs/research/algorithms/tests/test_static_interactions_v3782.mjs`。
- 限制：1..12 条冻结静态 KEEP 位图，1..100000身份；独占贡献为零不意味着多个规则可同时删除，静态份额不是历史回溯覆盖或运行效率证据。INTERNAL/AI_AUTHORED。V3.8.48 全流程代价负结果保留。

### V3.7.82 静态过滤规则交互模块跨平台验收（2026-11-29 UTC）

状态：**可复用研究模块验收通过（限定输入契约），未作为默认过滤路径验收。**

- 测试提交：`46401c55c3c3f09205004ff72d9509112e8d801a`；模块 blob `aacc7b76279034ec304c1c72c54e426e3d4594cd`，测试 blob `4002603d9c310e6c8c60a7ee2e706fe67266d8d7`。
- 复现：`node docs/research/algorithms/tests/test_static_interactions_v3782.mjs`。
- [专项CI 46280296334](https://github.com/meilin2026dh/pl5/actions/runs/46280296334) 与 [应用CI 46280296316](https://github.com/meilin2026dh/pl5/actions/runs/46280296316) 均成功。专项运行元数据确认 head SHA 与测试提交一致；PR #34 两平台第27步实际执行成功。
- [Windows job 141400701854](https://github.com/meilin2026dh/pl5/actions/runs/46280296334/job/141400701854)，实际报告时间 2026-11-29T15:52:01.1988512Z；[Ubuntu job 141400702019](https://github.com/meilin2026dh/pl5/actions/runs/46280296334/job/141400702019)，实际报告时间 2026-11-29T15:50:56.6872947Z。
- 两平台实际输出一致：`{"classification":"INTERNAL/AI_AUTHORED","cases":4096,"permutationChecks":24576,"pairChecks":12288,"edges":13,"fullDomain":{"retained":100,"excluded":99900,"multiplicity":[100,2700,24300,72900]},"duplicateRules":12}`。三规则全域对照的压缩率为99.9%；重复规则及空硬域负对照保留。第26步既有模块回归亦通过。
- PR #11、#13、#34 保持草稿，Issue #12 开放；核查 main 为 `c0e38040ec5f389d6444e64b90e7adc42adfca62`，PR #11 与 #13 冻结提交工作流分别5/5、10/10成功。
- 本轮仅归档实际执行证据，不修改模块、测试、CI配置、生产过滤规则或历史数据，不新增实验执行次数。静态交互归因仅适用于1..12条冻结布尔保留规则、1..100000身份及可选硬约束域；不主张历史回溯覆盖、运行时间或内存优势，不由单条零独占贡献推出同时删除多条规则。INTERNAL/AI_AUTHORED；既有全流程代价负结果保留。

### V3.7.71 最小冲突核可复用模块（限定契约跨平台验收通过）

- [源码](algorithms/minimal_conflicts_v3771.mjs)、[独立测试](algorithms/tests/test_minimal_conflicts_v3771.mjs)，复用 [V3.7.71 原方法](experiments/minimal_conflict_v3771.py)（blob 82cf2ae0489a8a54b3cbeebe39fd039bd18fc535）。原冻结实验 [CI证据](https://github.com/meilin2026dh/pl5/actions/runs/45555844766) 保留：531441 个状态、199081 个冲突状态、668 个最小核；仅一阶至三阶核不能覆盖全部冲突。
- 接口限定 1..12 条冻结布尔保留规则、1..100000 个身份、可选硬约束域。三进制位分别表示不约束、排除、保留；返回完整最小冲突核台账、单约束删除后的具体见证、各状态剩余数量与最短冲突核长度。空硬域的空核长度为0，与无冲突的 null 区分。
- 独立 JavaScript 核心实际执行报告：`{"classification":"INTERNAL/AI_AUTHORED","cases":4096,"stateChecks":110592,"subsetChecks":512000,"coreChecks":11312,"witnessChecks":14352,"edges":13,"repeated":{"stateCount":531441,"emptyStates":523250,"cores":132},"fullDomain":{"base":100000,"retained":100},"emptyHardCore":0}`。三规则三身份的全部位图及硬域穷举，独立逐身份和逐子集参考检查；三规则两两兼容但三者冲突负对照、12重复规则、100000身份静态对照及空硬域边界。复现：`node docs/research/algorithms/tests/test_minimal_conflicts_v3771.mjs`。新增模块实际 Node 与双平台验收已通过，证据如下。
- 仅静态集合验证，不能证明历史回溯覆盖或实际运行效率优势；离线指数级枚举，不改变既有过滤规则、不作为默认过滤路径。INTERNAL/AI_AUTHORED；未增加计时试验，保留既有全部负结果。前一归档提交 c26ddb254c4ca768d587514afe2852656b8f35c0 的应用和专项CI均成功。

### V3.7.71 最小冲突核可复用模块跨平台验收（2026-11-29 UTC）

状态：**可复用研究模块验收通过（限定输入契约），未作为默认过滤路径验收。**

- 测试提交：`fffa3f39e776e56f83fabd1fd58e113016e2ee11`；模块 blob `3d6c052d13846a72881a9db389adc1b7346a1796`，独立测试 blob `b30e1dc16e14b41605b4d0ab032a8bf87aa10b37`。
- 复现：`node docs/research/algorithms/tests/test_minimal_conflicts_v3771.mjs`。
- [专项CI 46291530078](https://github.com/meilin2026dh/pl5/actions/runs/46291530078) 与 [应用CI 46291530087](https://github.com/meilin2026dh/pl5/actions/runs/46291530087) 均成功；核验专项运行 head SHA 与测试提交一致，两平台第28步实际命令执行成功，日志确认合并测试环境 311b184。
- [Windows job 141435996261](https://github.com/meilin2026dh/pl5/actions/runs/46291530078/job/141435996261)，实际报告时间 2026-11-29T17:52:39.8546086Z；[Ubuntu job 141435996498](https://github.com/meilin2026dh/pl5/actions/runs/46291530078/job/141435996498)，实际报告时间 2026-11-29T17:50:13.4996144Z。
- 两平台完整报告一致：`{"classification":"INTERNAL/AI_AUTHORED","cases":4096,"stateChecks":110592,"subsetChecks":512000,"coreChecks":11312,"witnessChecks":14352,"edges":13,"repeated":{"stateCount":531441,"emptyStates":523250,"cores":132},"fullDomain":{"base":100000,"retained":100},"emptyHardCore":0}`。
- 硬域为空的空冲突核、三规则两两兼容但整体冲突、12重复规则对照均保留。静态全域对照保留100个身份，压缩率99.9%，不作为历史回溯覆盖证据。离线指数级枚举，不主张实际运行效率或内存优势。既有低阶冲突识别不充分及V3.8.48全流程代价负结果保留。
- 本轮仅归档执行证据，不修改源码、测试、CI配置、生产过滤规则或历史数据，不增加实验执行次数。PR #11/#13/#34保持草稿，Issue #12开放，main维持 c0e38040ec5f389d6444e64b90e7adc42adfca62。INTERNAL/AI_AUTHORED。

### V3.7.35 / V3.7.31 精确等价组合剪枝可复用模块（限定契约跨平台验收通过）

- [源码](algorithms/exact_equivalent_pruning_v3735.mjs)、[独立测试](algorithms/tests/test_exact_equivalent_pruning_v3735.mjs)。复用 PR #13 冻结提交 53425be6a80533c219f097e023209776b3330f24 中 V3.7.35 等价剪枝（blob 073feaf174a8c4e04cda5d42fe42c89c9bb7fa57）及 V3.7.31 Bellman 递推（blob c8b1ee23aecb015c3cfcc4eaa58bf37fe49bc27b）；不新增过滤规则。
- 保留全集合交集不变，按最少规则、最少标量检查、最小规则位编码依次优化。排除签名直方图经子集 zeta 变换得到所有子集的候选数量；任意规则子集保留集包含全集合交集，故与全集合的数量相等即身份集合相等。最终以 BigInt 位图重新核验。返回全部极小等价核、全局必需规则、最佳顺序及结构代价，不将局部极小误作全局最少。
- JavaScript 核心实际执行：`{"classification":"INTERNAL/AI_AUTHORED","cases":4096,"subsetChecks":32768,"permutationChecks":65536,"coreChecks":6075,"edges":15,"fullDomain":{"base":100000,"retained":100,"subsets":4096,"transitions":24576,"equivalentSubsets":3969,"minimalCores":36,"chosenGenome":65,"chosenWork":101000,"originalWork":102000}}`。独立逐身份、逐子集及逐排列参考；全域重复规则对照、同数量异集合、局部极小与全局最少不同、空硬域、空交集及非法输入检查。全域对照保留100个身份，压缩率99.9%，由12条规则简化为2条且位图相同；仅静态内部对照。
- 复现：`node docs/research/algorithms/tests/test_exact_equivalent_pruning_v3735.mjs`。新增模块实际 Node 执行及双平台CI已核验，见下方。上轮归档提交 e998d537ce60d7b5f778bf81e3066798449edbf2 应用及专项CI已成功（46296462259、46296461948）。不增加既有CI时限或计时重复。
- 限定输入：1..12条冻结静态保留规则、1..100000身份、可选硬域。空规则子集可为最优，空交集不修复；只做等价简化，不是新增压缩目标优化。指数级离线枚举、标量检查结构代价不等同于实际运行时间；无历史回溯覆盖或内存优势证据，不作为默认路径。INTERNAL/AI_AUTHORED，保留全部既有负结果。

### V3.7.35 / V3.7.31 精确等价组合剪枝跨平台验收（2026-11-29 UTC）

状态：**可复用研究模块验收通过（限定输入契约），未作为默认过滤路径验收。**

- 测试提交：`a55724da9b69726a73cf47cfd98fc73ab1ce1bc3`；模块 blob `e8a9f58a620d7c58d6654e77f9a40a9e1e026d8e`，独立测试 blob `b157d040585bff9d71342c6df7ccb08dab2edff1`。
- 复现：`node docs/research/algorithms/tests/test_exact_equivalent_pruning_v3735.mjs`。
- [专项CI 46302453458](https://github.com/meilin2026dh/pl5/actions/runs/46302453458) 与 [应用CI 46302453488](https://github.com/meilin2026dh/pl5/actions/runs/46302453488) 均成功；专项两个平台第29步执行成功，日志确认合并测试环境 6caf069 包含冻结测试提交。
- [Windows job 141470206689](https://github.com/meilin2026dh/pl5/actions/runs/46302453458/job/141470206689)，实际报告 2026-11-29T19:47:40.8627354Z；[Ubuntu job 141470206958](https://github.com/meilin2026dh/pl5/actions/runs/46302453458/job/141470206958)，实际报告 2026-11-29T19:47:31.1425543Z。
- 两平台完整 JSON 输出一致：`{"classification":"INTERNAL/AI_AUTHORED","cases":4096,"subsetChecks":32768,"permutationChecks":65536,"coreChecks":6075,"edges":15,"fullDomain":{"base":100000,"retained":100,"subsets":4096,"transitions":24576,"equivalentSubsets":3969,"minimalCores":36,"chosenGenome":65,"chosenWork":101000,"originalWork":102000}}`。
- 12条规则简化至2条且位图相同，静态对照保留100个身份，压缩率99.9%；标量检查代价102000→101000，不计离线搜索代价，不能推出端到端时间或内存优势。局部极小不等于全局最少、同数量异集合、空硬域及空交集负对照保留。仅限1..12条冻结布尔保留规则及1..100000身份，不主张历史回溯覆盖优势。
- PR #11/#13/#34仍为草稿，Issue #12开放；main 核查为 `c0e38040ec5f389d6444e64b90e7adc42adfca62`，PR #11/#13冻结提交关联工作流成功数分别为 5/5、10/10。本轮仅归档执行证据，不修改模块、测试、CI配置、生产过滤规则或历史数据，不增加实验执行次数。INTERNAL/AI_AUTHORED；保留既有全部负结果。

### V3.7.31 加权过滤执行顺序可复用模块（限定契约跨平台验收通过）

- [源码](algorithms/weighted_filter_order_v3731.mjs)、[独立测试](algorithms/tests/test_weighted_filter_order_v3731.mjs)。复用 V3.7.31 Bellman 递推（blob c8b1ee23aecb015c3cfcc4eaa58bf37fe49bc27b）及已验收 V3.7.35 完整交集计数表；不重复生成位图或计数。固定所有规则，单规则对每个存活身份的标量代价为固定非负整数。逆 zeta 验证完整交集计数表可实现，拒绝仅低阶、非法或互相冲突的计数。后缀 Bellman 精确优化，按索引确定并列最优顺序。
- JavaScript 核心实际执行：`{"classification":"INTERNAL/AI_AUTHORED","configurations":4096,"weightedCases":16384,"permutationChecks":98304,"greedyLosses":27,"firstGreedyLoss":{"masks":[3,2,1],"hard":7,"w":[1,2,3],"optimalCost":9,"greedyCost":10},"edgeChecks":15,"fullDomain":{"base":100000,"retained":100,"unitCost":101100,"weightedCost":103500,"fixedCost":108000,"greedyCost":103500,"validationUpdates":24576,"transitions":24576,"strictBreakEvenVsFixed":"12","strictBreakEvenVsGreedy":null}}`。4096组静态配置、4种冻结代价、独立逐身份逐排列参考；全域12规则静态对照复用已验收计数表，等权结果与原算法一致；保留贪心失败及不可实现计数负对照。
- 复现：`node docs/research/algorithms/tests/test_weighted_filter_order_v3731.mjs`。前一归档提交 e540f48ec5aebf21904ca9dd63c91a4b9cde6ca1 专项及应用CI成功（46308281092、46308281154）。PR #11/#13 冻结提交CI分别5/5、10/10成功，PR #34 保持草稿，Issue #12 开放。
- 完整计数表的建立成本未包含在 DP 计数中；单次验证与优化各有 n*2^(n-1) 次结构更新，贪心比较另计。仅当调用方提供同单位的全部增量离线代价，才给出严格回本复用次数；示例代价50000为显式内部假设，不是实测。保留 V3.8.49 低阶信息不足及 V3.8.48 全流程代价负结果。仅静态集合和结构代价验证，未确认实际时间、内存或历史回溯覆盖优势；不作为默认路径。INTERNAL/AI_AUTHORED。

### V3.7.31 加权过滤执行顺序跨平台验收（2026-11-29 UTC）

状态：**可复用研究模块验收通过（限定输入契约），未作为默认过滤路径验收。**

- 测试提交：`44a6bfb74d810ea63b341b929bed2a05b92f9ffc`；模块 blob `b21a8acc2d5778e664375ee5548f100b87f5d004`，独立测试 blob `f8b061c86559d7f9984ecdc18acdeed4b50e2c69`。
- 复现：`node docs/research/algorithms/tests/test_weighted_filter_order_v3731.mjs`。
- [专项CI 46313871926](https://github.com/meilin2026dh/pl5/actions/runs/46313871926) 与 [应用CI 46313871917](https://github.com/meilin2026dh/pl5/actions/runs/46313871917) 均成功；两平台第30步实际执行成功，日志确认合并测试环境 367b3f3 包含冻结测试提交。
- [Windows job 141506177809](https://github.com/meilin2026dh/pl5/actions/runs/46313871926/job/141506177809)，实际报告 2026-11-29T21:50:44.7945009Z；[Ubuntu job 141506178688](https://github.com/meilin2026dh/pl5/actions/runs/46313871926/job/141506178688)，实际报告 2026-11-29T21:49:26.1647068Z。
- 两平台实际完整 JSON 输出一致：`{"classification":"INTERNAL/AI_AUTHORED","configurations":4096,"weightedCases":16384,"permutationChecks":98304,"greedyLosses":27,"firstGreedyLoss":{"masks":[3,2,1],"hard":7,"w":[1,2,3],"optimalCost":9,"greedyCost":10},"edgeChecks":15,"fullDomain":{"base":100000,"retained":100,"unitCost":101100,"weightedCost":103500,"fixedCost":108000,"greedyCost":103500,"validationUpdates":24576,"transitions":24576,"strictBreakEvenVsFixed":"12","strictBreakEvenVsGreedy":null}}`。
- 全域静态对照保留100个身份，压缩率99.9%；固定顺序代价108000，贪心与精确最优均为103500。相对固定顺序结构代价减少4.17%；相对贪心无额外收益。50000为显式假设的全部增量离线代价，同单位下至少复用12次才严格净收益；相对贪心无有限回本次数。27个贪心失效场景、不可实现计数及既有低阶信息与全流程代价负结果保留。
- 限定1..12条固定规则、完整可实现交集计数表、非负安全整数且恒定的单身份代价；不适用于共享资源代价或自适应规则。未实测端到端时间、内存或历史回溯覆盖优势，不改变默认过滤路径。完整计数表建设成本不在DP结构计数中。
- PR #11/#13/#34保持草稿，Issue #12开放；main 为 `c0e38040ec5f389d6444e64b90e7adc42adfca62`，PR #11/#13冻结提交关联CI分别5/5、10/10成功。本轮仅归档实际执行证据，不修改源码、测试、CI配置、生产过滤规则或历史数据，不增加实验执行次数。INTERNAL/AI_AUTHORED；五个可复用研究模块已完成限定契约跨平台验收。

### V4.0 静态独立贡献双轴证书（待跨平台验收）

- [研究架构](PL5_V4_RESEARCH_ARCHITECTURE.md)、[源码](algorithms/static_contribution_certificate_v4001.mjs)、[独立测试](algorithms/tests/test_static_contribution_certificate_v4001.mjs)。复用 V3.8.3 与 V3.8.9。结构细化与边际排除分别核验，显式标记残余空间清空；不新增过滤规则。
- JavaScript 核心检查：{"classification":"INTERNAL/AI_AUTHORED","configurations":4096,"pairChecks":3072,"witnessChecks":360,"types":[3123,613,252,108],"edges":8,"negativeControls":3}。复现：`node docs/research/algorithms/tests/test_static_contribution_certificate_v4001.mjs`。独立 Node 及双平台 CI 待验收。仅固定布尔位图及静态集合证书；不主张统计独立性、历史回溯覆盖或实际运行效率优势。INTERNAL/AI_AUTHORED。

### V4.0 静态独立贡献双轴证书跨平台验收（2026-11-30 UTC）

状态：**可复用研究模块通过限定输入契约验收，未作为默认过滤路径验收。**

- 测试提交 `fa7e2ae37f64bb05a590e799ce305dbfa9aad37b`，源码 blob `a2c128a476d70b81969e469ac538f81078bfa05d`，测试 blob `a981347e494b44c6b97546b77d9de3be96be1029`。
- [专项CI 46341367392](https://github.com/meilin2026dh/pl5/actions/runs/46341367392) 与 [应用CI 46341367401](https://github.com/meilin2026dh/pl5/actions/runs/46341367401) 均成功。直接核查两平台第32步实际执行日志，合并测试环境 7cac559 包含冻结测试提交。第31步组合搜索指标审计亦实际执行成功，指标接口修复仍待单独完成。
- [Ubuntu job 141593563588](https://github.com/meilin2026dh/pl5/actions/runs/46341367392/job/141593563588)，实际输出 2026-11-30T02:34:34.9824183Z；[Windows job 141593563961](https://github.com/meilin2026dh/pl5/actions/runs/46341367392/job/141593563961)，实际输出 2026-11-30T02:36:20.0889787Z。
- 两平台完整输出一致：`{"classification":"INTERNAL/AI_AUTHORED","configurations":4096,"pairChecks":3072,"witnessChecks":360,"types":[3123,613,252,108],"edges":8,"negativeControls":3}`。
- 复现：`node docs/research/algorithms/tests/test_static_contribution_certificate_v4001.mjs`。固定布尔保留位图、0..12条基线规则及1..100000身份；结构细化与边际排除是不同指标，保留四类对照、同排除量异细化、空域和残余空间清空反例。当前实际穷举验证为小域输入，不将100000身份上限视为已执行的全域测试；不主张统计独立性、历史回溯覆盖或实际运行效率优势。
- main 核查为 `c0e38040ec5f389d6444e64b90e7adc42adfca62`；PR #11/#13 冻结提交关联CI分别5/5、10/10成功，PR #11/#13/#34保持草稿，Issue #12开放。六个可复用研究模块均已完成各自限定契约跨平台检查。本轮仅归档执行证据，不新增实验执行次数或改变源码、CI配置、生产过滤规则及历史数据。保留 V3.8.48 全流程代价负结果、V3.8.49 低阶信息不足、组合搜索指标并列最优口径限制及全部既有负结果。INTERNAL/AI_AUTHORED。

### V4.0.02 固定规模静态分辨量精确尾部证书（待跨平台验收）

- [数学与证据协议](STATIC_DISTINCTION_EVIDENCE_V4002.md)、[源码](algorithms/static_distinction_tail_v4002.mjs)、[独立测试](algorithms/tests/test_static_distinction_tail_v4002.mjs)。复用 V3.8.8 冻结规模比较器，从矩扩展至精确整数分布与包含并列的上尾计数。限定1..32抽象身份、固定分区及规模；不替代 V3.8.10 分层条件模型。
- JavaScript 核心实际执行：{"classification":"INTERNAL/AI_AUTHORED","cases":782,"subsets":23954,"tails":1815,"calibrations":1815,"degenerate":279,"edges":9,"large":{"total":601080390,"tail":165636900},"equalMeanDifferentTails":{"a":18,"b":8,"total":20}}。复现：`node docs/research/algorithms/tests/test_static_distinction_tail_v4002.mjs`。当前头部双平台 CI 已验收：运行 `48340176035`，Windows `148432118042`、Ubuntu `148432118327`，第33步成功。证据仍不主张历史回溯覆盖或全域尾部证据、运行效率优势；不修改默认路径。既有负结果保留。

### V4.0.02 固定规模静态分辨量精确尾部证书跨平台验收（2026-11-30 UTC）

状态：**可复用研究模块验收通过（限定输入契约），未作为默认过滤路径验收。**

- 测试提交：`53ab5d336c5e6b2c78050066e647ef91ca2e80a2`；模块 blob `95054eebc3fd3078d443bdf030dd45dd7259dc12`，独立测试 blob `27687fff6b48b1c9e4b4b77ed47cce0b42995c33`。
- 复现：`node docs/research/algorithms/tests/test_static_distinction_tail_v4002.mjs`。
- [专项CI](https://github.com/meilin2026dh/pl5/actions/runs/46348291819)、[应用CI](https://github.com/meilin2026dh/pl5/actions/runs/46348291813) 均成功。直接核查两平台第33步实际 Node 命令与输出：[Ubuntu job 141615685654](https://github.com/meilin2026dh/pl5/actions/runs/46348291819/job/141615685654) 2026-11-30T03:42:36.3765350Z；[Windows job 141615685944](https://github.com/meilin2026dh/pl5/actions/runs/46348291819/job/141615685944) 2026-11-30T03:43:43.8093179Z。
- 两平台完整实际报告一致：`{"classification":"INTERNAL/AI_AUTHORED","cases":782,"subsets":23954,"tails":1815,"calibrations":1815,"degenerate":279,"edges":9,"large":{"total":601080390,"tail":165636900},"equalMeanDifferentTails":{"a":18,"b":8,"total":20}}`。
- 782组配置、23954个独立枚举子集、1815项尾部检查与1815项离散校准检查（两类计数分别记录）、279组退化分布、9项非法输入均通过。保留同均值异分布等负对照。
- 仅限1..32个抽象身份的固定规模静态集合模型；不主张100000域可扩展性、历史回溯覆盖、实际运行效率或未冻结检验族的统计有效性。后续多重试验控制与冻结检验族仍需单独接口验收。INTERNAL/AI_AUTHORED。
- PR #11/#13/#34仍为草稿，Issue #12开放；PR #11所见main基准为 c0e38040ec5f389d6444e64b90e7adc42adfca62。本轮只归档已完成执行证据，不修改算法、测试、CI配置、生产过滤规则或历史数据，不增加实验执行次数。当前七个可复用模块已完成限定契约跨平台验收。

### V4.0.03 冻结过滤规则检验族与多重试验控制（待跨平台验收）

- [数学与接口协议](FROZEN_FILTER_EVIDENCE_FAMILY_V4003.md)、[源码](algorithms/frozen_family_audit_v4003.mjs)、[独立测试](algorithms/tests/test_frozen_family_audit_v4003.mjs)。复用 V4.0.02 精确尾部计数。完整冻结清单、绑定标识、未解决项阻断、BigInt 精确 Holm 与 Bonferroni 校正；不新增过滤规则。
- JavaScript 核心实际执行：{"classification":"INTERNAL/AI_AUTHORED","familyChecks":70,"tailChecks":210,"adjustedChecks":210,"partialNullChecks":70,"holmAny":28,"bonfAny":28,"partialNullAny":28,"invalid":17,"boundedFamily":64,"stepDown":{"holm":2,"bonferroni":1},"unresolvedBlocked":true}。复现：`node docs/research/algorithms/tests/test_frozen_family_audit_v4003.mjs`。当前头部双平台 CI 已验收：运行 `48340176035`，Windows `148432118042`、Ubuntu `148432118327`，第34步成功。固定静态比较模型、每项1..32身份、每族1..64项。外部标识不证明时间顺序或数据内容，须另行核验冻结及边际有效性。INTERNAL/AI_AUTHORED，不主张历史回溯覆盖、全域扩展性或运行效率优势。
