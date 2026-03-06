export function fnv1a(str) {
  let h = BigInt("14695981039346656037");
  const prime = BigInt("1099511628211");
  for (let i = 0; i < str.length; i++) {
    h ^= BigInt(str.charCodeAt(i));
    h = BigInt.asUintN(64, h * prime);
  }
  return h.toString(16).padStart(16, "0").toUpperCase();
}

export function computeHash(p) {
  return fnv1a(`${p.id}|${p.owner}|${p.area}|${p.location}`);
}