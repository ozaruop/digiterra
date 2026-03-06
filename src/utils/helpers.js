export function genId() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const suffix = Date.now().toString(36).toUpperCase().slice(-5);
  return `DT-${letters[Math.floor(Math.random() * 26)]}${letters[Math.floor(Math.random() * 26)]}${suffix}`;
}

export function genUserId() {
  return `USR-${Date.now().toString(36).toUpperCase()}`;
}

export function genTransferId() {
  return `TRF-${Date.now().toString(36).toUpperCase()}`;
}

export function genUsername(name, pan) {
  const first = name.trim().split(" ")[0].toLowerCase().replace(/[^a-z]/g, "");
  const suffix = pan ? pan.slice(-4).toLowerCase() : Math.floor(1000 + Math.random() * 9000).toString();
  return `${first}${suffix}`;
}

export function genPassword() {
  return Math.random().toString(36).slice(-8);
}

export function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
    ", " +
    d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })
  );
}

export function fmtDateShort(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}