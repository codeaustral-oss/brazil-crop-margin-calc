// Brazilian crop margin (R$/ha) & breakeven sacas/ha calculator (PT-BR / EN).
export const CROP_PRESETS = {
  soja: { labelPt: "Soja (Mato Grosso)", labelEn: "Soybeans (Mato Grosso)", unit: "sc 60kg", yieldPerHa: 62, pricePerUnit: 122, seeds: 560, fertilizer: 1480, cropProtection: 1320, opsDiesel: 780, leaseFreight: 1150 },
  milho: { labelPt: "Milho Safrinha", labelEn: "2nd-Crop Corn (Safrinha)", unit: "sc 60kg", yieldPerHa: 108, pricePerUnit: 56, seeds: 790, fertilizer: 1520, cropProtection: 740, opsDiesel: 720, leaseFreight: 650 },
  cafe: { labelPt: "Café Arábica (MG)", labelEn: "Arabica Coffee (Minas Gerais)", unit: "sc 60kg", yieldPerHa: 34, pricePerUnit: 1380, seeds: 350, fertilizer: 5200, cropProtection: 3400, opsDiesel: 8900, leaseFreight: 4200 },
  algodao: { labelPt: "Algodão Pluma (MT/BA)", labelEn: "Cotton Lint (MT/BA)", unit: "@ 15kg", yieldPerHa: 120, pricePerUnit: 136, seeds: 1150, fertilizer: 3650, cropProtection: 4450, opsDiesel: 2350, leaseFreight: 1600 },
  cana: { labelPt: "Cana-de-Açúcar (SP)", labelEn: "Sugarcane (São Paulo)", unit: "ton", yieldPerHa: 85, pricePerUnit: 162, seeds: 980, fertilizer: 2250, cropProtection: 1120, opsDiesel: 3450, leaseFreight: 2400 },
};

export function calculateCropMargin({
  areaHa = 500,
  yieldPerHa = 62,
  pricePerUnit = 122,
  seeds = 560,
  fertilizer = 1480,
  cropProtection = 1320,
  opsDiesel = 780,
  leaseFreight = 1150,
} = {}) {
  const grossRevenuePerHa = Math.round(yieldPerHa * pricePerUnit);
  const totalCostPerHa = Math.round(seeds + fertilizer + cropProtection + opsDiesel + leaseFreight);
  const netMarginPerHa = grossRevenuePerHa - totalCostPerHa;
  const marginPct = grossRevenuePerHa > 0 ? Number(((netMarginPerHa / grossRevenuePerHa) * 100).toFixed(1)) : 0;
  const breakevenYield = pricePerUnit > 0 ? Number((totalCostPerHa / pricePerUnit).toFixed(1)) : null;
  const costPerUnit = yieldPerHa > 0 ? Number((totalCostPerHa / yieldPerHa).toFixed(2)) : null;
  const totalFarmProfit = Math.round(netMarginPerHa * areaHa);
  const sensitivity = [-0.15, -0.075, 0, 0.075, 0.15].map(delta => {
    const p = Number((pricePerUnit * (1 + delta)).toFixed(2));
    const margin = Math.round(yieldPerHa * p - totalCostPerHa);
    return { deltaPct: Math.round(delta * 100), price: p, marginPerHa: margin };
  });
  return {
    grossRevenuePerHa,
    totalCostPerHa,
    netMarginPerHa,
    marginPct,
    breakevenYield,
    costPerUnit,
    totalFarmProfit,
    sensitivity,
  };
}
