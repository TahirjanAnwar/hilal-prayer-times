// Magnetic declination: how far a compass needle points away from true north at a place.
// A phone's compass shows magnetic north, the Qibla direction is counted from true north,
// so the Qibla finder adds this angle. Without it the arrow is off by up to 20 degrees and
// more in parts of the world.
//
// This is the World Magnetic Model 2025 (NOAA/NCEI and the British Geological Survey,
// public domain), valid from 2025.0 to 2030.0. After 2030 it slowly drifts: replace the
// table with the next model then. The table and the result are checked against NOAA's
// published test values by scripts/test-magnetic.js.

const EPOCH = 2025.0;
const NMAX = 12;
// Per degree n = 1..12, per order m = 0..n: [g, h, g per year, h per year] in nanotesla.
const WMM = [
  [[-29351.8, 0, 12, 0], [-1410.8, 4545.4, 9.7, -21.5]],
  [[-2556.6, 0, -11.6, 0], [2951.1, -3133.6, -5.2, -27.7], [1649.3, -815.1, -8, -12.1]],
  [[1361, 0, -1.3, 0], [-2404.1, -56.6, -4.2, 4], [1243.8, 237.5, 0.4, -0.3], [453.6, -549.5, -15.6, -4.1]],
  [[895, 0, -1.6, 0], [799.5, 278.6, -2.4, -1.1], [55.7, -133.9, -6, 4.1], [-281.1, 212, 5.6, 1.6], [12.1, -375.6, -7, -4.4]],
  [[-233.2, 0, 0.6, 0], [368.9, 45.4, 1.4, -0.5], [187.2, 220.2, 0, 2.2], [-138.7, -122.9, 0.6, 0.4], [-142, 43, 2.2, 1.7], [20.9, 106.1, 0.9, 1.9]],
  [[64.4, 0, -0.2, 0], [63.8, -18.4, -0.4, 0.3], [76.9, 16.8, 0.9, -1.6], [-115.7, 48.8, 1.2, -0.4], [-40.9, -59.8, -0.9, 0.9], [14.9, 10.9, 0.3, 0.7], [-60.7, 72.7, 0.9, 0.9]],
  [[79.5, 0, 0, 0], [-77, -48.9, -0.1, 0.6], [-8.8, -14.4, -0.1, 0.5], [59.3, -1, 0.5, -0.8], [15.8, 23.4, -0.1, 0], [2.5, -7.4, -0.8, -1], [-11.1, -25.1, -0.8, 0.6], [14.2, -2.3, 0.8, -0.2]],
  [[23.2, 0, -0.1, 0], [10.8, 7.1, 0.2, -0.2], [-17.5, -12.6, 0, 0.5], [2, 11.4, 0.5, -0.4], [-21.7, -9.7, -0.1, 0.4], [16.9, 12.7, 0.3, -0.5], [15, 0.7, 0.2, -0.6], [-16.8, -5.2, 0, 0.3], [0.9, 3.9, 0.2, 0.2]],
  [[4.6, 0, 0, 0], [7.8, -24.8, -0.1, -0.3], [3, 12.2, 0.1, 0.3], [-0.2, 8.3, 0.3, -0.3], [-2.5, -3.3, -0.3, 0.3], [-13.1, -5.2, 0, 0.2], [2.4, 7.2, 0.3, -0.1], [8.6, -0.6, -0.1, -0.2], [-8.7, 0.8, 0.1, 0.4], [-12.9, 10, -0.1, 0.1]],
  [[-1.3, 0, 0.1, 0], [-6.4, 3.3, 0, 0], [0.2, 0, 0.1, 0], [2, 2.4, 0.1, -0.2], [-1, 5.3, 0, 0.1], [-0.6, -9.1, -0.3, -0.1], [-0.9, 0.4, 0, 0.1], [1.5, -4.2, -0.1, 0], [0.9, -3.8, -0.1, -0.1], [-2.7, 0.9, 0, 0.2], [-3.9, -9.1, 0, 0]],
  [[2.9, 0, 0, 0], [-1.5, 0, 0, 0], [-2.5, 2.9, 0, 0.1], [2.4, -0.6, 0, 0], [-0.6, 0.2, 0, 0.1], [-0.1, 0.5, -0.1, 0], [-0.6, -0.3, 0, 0], [-0.1, -1.2, 0, 0.1], [1.1, -1.7, -0.1, 0], [-1, -2.9, -0.1, 0], [-0.2, -1.8, -0.1, 0], [2.6, -2.3, -0.1, 0]],
  [[-2, 0, 0, 0], [-0.2, -1.3, 0, 0], [0.3, 0.7, 0, 0], [1.2, 1, 0, -0.1], [-1.3, -1.4, 0, 0.1], [0.6, 0, 0, 0], [0.6, 0.6, 0.1, 0], [0.5, -0.1, 0, 0], [-0.1, 0.8, 0, 0], [-0.4, 0.1, 0, 0], [-0.2, -1, -0.1, 0], [-1.3, 0.1, 0, 0], [-0.7, 0.2, -0.1, -0.1]],
];

