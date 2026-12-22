const LEFT = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
/** Which of the left six digits use the mirrored set, chosen by the first digit. */
const PARITY = ["000000", "001011", "001101", "001110", "010011", "011001", "011100", "010101", "010110", "011010"];

const invert = (bits: string) => [...bits].map((bit) => (bit === "0" ? "1" : "0")).join("");
const mirror = (bits: string) => [...bits].reverse().join("");

/** Add the EAN-13 check digit to twelve digits. */
export function ean13(twelve: string) {
  if (!/^\d{12}$/.test(twelve)) throw new Error("EAN-13 needs twelve digits");
  const sum = [...twelve].reduce((all, digit, i) => all + Number(digit) * (i % 2 ? 3 : 1), 0);
  return twelve + ((10 - (sum % 10)) % 10);
}

/** The 95 modules of an EAN-13 symbol, 1 for a bar. */
export function modules(code: string) {
  const digits = [...code].map(Number);
  const parity = PARITY[digits[0]];
  const left = digits.slice(1, 7).map((digit, i) => (parity[i] === "0" ? LEFT[digit] : mirror(invert(LEFT[digit]))));
  const right = digits.slice(7).map((digit) => invert(LEFT[digit]));
  return `101${left.join("")}01010${right.join("")}101`;
}
