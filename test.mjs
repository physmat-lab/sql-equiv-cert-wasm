import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadKernel } from './index.mjs';
const mod = new WebAssembly.Module(fs.readFileSync(new URL('./sql_equiv_cert_wasm.wasm', import.meta.url)));
assert.equal(WebAssembly.Module.imports(mod).length, 0, '0 imports');
const k = await loadKernel();
assert.equal(k.sql_3vl_and(1, -1), -1); assert.equal(k.sql_pushdown_safe(0, 1, 1, 1), 0); assert.equal(k.sql_subquery_unnest_safe(0n, 0n, 0n, 1n), 1n); assert.ok(k.sql_dead_col_prune_ratio(48, 5, 768) > 8); assert.ok(k.sql_cloud_monthly_savings_usd(100, 2.0, 20.0, 5.0) > 25000);
console.log('PASS: sql_equiv_cert_wasm 0-import WASM32 verified');
