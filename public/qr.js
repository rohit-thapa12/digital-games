// Minimal QR code encoder: byte mode, error correction L, versions 1-5 (up to 106 bytes, enough for a payment link).
// shortcut: always uses mask 0 and single-block versions; move to a library if longer text is ever needed.
const QR_DATA = [0, 19, 34, 55, 80, 108]; // data codewords per version
const QR_ECC = [0, 7, 10, 15, 20, 26]; // error-correction codewords per version

// Multiply in GF(256) with the QR polynomial 0x11d.
function qrMul(a, b) {
  let z = 0;
  for (let i = 7; i >= 0; i--) z = ((z << 1) ^ ((z >> 7) * 0x11d)) ^ (((b >> i) & 1) * a);
  return z;
}

// Reed-Solomon error-correction bytes.
function qrEcc(data, n) {
  const gen = Array(n).fill(0);
  gen[n - 1] = 1;
  for (let i = 0, root = 1; i < n; i++, root = qrMul(root, 2)) {
    for (let j = 0; j < n; j++) gen[j] = qrMul(gen[j], root) ^ (j + 1 < n ? gen[j + 1] : 0);
  }
  const rem = Array(n).fill(0);
  for (const b of data) {
    const f = b ^ rem.shift();
    rem.push(0);
    gen.forEach((g, i) => { rem[i] ^= qrMul(g, f); });
  }
  return rem;
}

// Returns rows of booleans (true = dark module).
function qrMatrix(text) {
  const bytes = [...new TextEncoder().encode(text)];
  const version = QR_DATA.findIndex((d) => bytes.length <= d - 2);
  if (version < 1) throw new Error('Text is too long for this QR code.');

  // Mode (0100), length and bytes as half-bytes, ending with the 0000 terminator.
  const half = [4, ...[bytes.length, ...bytes].flatMap((b) => [b >> 4, b & 15]), 0];
  const data = [];
  for (let i = 0; i < half.length; i += 2) data.push((half[i] << 4) | half[i + 1]);
  for (let pad = 0xec; data.length < QR_DATA[version]; pad ^= 0xec ^ 0x11) data.push(pad);
  const code = [...data, ...qrEcc(data, QR_ECC[version])];

  const size = version * 4 + 17;
  const m = Array.from({ length: size }, () => Array(size).fill(null));
  const set = (x, y, dark) => { if (m[y]?.[x] !== undefined) m[y][x] = !!dark; };

  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  const square = (cx, cy, r, light) => {
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) set(cx + dx, cy + dy, !light.includes(Math.max(Math.abs(dx), Math.abs(dy))));
  };
  [[3, 3], [size - 4, 3], [3, size - 4]].forEach(([x, y]) => square(x, y, 4, [2, 4]));
  if (version > 1) square(size - 7, size - 7, 2, [1]);

  // Format information: level L, mask 0.
  const format = 1 << 3;
  let rem = format;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
  const bits = ((format << 10) | rem) ^ 0x5412;
  for (let i = 0; i < 15; i++) {
    const bit = (bits >> i) & 1;
    if (i < 8) { set(8, i < 6 ? i : i + 1, bit); set(size - 1 - i, 8, bit); }
    else { set(i === 8 ? 7 : 14 - i, 8, bit); set(8, size - 15 + i, bit); }
  }
  set(8, size - 8, true);

  // Data zigzags upward and downward in two-module columns, skipping the timing column.
  let n = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const up = ((right + 1) & 2) === 0;
    for (let i = 0; i < size; i++) {
      const y = up ? size - 1 - i : i;
      for (const x of [right, right - 1]) {
        if (m[y][x] !== null) continue;
        const bit = n < code.length * 8 ? (code[n >> 3] >> (7 - (n & 7))) & 1 : 0;
        m[y][x] = !!(bit ^ ((x + y) % 2 === 0 ? 1 : 0));
        n++;
      }
    }
  }
  return m;
}
