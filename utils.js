// Shared DOM, visibility, and validation helpers used by every page.
(function (global) {
  const HIDDEN_CLASS = "hidden";

  function byId(id) {
    return document.getElementById(id);
  }

  function qs(selector, root = document) {
    return root.querySelector(selector);
  }

  function show(el) {
    if (el) el.classList.remove(HIDDEN_CLASS);
  }

  function hide(el) {
    if (el) el.classList.add(HIDDEN_CLASS);
  }

  function toggleHidden(el) {
    if (el) el.classList.toggle(HIDDEN_CLASS);
  }

  function on(el, event, handler) {
    if (el) el.addEventListener(event, handler);
  }

  function onClick(el, handler) {
    on(el, "click", handler);
  }

  // Returns the first failed message, or null when every rule passes.
  function firstError(rules) {
    const failed = rules.find((rule) => !rule.valid);
    return failed ? failed.message : null;
  }

  // Wires a form submit that validates, alerts on the first error and resets on success.
  function handleFormSubmit(form, { validate, onSuccess }) {
    on(form, "submit", (e) => {
      e.preventDefault();
      const error = firstError(validate());
      if (error) {
        alert(error);
        return;
      }
      onSuccess();
      form.reset();
    });
  }

  function valueOf(id, { trim = true } = {}) {
    const el = byId(id);
    if (!el) return "";
    return trim ? el.value.trim() : el.value;
  }

  global.Utils = {
    HIDDEN_CLASS,
    byId,
    qs,
    show,
    hide,
    toggleHidden,
    on,
    onClick,
    firstError,
    handleFormSubmit,
    valueOf,
  };
})(window);
