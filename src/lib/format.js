export function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function money(amount, { minimumFractionDigits = 0, maximumFractionDigits = 2 } = {}) {
  return `৳${Number(amount || 0).toLocaleString("en-BD", {
    minimumFractionDigits,
    maximumFractionDigits,
  })}`;
}

export function moneyFromPaisa(paisa) {
  return money(Number(paisa || 0) / 100, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function dateTime(value) {
  return value
    ? new Date(value).toLocaleString("en-BD", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";
}

export function statusLabel(status = "") {
  return status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
