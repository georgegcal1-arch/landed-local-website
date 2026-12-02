// Local-only preferences: never submitted, and native inputs work without storage.
const storageKey = "ll-prep-v2";
const inputs = [...document.querySelectorAll<HTMLInputElement>("input[data-prep-item]")];
let saved: Record<string, boolean> = {};
try {
  const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
  if (value && typeof value === "object" && !Array.isArray(value)) {
    saved = Object.fromEntries(Object.entries(value).filter(([, tick]) => typeof tick === "boolean"));
  }
} catch {
  // A blocked, full or invalid store must not disable the checklist.
}
for (const input of inputs) {
  const item = input.dataset.prepItem!;
  input.checked = saved[item] === true;
  input.addEventListener("change", () => {
    saved[item] = input.checked;
    for (const peer of inputs) {
      if (peer.dataset.prepItem === item) peer.checked = input.checked;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      // Keep the current page's in-memory state when persistence is unavailable.
    }
  });
}
