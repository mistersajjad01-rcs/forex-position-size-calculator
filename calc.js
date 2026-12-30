/* Position size maths. USD accounts only. Works in the browser and in Node. */
const PAIRS = {
  EURUSD:{pip:0.0001,size:100000}, GBPUSD:{pip:0.0001,size:100000},
  AUDUSD:{pip:0.0001,size:100000}, NZDUSD:{pip:0.0001,size:100000},
  USDJPY:{pip:0.01,size:100000},   USDCHF:{pip:0.0001,size:100000},
  USDCAD:{pip:0.0001,size:100000}, XAUUSD:{pip:0.1,size:100}
};

function positionSize({pair, balance, riskPct, entry, stop, target}) {
  const spec = PAIRS[pair];
  if (!spec) throw new Error('Choose a supported pair.');
  for (const [name, v] of Object.entries({balance, riskPct, entry, stop}))
    if (!(v > 0 && Number.isFinite(v))) throw new Error(`Enter a positive number for ${name === 'riskPct' ? 'risk' : name}.`);
  if (riskPct > 100) throw new Error('Risk cannot exceed 100%.');
  if (entry === stop) throw new Error('Stop loss must differ from entry.');
  const long = stop < entry;
  const hasTarget = target > 0;
  if (hasTarget && (long ? target <= entry : target >= entry))
    throw new Error('Take profit must be on the opposite side of entry from the stop loss.');

  const stopPips = Math.abs(entry - stop) / spec.pip;
  // USD-base pairs: convert the quote currency to USD at the stop price.
  const toUsd = pair.startsWith('USD') ? 1 / stop : 1;
  const lossPerLot = stopPips * spec.pip * spec.size * toUsd;
  const budget = balance * riskPct / 100;
  const lots = Math.floor(budget / lossPerLot * 100 + 1e-7) / 100; // always round down

  return {
    direction: long ? 'Buy' : 'Sell',
    stopPips, lots, budget,
    loss: lots * lossPerLot,
    rewardRisk: hasTarget ? Math.abs(target - entry) / Math.abs(entry - stop) : null
  };
}
if (typeof module !== 'undefined') module.exports = {positionSize, PAIRS};
