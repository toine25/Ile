// The wind's overall strength: it rises and falls slowly over minutes (0.48 calm … 1.12 strong).
// Its direction stays put (the clouds scroll along it).
export function windStrength(t) {
  return 0.8 + 0.22 * Math.sin(t * 0.013) + 0.1 * Math.sin(t * 0.031 + 1.7);
}

/** The gust field at (x, z), the same as windGust() in the shaders (shading.js). wind: uWind; k: uWindK. */
export function windGust(x, z, t, wind, k) {
  const l = Math.hypot(wind[0], wind[1]) || 1, wx = wind[0] / l, wz = wind[1] / l;
  const a = (x * wx + z * wz) * 0.045 - t * 0.9 + Math.sin((x * -wz + z * wx) * 0.021 + t * 0.07) * 1.8;
  const g = 0.5 + 0.5 * Math.sin(a);
  return k * (0.35 + 0.65 * g * g);
}
