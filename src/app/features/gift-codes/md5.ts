/** Shift amounts of each MD5 round (RFC 1321). */
const SHIFTS = [
  [7, 12, 17, 22],
  [5, 9, 14, 20],
  [4, 11, 16, 23],
  [6, 10, 15, 21],
];

const SINES = Array.from({ length: 64 }, (_, i) =>
  Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32)
);

/**
 * MD5 as lowercase hex. The browser's `crypto.subtle` leaves MD5 out, and the gift code
 * service signs its requests with it. Never use it for anything that has to be secure.
 */
export function md5(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const padded = new Uint8Array((((bytes.length + 8) >> 6) + 1) * 64);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, (bytes.length << 3) >>> 0, true);

  const state = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  for (let block = 0; block < padded.length; block += 64) {
    let [a, b, c, d] = state;
    for (let i = 0; i < 64; i++) {
      const round = i >> 4;
      let mix: number;
      let word: number;
      if (round === 0) {
        mix = (b & c) | (~b & d);
        word = i;
      } else if (round === 1) {
        mix = (d & b) | (~d & c);
        word = (5 * i + 1) % 16;
      } else if (round === 2) {
        mix = b ^ c ^ d;
        word = (3 * i + 5) % 16;
      } else {
        mix = c ^ (b | ~d);
        word = (7 * i) % 16;
      }
      const sum =
        (a + mix + SINES[i] + view.getUint32(block + word * 4, true)) | 0;
      const shift = SHIFTS[round][i % 4];
      a = d;
      d = c;
      c = b;
      b = (b + ((sum << shift) | (sum >>> (32 - shift)))) | 0;
    }
    [a, b, c, d].forEach((value, i) => (state[i] = (state[i] + value) | 0));
  }

  const result = new DataView(new ArrayBuffer(16));
  state.forEach((value, i) => result.setInt32(i * 4, value, true));
  return Array.from(new Uint8Array(result.buffer), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');
}
