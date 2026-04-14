function todayAsDateText() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
export {
  formatDuration as f,
  todayAsDateText as t
};
