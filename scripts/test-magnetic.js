// Checks web/magnetic.js against the official test values of the World Magnetic Model 2025
// (NOAA NCEI, "Test Values for WMM2025"). Run: node scripts/test-magnetic.js
const { field, declination } = require('../web/magnetic');

// date, height (km), latitude, longitude, X, Y, Z (nT), declination (degrees)
const TESTS = [
  [2025.0, 0, 80, 0, 6521.6, 145.9, 54791.5, 1.28],
  [2025.0, 0, 0, 120, 39677.8, -109.6, -10580.2, -0.16],
  [2025.0, 0, -80, 240, 6117.5, 15751.9, -52022.5, 68.78],
  [2025.0, 100, 80, 0, 6216.0, 92.4, 52598.8, 0.85],
  [2025.0, 100, 0, 120, 37688.6, -96.2, -10152.1, -0.15],
  [2025.0, 100, -80, 240, 5907.6, 14780.3, -49540.7, 68.21],
  [2027.5, 0, 80, 0, 6500.8, 294.5, 54869.4, 2.59],
  [2027.5, 0, 0, 120, 39701.6, -167.4, -10381.8, -0.24],
  [2027.5, 0, -80, 240, 6200.7, 15730.3, -51783.7, 68.49],
  [2027.5, 100, 80, 0, 6196.7, 233.8, 52670.5, 2.16],
  [2027.5, 100, 0, 120, 37711.5, -148.7, -9969.8, -0.23],
  [2027.5, 100, -80, 240, 5984.0, 14760.1, -49317.7, 67.93],
];

let worst = 0;
let failed = 0;
for (const [year, h, lat, lon, X, Y, Z, D] of TESTS) {
  const f = field(lat, lon, year, h);
  const d = Math.atan2(f.y, f.x) * 180 / Math.PI;
  const off = Math.max(Math.abs(f.x - X), Math.abs(f.y - Y), Math.abs(f.z - Z));
  worst = Math.max(worst, off);
  const ok = off <= 0.06 && Math.abs(d - D) <= 0.0051;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${year} h=${h} lat=${lat} lon=${lon}  X=${f.x.toFixed(1)} Y=${f.y.toFixed(1)} Z=${f.z.toFixed(1)} D=${d.toFixed(2)}  (expected ${X} ${Y} ${Z} ${D})`);
}
console.log(`largest difference: ${worst.toFixed(3)} nT`);
// A few places, for a feeling of the size of the correction today.
for (const [name, lat, lon] of [['Amsterdam', 52.37, 4.9], ['Istanbul', 41.01, 28.98], ['Urumqi', 43.83, 87.62], ['Moscow', 55.75, 37.62], ['New York', 40.71, -74.01], ['Cape Town', -33.92, 18.42], ['Makkah', 21.42, 39.83]]) {
  console.log(`${name}: ${declination(lat, lon).toFixed(1)}°`);
}
if (failed) { console.error(`${failed} test value(s) do not match`); process.exit(1); }
