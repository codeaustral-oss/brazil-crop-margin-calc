import test from "node:test";
import assert from "node:assert/strict";
import { CROP_PRESETS, calculateCropMargin } from "./calc.mjs";

test("computes Mato Grosso soybean margin and breakeven sacas/ha", () => {
  const res = calculateCropMargin({ areaHa: 1000, ...CROP_PRESETS.soja });
  assert.equal(res.grossRevenuePerHa, 7564);
  assert.equal(res.totalCostPerHa, 5290);
  assert.equal(res.netMarginPerHa, 2274);
  assert.equal(res.breakevenYield, 43.4);
  assert.equal(res.sensitivity.length, 5);
});
