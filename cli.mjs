#!/usr/bin/env node
import { loadKernel } from './index.mjs';
const k = await loadKernel();
console.log(JSON.stringify({ ok: true, left_safe: k.sql_pushdown_safe(0, 1, 1, 1), unnest_ok: Number(k.sql_subquery_unnest_safe(0n, 0n, 0n, 1n)), col_x: k.sql_dead_col_prune_ratio(48, 5, 768), save_mo: k.sql_cloud_monthly_savings_usd(100, 2.0, 20.0, 5.0) }));