// WGS 84 ellipsoid and the model's reference radius, in km.
const A = 6378.137;
const E2 = (1 / 298.257223563) * (2 - 1 / 298.257223563);
const RE = 6371.2;

// Schmidt quasi-normalisation factors, as the model's coefficients expect them.
const SCHMIDT = [[1]];
for (let n = 1; n <= NMAX; n++) {
  SCHMIDT[n] = [SCHMIDT[n - 1][0] * (2 * n - 1) / n];
  for (let m = 1; m <= n; m++) SCHMIDT[n][m] = SCHMIDT[n][m - 1] * Math.sqrt((n - m + 1) * (m === 1 ? 2 : 1) / (n + m));
}

function decimalYear(date) {
  const y = date.getUTCFullYear();
  const start = Date.UTC(y, 0, 1);
  return y + (date.getTime() - start) / (Date.UTC(y + 1, 0, 1) - start);
}

// The field at a place: north (x), east (y) and down (z) in nanotesla.
// lat, lon in degrees (geodetic), year as a decimal year, height in km above the ellipsoid.
function field(lat, lon, year, height = 0) {
  const rad = Math.PI / 180;
  const phi = lat * rad;
  const lam = lon * rad;
  // Geodetic to geocentric: distance from the Earth's centre and the latitude seen from there.
  const rc = A / Math.sqrt(1 - E2 * Math.sin(phi) ** 2);
  const p = (rc + height) * Math.cos(phi);
  const zz = (rc * (1 - E2) + height) * Math.sin(phi);
  const r = Math.hypot(p, zz);
  const ct = zz / r;                    // cosine of the colatitude
  const st = Math.max(p / r, 1e-10);    // its sine (never 0, so the poles do not divide by zero)
  const dt = year - EPOCH;

  // Legendre functions P and their derivatives dP along the colatitude (Gauss-normalised).
  const P = [[1]];
  const dP = [[0]];
  let x = 0;
  let y = 0;
  let z = 0;
  for (let n = 1; n <= NMAX; n++) {
    P[n] = [];
    dP[n] = [];
    const ar = (RE / r) ** (n + 2);
    for (let m = 0; m <= n; m++) {
      if (m === n) {
        P[n][m] = st * P[n - 1][m - 1];
        dP[n][m] = st * dP[n - 1][m - 1] + ct * P[n - 1][m - 1];
      } else {
        const k = n > 1 ? ((n - 1) ** 2 - m * m) / ((2 * n - 1) * (2 * n - 3)) : 0;
        const p2 = n > 1 && m <= n - 2 ? P[n - 2][m] : 0;
        const d2 = n > 1 && m <= n - 2 ? dP[n - 2][m] : 0;
        P[n][m] = ct * P[n - 1][m] - k * p2;
        dP[n][m] = ct * dP[n - 1][m] - st * P[n - 1][m] - k * d2;
      }
      const c = WMM[n - 1][m];
      const g = (c[0] + dt * c[2]) * SCHMIDT[n][m];
      const h = (c[1] + dt * c[3]) * SCHMIDT[n][m];
      const cos = Math.cos(m * lam);
      const sin = Math.sin(m * lam);
      x += ar * (g * cos + h * sin) * dP[n][m];
      y += ar * m * (g * sin - h * cos) * P[n][m] / st;
      z -= ar * (n + 1) * (g * cos + h * sin) * P[n][m];
    }
  }
  // Back from the geocentric to the geodetic directions (a small turn in the north-down plane).
  const psi = Math.asin(ct) - phi;
  return { x: x * Math.cos(psi) - z * Math.sin(psi), y, z: x * Math.sin(psi) + z * Math.cos(psi) };
}

// Degrees to add to a magnetic compass heading to get the true heading (east is positive).
function declination(lat, lon, date = new Date()) {
  const f = field(lat, lon, decimalYear(date));
  return Math.atan2(f.y, f.x) * 180 / Math.PI;
}

module.exports = { declination, field, decimalYear };
