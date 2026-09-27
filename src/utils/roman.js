const NUMERALS = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
  [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
  [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

export function toRoman(n) {
  let out = "";
  for (const [value, symbol] of NUMERALS) {
    while (n >= value) {
      out += symbol;
      n -= value;
    }
  }
  return out;
}

// { month: "Aug", year: 2024 } + { month: "Sep", year: 2024 } -> "Aug — Sep 2024" / "AUG — SEP MMXXIV"
export function formatPeriod(from, to, roman) {
  const year = (y) => (roman ? toRoman(y) : String(y));
  const month = (m) => (roman ? m.toUpperCase() : m);
  const part = (d, withYear) =>
    [d.month && month(d.month), withYear && year(d.year)].filter(Boolean).join(" ");

  if (!to) return `${part(from, true)} — ${roman ? "PRESENT" : "Present"}`;
  if (from.year === to.year && from.month && to.month) {
    return `${part(from, false)} — ${part(to, true)}`;
  }
  return `${part(from, true)} — ${part(to, true)}`;
}
