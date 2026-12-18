// src/app/shared/form-focus.util.ts
var INVALID_FIELD_SELECTOR = [
  'input.ng-invalid:not([type="hidden"])',
  "select.ng-invalid",
  "textarea.ng-invalid",
  'input.is-invalid:not([type="hidden"])',
  "select.is-invalid",
  "textarea.is-invalid",
  ".is-invalid",
  ".input-invalid",
  '[data-invalid="true"]'
].join(", ");
var FOCUSABLE_CHILD_SELECTOR = 'input:not([type="hidden"]):not(:disabled), select:not(:disabled), textarea:not(:disabled), button:not(:disabled), [tabindex]';
function isVisible(el) {
  return el.getClientRects().length > 0;
}
function isDisabled(el) {
  return el.disabled === true;
}
function isNativeFormField(el) {
  const tag = el.tagName;
  return tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA";
}
function focusFirstInvalidField(host = document) {
  setTimeout(() => {
    const candidates = Array.from(host.querySelectorAll(INVALID_FIELD_SELECTOR)).filter((el) => isVisible(el) && !isDisabled(el));
    const target = candidates[0];
    if (!target) {
      return;
    }
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    const focusTarget = isNativeFormField(target) || target.matches(FOCUSABLE_CHILD_SELECTOR) ? target : target.querySelector(FOCUSABLE_CHILD_SELECTOR);
    focusTarget?.focus({ preventScroll: true });
  });
}

export {
  focusFirstInvalidField
};
//# sourceMappingURL=chunk-QI53ZYLH.js.map
